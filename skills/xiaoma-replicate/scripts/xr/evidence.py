"""原片证据：候选切点、抽帧联系表、切点前后细查、逐镜首中尾参考帧、截取参考片段。

全部本地计算，不调用任何模型。切点只是「画面变化候选」，闪白、字卡、字幕变化也会触发，
真假硬切由看图判断。
"""
from __future__ import annotations

import re
import tempfile
from fractions import Fraction
from pathlib import Path

from .media import MediaError, ffmpeg, frame_seek, frame_time, grab_frame, parse_rate, passthrough_args, probe, tile, to_frame, write_json

SCENE_RE = re.compile(r"pts_time:(\d+(?:\.\d+)?)")
SCORE_RE = re.compile(r"lavfi\.scene_score=(\d+(?:\.\d+)?)")


def check_range(info: dict, start: float, end: float | None) -> tuple[float, float]:
    end = info["duration"] if end is None else end
    if start < 0 or end <= start or end > info["duration"] + 0.05:
        raise MediaError(f"区间 {start}–{end} 秒不在原片 0–{info['duration']} 秒内")
    return round(start, 3), round(min(end, info["duration"]), 3)


def detect_cuts(src: str, start: float, end: float | None, threshold: float) -> dict:
    """FFmpeg scene score 候选切点；按帧计算，输出原片帧号和对应绝对秒。"""
    info = probe(src)
    start, end = check_range(info, start, end)
    fps = parse_rate(info["fps"])
    first, last = to_frame(start, fps), min(to_frame(end, fps), info["frames"])
    raw = ffmpeg("-ss", frame_seek(first, fps), "-i", src, "-an", "-vf",
                 f"trim=end_frame={last - first},scale='min(160,iw)':-2,select='gte(scene,{threshold})',metadata=print:file=-",
                 *passthrough_args(), "-f", "null", "-")
    times = [float(m) for m in SCENE_RE.findall(raw)]
    scores = [float(m) for m in SCORE_RE.findall(raw)]
    cuts, seen = [], set()
    for index, rel in enumerate(times):
        frame = first + to_frame(rel, fps)
        if not first < frame < last or frame in seen:
            continue
        seen.add(frame)
        cuts.append({"seconds": round(frame_time(frame, fps), 3), "frame": frame,
                     "score": round(scores[index], 3) if index < len(scores) else None})
    bounds = [first] + [c["frame"] for c in cuts] + [last]
    shots = [{"id": f"s{i + 1:02d}", "start": round(frame_time(bounds[i], fps), 3), "end": round(frame_time(bounds[i + 1], fps), 3),
              "startFrame": bounds[i], "endFrame": bounds[i + 1]} for i in range(len(bounds) - 1)]
    return {"source": info, "range": {"start": start, "end": end}, "threshold": threshold,
            "note": "候选切点：闪白、字卡、字幕、快速运动都会触发；用 around 细查后再写进分镜。",
            "cuts": cuts, "candidateShots": shots}


def sheet_times(start: float, end: float, cuts: list[float], limit: int) -> list[float]:
    """固定位置 + 每个切点后 0.18 秒（不越过下一切点的中点），去重排序。"""
    span = end - start
    picks = [start + span * r for r in (0.0, 0.15, 0.42, 0.7, 0.92)]
    rel = sorted(c for c in cuts if start < c < end)
    after = [min(c + 0.18, (c + (rel[i + 1] if i + 1 < len(rel) else end)) / 2) for i, c in enumerate(rel)]
    n = min(max(0, limit - len(picks)), len(after))
    if n == 1:
        picks.append(after[0])
    elif n > 1:
        picks += [after[round(i * (len(after) - 1) / (n - 1))] for i in range(n)]
    return sorted({round(t, 3) for t in picks})


def contact_sheet(src: str, out: Path, start: float, end: float | None, threshold: float, limit: int, cell: int) -> dict:
    cuts = detect_cuts(src, start, end, threshold)
    s, e = cuts["range"]["start"], cuts["range"]["end"]
    info = cuts["source"]
    fps = parse_rate(info["fps"])
    # 按帧号取帧，且不晚于最后一帧（按秒四舍五入可能越过末帧而取不到画面）
    picks = sorted({min(to_frame(t, fps), info["frames"] - 1) for t in sheet_times(s, e, [c["seconds"] for c in cuts["cuts"]], limit)})
    times = [round(frame_time(f, fps), 3) for f in picks]
    with tempfile.TemporaryDirectory(prefix="xr-sheet-") as work:
        frames = [grab_frame(src, frame_seek(f, fps), Path(work) / f"{i:03d}.jpg", width=640) for i, f in enumerate(picks)]
        tile(frames, out, columns=3 if len(frames) > 4 else 2, cell=cell)
    meta = {"image": str(out.resolve()), "order": "row-major（从左到右、从上到下）", "timestamps": times,
            "limitation": "缩略图只用于判断构图、动作和镜头结构；小字、面部细节和未采样动作要用 around 或 refs 补看。",
            **{k: cuts[k] for k in ("range", "cuts", "candidateShots")}}
    write_json(out.with_suffix(".json"), meta)
    return meta


