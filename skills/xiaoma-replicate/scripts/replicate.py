#!/usr/bin/env python3
"""xiaoma-replicate 本地工具：视频复刻里所有「有唯一正确答案」的步骤。

不调用任何生成模型、不读任何凭据。依赖 Python 3.9+ 与 FFmpeg（ffmpeg / ffprobe）。

  probe      原片信息（帧率、总帧数、尺寸、音轨、是否变帧率）
  cuts       候选切点 + 候选镜头
  sheet      抽帧联系表（固定位置 + 每个切点后一帧）
  around     切点 / 接缝前后逐帧细查
  clip       截取原片区间（可去原声），做视频参考 / 动作底片
  init       由候选切点生成分镜骨架 storyboard.json
  check      校验分镜；给 --min/--max 时输出生成计划与估价
  refs       每镜首、中、尾原片参考帧（半开区间）
  align      整段生成后按镜校准：对齐生成片切点，写回每镜 clipOffset/clipEnd
  compose    按分镜整数帧回拼无字底片
  captions   从分镜导出 SRT 字幕；--burn 时烧录（需 libass）
  sbs        原片 | 复刻 左右分屏
  board      逐半秒关键帧看板
  verify     成片机器验收（帧率、帧数、尺寸、音轨、硬切 0 帧）
  gif        分屏视频转对比 GIF（体积超限自动缩小）
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from xr import compose as cp  # noqa: E402
from xr import evidence as ev  # noqa: E402
from xr import storyboard as sb  # noqa: E402
from xr.media import MediaError, parse_rate, probe, write_json  # noqa: E402


def positive(kind):
    def parse(text: str):
        value = kind(text)
        if value <= 0:
            raise argparse.ArgumentTypeError(f"必须大于 0：{text}")
        return value
    return parse


def emit(value: object) -> None:
    print(json.dumps(value, ensure_ascii=False, indent=2))


def cmd_probe(a):
    emit(probe(a.video))


def cmd_cuts(a):
    report = ev.detect_cuts(a.video, a.start, a.end, a.threshold)
    if a.out:
        write_json(Path(a.out), report)
    emit({k: report[k] for k in ("range", "threshold", "note", "cuts")} | {"candidateShots": len(report["candidateShots"])})


def cmd_sheet(a):
    emit(ev.contact_sheet(a.video, Path(a.out), a.start, a.end, a.threshold, a.limit, a.cell))


def cmd_around(a):
    emit(ev.around(a.video, Path(a.out), a.at, a.window, a.step, a.cell))


def cmd_clip(a):
    emit(ev.cut_clip(a.video, Path(a.out), a.start, a.end, a.mute))


def cmd_init(a):
    if probe(a.video)["variableFrameRate"]:
        raise MediaError("原片是变帧率，帧号换算会错位。先转恒定帧率：ffmpeg -i 原片 -fps_mode cfr -r <帧率> -c:v libx264 -crf 16 -c:a copy 原片-cfr.mp4")
    report = ev.detect_cuts(a.video, a.start, a.end, a.threshold)
    out = Path(a.out)
    if out.exists() and not a.force:
        raise MediaError(f"{out} 已存在；确认覆盖请加 --force")
    board = sb.init_storyboard(report, a.ratio)
    write_json(out, board)
    emit({"storyboard": str(out.resolve()), "shots": len(board["shots"]), "next": "看联系表和 around 细查，合并假切点、补漏切点，填 observations / direction / route。"})


def cmd_check(a):
    path = Path(a.storyboard)
    board = sb.load(path)
    problems, rows = sb.validate(board, path.parent, for_compose=a.compose)
    result = {"pass": not problems, "problems": problems,
              "shots": [{k: r.get(k) for k in ("id", "route", "start", "end", "startFrame", "endFrame", "frames", "seconds")} for r in rows]}
    if a.min is not None and a.max is not None and rows:
        result["plan"] = sb.plan(rows, parse_rate(board["fps"]), a.min, a.max, a.step, a.price_per_second)
    emit(result)
    if problems:
        sys.exit(2)


def cmd_refs(a):
    path = Path(a.storyboard)
    board = sb.load(path)
    problems, _ = sb.validate(board, path.parent)
    if problems:
        raise MediaError("分镜未通过校验：\n- " + "\n- ".join(problems))
    src = Path(board["source"])
    meta = ev.shot_references(str(src if src.is_absolute() else path.parent / src), board["shots"], Path(a.out))
    emit({"index": str(Path(a.out, "shot-references.json").resolve()), "shots": len(meta["shots"]),
          "images": sum(len(s["samples"]) for s in meta["shots"])})


def cmd_compose(a):
    path = Path(a.storyboard)
    emit(cp.compose(path, sb.load(path), Path(a.out), a.audio))


def cmd_captions(a):
    path = Path(a.storyboard)
    result = cp.captions(sb.load(path), Path(a.out))
    if a.burn:
        result["burned"] = cp.burn(Path(a.burn), Path(a.out), Path(a.burn_out))
    emit(result)


def cmd_sbs(a):
    path = Path(a.storyboard)
    emit(cp.side_by_side(sb.load(path), path.parent, Path(a.result), Path(a.out), a.height))


def cmd_board(a):
    emit(cp.keyframe_board(Path(a.video), Path(a.out), a.interval, a.per_page))


def cmd_align(a):
    path = Path(a.storyboard)
    cuts = [float(x) for x in a.cuts.split(",")] if a.cuts else None
    result = cp.align(path, sb.load(path), a.clip, a.threshold, cuts)
    emit(result)
    if not result["written"]:
        sys.exit(4)


def cmd_gif(a):
    emit(cp.to_gif(Path(a.video), Path(a.out), a.height, a.fps, a.max_mb))


def cmd_verify(a):
    path = Path(a.storyboard)
    report = cp.verify(path, sb.load(path), Path(a.result), a.threshold, a.tolerance)
    emit(report)
    if not report["pass"]:
        sys.exit(3)


def parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, *args):
        q = sub.add_parser(name)
        q.set_defaults(fn=fn)
        for arg in args:
            arg(q)
        return q

    video = lambda q: q.add_argument("video")  # noqa: E731
    rng = lambda q: (q.add_argument("--start", type=float, default=0.0), q.add_argument("--end", type=float))  # noqa: E731
    thr = lambda q: q.add_argument("--threshold", type=float, default=0.08, help="scene 阈值，越小越敏感（默认 0.08）")  # noqa: E731
    board = lambda q: q.add_argument("storyboard")  # noqa: E731

    add("probe", cmd_probe, video)
    add("cuts", cmd_cuts, video, rng, thr).add_argument("--out")
    q = add("sheet", cmd_sheet, video, rng, thr)
    q.add_argument("--out", required=True)
    q.add_argument("--limit", type=positive(int), default=15)
    q.add_argument("--cell", type=positive(int), default=320)
    q = add("around", cmd_around, video)
    q.add_argument("--at", type=float, required=True)
    q.add_argument("--window", type=positive(float), default=0.5)
    q.add_argument("--step", type=positive(float), help="按秒步进（如 0.1）；不填则逐帧")
    q.add_argument("--out", required=True)
    q.add_argument("--cell", type=positive(int), default=240)
    q = add("clip", cmd_clip, video)
    q.add_argument("--start", type=float, required=True)
    q.add_argument("--end", type=float, required=True)
    q.add_argument("--mute", action="store_true")
    q.add_argument("--out", required=True)
    q = add("init", cmd_init, video, rng, thr)
    q.add_argument("--ratio", choices=list(sb.CANVAS))
    q.add_argument("--out", required=True)
    q.add_argument("--force", action="store_true")
    q = add("check", cmd_check, board)
    q.add_argument("--compose", action="store_true", help="同时检查 generate/reuse 镜头的 clip 是否就位")
    q.add_argument("--min", type=positive(float), help="视频模型最短时长（秒）")
    q.add_argument("--max", type=positive(float), help="视频模型最长时长（秒）")
    q.add_argument("--step", type=positive(float), default=1.0, help="模型时长粒度（秒）")
    q.add_argument("--price-per-second", type=float)
    q = add("refs", cmd_refs, board)
    q.add_argument("--out", required=True)
    q = add("compose", cmd_compose, board)
    q.add_argument("--out", required=True)
    q.add_argument("--audio", default="source", help="source=原片同区间音轨 / none / 音频文件路径")
    q = add("captions", cmd_captions, board)
    q.add_argument("--out", required=True)
    q.add_argument("--burn", help="要烧录字幕的无字底片")
    q.add_argument("--burn-out", default="final-subtitled.mp4")
    q = add("sbs", cmd_sbs, board)
    q.add_argument("--result", required=True)
    q.add_argument("--out", required=True)
    q.add_argument("--height", type=positive(int), default=960)
    q = add("board", cmd_board, video)
    q.add_argument("--out", required=True, help="输出目录")
    q.add_argument("--interval", type=positive(float), default=0.5)
    q.add_argument("--per-page", type=positive(int), default=24)
    q = add("align", cmd_align, board)
    q.add_argument("--clip", required=True, help="整段生成的素材（相对分镜文件）")
    q.add_argument("--threshold", type=float, default=0.2)
    q.add_argument("--cuts", help="手动给出生成片里的硬切秒数，逗号分隔（检测误报时用）")
    q = add("gif", cmd_gif, video)
    q.add_argument("--out", required=True)
    q.add_argument("--height", type=positive(int), default=360)
    q.add_argument("--fps", type=positive(int), default=12)
    q.add_argument("--max-mb", type=positive(float), default=4.0)
    q = add("verify", cmd_verify, board)
    q.add_argument("--result", required=True)
    q.add_argument("--threshold", type=float, default=0.2)
    q.add_argument("--tolerance", type=int, default=3, help="匹配切点的最大搜索帧距")
    return p


def main() -> None:
    args = parser().parse_args()
    try:
        args.fn(args)
    except MediaError as exc:
        print(f"错误：{exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
