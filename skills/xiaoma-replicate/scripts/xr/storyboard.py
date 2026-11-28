"""分镜文件（storyboard.json）：骨架生成、校验、生成计划与报价。

时间一律写原片绝对秒；脚本按原片帧率换算成整数帧，区间左闭右开。格式见 references/storyboard-schema.md。
"""
from __future__ import annotations

import json
import math
import re
from fractions import Fraction
from pathlib import Path

from .media import MediaError, parse_rate, probe, to_frame

ROUTES = ("generate", "reuse", "source", "graphics")
HEX = re.compile(r"#[0-9A-Fa-f]{6}")
CANVAS = {"9:16": (720, 1280), "16:9": (1280, 720), "1:1": (960, 960), "3:4": (720, 960), "4:3": (960, 720), "21:9": (1260, 540)}


def init_storyboard(cuts_report: dict, ratio: str | None) -> dict:
    src = cuts_report["source"]
    ratio = ratio or nearest_ratio(src["width"], src["height"])
    width, height = CANVAS[ratio]
    return {
        "schemaVersion": 1,
        "source": src["path"],
        "fps": src["fps"],
        "range": cuts_report["range"],
        "output": {"ratio": ratio, "width": width, "height": height},
        "summary": "待填写：保留什么、用什么素材替换什么、哪些镜头重生成或加字卡。",
        "keep": ["镜头顺序与硬切点", "景别、构图、运镜", "动作节点与表情", "台词与说话人", "字幕节点"],
        "change": [],
        "shots": [{"id": s["id"], "start": s["start"], "end": s["end"], "route": "generate",
                   "hardCutBefore": i > 0, "observations": "", "direction": "", "subjects": [], "captions": []}
                  for i, s in enumerate(cuts_report["candidateShots"])],
    }


def nearest_ratio(width: int, height: int) -> str:
    if not width or not height:
        return "9:16"
    actual = width / height
    return min(CANVAS, key=lambda r: abs(CANVAS[r][0] / CANVAS[r][1] - actual))


def load(path: str | Path) -> dict:
    try:
        board = json.loads(Path(path).read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise MediaError(f"读不了分镜文件 {path}：{exc}") from exc
    return board


def validate(board: dict, base: Path, *, for_compose: bool = False) -> tuple[list[str], list[dict]]:
    """返回（问题列表, 带帧号的镜头表）。问题列表为空才算通过。"""
    problems: list[str] = []
    try:
        fps = parse_rate(str(board.get("fps")))
    except MediaError as exc:
        return [str(exc)], []
    rng = board.get("range") or {}
    start, end = rng.get("start"), rng.get("end")
    shots = board.get("shots")
    if not isinstance(start, (int, float)) or not isinstance(end, (int, float)) or end <= start:
        problems.append("range.start / range.end 无效")
        return problems, []
    if not isinstance(shots, list) or not shots:
        return problems + ["shots 为空"], []
    out = board.get("output") or {}
    if not (isinstance(out.get("width"), int) and isinstance(out.get("height"), int) and out["width"] % 2 == 0 and out["height"] % 2 == 0):
        problems.append("output.width / output.height 必须是偶数整数")
    origin = to_frame(start, fps)
    rows, cursor, ids = [], start, set()
    for i, shot in enumerate(shots):
        sid = shot.get("id") or f"#{i + 1}"
        if sid in ids:
            problems.append(f"{sid}: id 重复")
        ids.add(sid)
        a, b = shot.get("start"), shot.get("end")
        if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):
            problems.append(f"{sid}: start/end 缺失")
            continue
        if abs(a - cursor) > 1e-3:
            problems.append(f"{sid}: 起点 {a} 与上一镜终点 {cursor} 不连续（不允许空隙或重叠）")
        cursor = b
        fa, fb = to_frame(a, fps), to_frame(b, fps)
        if fb <= fa:
            problems.append(f"{sid}: 不足一帧")
        route = shot.get("route")
        if route not in ROUTES:
            problems.append(f"{sid}: route 必须是 {'/'.join(ROUTES)}")
        if for_compose and route in ("generate", "reuse"):
            clip = shot.get("clip")
            if not clip:
                problems.append(f"{sid}: route={route} 需要 clip（生成或复用素材路径）")
            elif not (base / clip).is_file() and not Path(clip).is_file():
                problems.append(f"{sid}: clip 不存在：{clip}")
        if route == "graphics" and not HEX.fullmatch(str((shot.get("graphics") or {}).get("background", "#000000"))):
            problems.append(f"{sid}: graphics.background 用 #RRGGBB")
        for cap in shot.get("captions") or []:
            if not (isinstance(cap.get("start"), (int, float)) and isinstance(cap.get("end"), (int, float)) and cap["end"] > cap["start"] and cap.get("text")):
                problems.append(f"{sid}: 字幕条目需要 start/end/text")
        rows.append({**shot, "id": sid, "startFrame": fa - origin, "endFrame": fb - origin, "frames": fb - fa,
                     "seconds": round(float(Fraction(fb - fa) / fps), 3)})
    if abs(cursor - end) > 1e-3:
        problems.append(f"最后一镜终点 {cursor} 与 range.end {end} 不一致")
    return problems, rows


def plan(rows: list[dict], fps: Fraction, min_s: float, max_s: float, step: float, price: float | None) -> dict:
    """为 route=generate 的镜头算生成段：短于模型下限就生成下限再裁，长于上限就拆成多段（记为生成段，不是新镜头）。"""
    items, total = [], 0.0
    for row in rows:
        if row.get("route") != "generate":
            continue
        need = float(Fraction(row["frames"]) / fps)
        parts = max(1, math.ceil(need / max_s - 1e-9))
        each = need / parts
        gen = min(max_s, max(min_s, math.ceil(each / step - 1e-9) * step))
        total += gen * parts
        items.append({"id": row["id"], "shotSeconds": round(need, 3), "segments": parts, "generateSeconds": gen,
                      "trimTo": f"{row['frames']} 帧", "note": "拆成多段时用共用接缝帧衔接" if parts > 1 else ""})
    result = {"generateShots": len(items), "generateSecondsTotal": round(total, 2), "items": items,
              "retryNote": "预算里另算重试：只重生失败镜头。"}
    if price is not None:
        result["estimate"] = round(total * price, 2)
        result["estimateNote"] = "按 --price-per-second 估算，以平台实际报价为准；图片关键帧另计。"
    return result


def source_info(board: dict, base: Path) -> dict:
    src = Path(board["source"])
    return probe(src if src.is_absolute() else base / src)