def around(src: str, out: Path, at: float, window: float, step: float | None, cell: int) -> dict:
    """切点 / 接缝前后细查：默认逐帧；给 step 则按秒步进。"""
    info = probe(src)
    fps = parse_rate(info["fps"])
    first = max(0, to_frame(at - window, fps))
    last = min(info["frames"] - 1, to_frame(at + window, fps))
    if step:
        stride = max(1, to_frame(step, fps))
        frames = list(range(first, last + 1, stride))
    else:
        frames = list(range(first, last + 1))
    if len(frames) > 64:
        raise MediaError(f"要抽 {len(frames)} 帧，超过 64；请缩小 --window 或加 --step")
    with tempfile.TemporaryDirectory(prefix="xr-around-") as work:
        images = [grab_frame(src, frame_seek(f, fps), Path(work) / f"{i:03d}.jpg", width=480) for i, f in enumerate(frames)]
        tile(images, out, columns=min(6, len(images)), cell=cell)
    meta = {"image": str(out.resolve()), "at": at, "fps": info["fps"], "order": "row-major",
            "frames": [{"frame": f, "seconds": round(float(Fraction(f) / fps), 3)} for f in frames]}
    write_json(out.with_suffix(".json"), meta)
    return meta


def shot_reference_frames(shots: list[dict], fps: Fraction) -> list[dict]:
    """半开区间 [startFrame, endFrame)：尾帧必须属于本镜，不能是下一镜首帧。"""
    rows = []
    for shot in shots:
        a, b = to_frame(shot["start"], fps), to_frame(shot["end"], fps)
        if b <= a:
            raise MediaError(f"镜头 {shot.get('id')} 不足一帧")
        picks = sorted({a, (a + b - 1) // 2, b - 1})
        roles = {1: ("first",), 2: ("first", "last"), 3: ("first", "mid", "last")}[len(picks)]
        rows.append({"id": shot["id"], "startFrame": a, "endFrame": b,
                     "samples": [{"role": role, "frame": f, "seconds": round(float(Fraction(f) / fps), 3)}
                                 for role, f in zip(roles, picks)]})
    return rows


def shot_references(src: str, shots: list[dict], out_dir: Path) -> dict:
    info = probe(src)
    fps = parse_rate(info["fps"])
    rows = shot_reference_frames(shots, fps)
    for row in rows:
        for sample in row["samples"]:
            path = out_dir / row["id"] / f"{sample['role']}-f{sample['frame']}.jpg"
            grab_frame(src, frame_seek(sample["frame"], fps), path)
            sample["image"] = str(path.resolve())
    meta = {"source": info["path"], "fps": info["fps"], "interval": "[startFrame, endFrame)",
            "purpose": "原片构图、光线、动作证据；不是替换后的人物身份。", "shots": rows}
    write_json(out_dir / "shot-references.json", meta)
    return meta


def cut_clip(src: str, out: Path, start: float, end: float, mute: bool) -> dict:
    """截取原片区间（按帧定位、重新编码），可去原声，用作视频参考 / 动作底片。"""
    info = probe(src)
    start, end = check_range(info, start, end)
    fps = parse_rate(info["fps"])
    first, last = to_frame(start, fps), to_frame(end, fps)
    out.parent.mkdir(parents=True, exist_ok=True)
    keep_audio = not mute and info["audio"]
    ffmpeg("-ss", frame_seek(first, fps), "-i", src, "-frames:v", str(last - first), "-map", "0:v:0",
           *(["-map", "0:a:0", "-c:a", "aac", "-b:a", "160k", "-t", f"{frame_time(last - first, fps):.6f}"] if keep_audio else ["-an"]),
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", "-r", info["fps"],
           "-movflags", "+faststart", "-y", str(out))
    return probe(out)
