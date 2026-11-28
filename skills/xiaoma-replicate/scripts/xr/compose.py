"""按分镜整数帧回拼、字幕文件、左右分屏、逐半秒看板、成片验收。全部本地，不调用模型。"""
from __future__ import annotations

import re
import shutil
import tempfile
from fractions import Fraction
from pathlib import Path

from .evidence import detect_cuts
from .media import MediaError, ffmpeg, frame_seek, frame_time, grab_frame, parse_rate, probe, run, seek_at, tile, to_frame, tool, write_json
from .storyboard import validate

ENCODE = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p"]


def _resolve(base: Path, value: str) -> str:
    path = Path(value)
    return str(path if path.is_absolute() else (base / path).resolve())


def _look(shot: dict, width: int, height: int) -> str:
    look = shot.get("look") or {}
    parts = []
    zoom = float(look.get("zoom", 1) or 1)
    if not 1 <= zoom <= 2:
        raise MediaError(f"{shot['id']}: look.zoom 只接受 1–2")
    if zoom > 1:
        parts.append(f"scale=iw*{zoom:.4f}:ih*{zoom:.4f},crop={width}:{height}")
    brightness = float(look.get("brightness", 0) or 0)
    if not -0.5 <= brightness <= 0.5:
        raise MediaError(f"{shot['id']}: look.brightness 只接受 -0.5–0.5")
    if brightness:
        parts.append(f"eq=brightness={brightness:.3f}")
    return "".join("," + p for p in parts)


def _segment(shot: dict, board: dict, base: Path, fps: Fraction, out: Path) -> None:
    width, height = board["output"]["width"], board["output"]["height"]
    rate = f"{fps.numerator}/{fps.denominator}"
    fit = f"fps={rate},scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height},setsar=1{_look(shot, width, height)},format=yuv420p"
    need = shot["frames"]
    route = shot["route"]
    if route == "graphics":
        color = str((shot.get("graphics") or {}).get("background", "#000000"))
        if not re.fullmatch(r"#[0-9A-Fa-f]{6}", color):
            raise MediaError(f"{shot['id']}: graphics.background 必须是 #RRGGBB")
        color = color[1:]
        ffmpeg("-f", "lavfi", "-i", f"color=c=0x{color}:s={width}x{height}:r={rate}", "-frames:v", str(need), *ENCODE, "-r", rate, "-an", "-y", str(out))
        return
    if route == "source":
        src, seek = _resolve(base, board["source"]), seek_at(float(shot["start"]), fps)
    else:
        src, offset = _resolve(base, shot["clip"]), float(shot.get("clipOffset", 0) or 0)
        clip = probe(src)
        seek = seek_at(offset, parse_rate(clip["fps"]))
        if shot.get("clipEnd") is not None:
            fit = _retime(shot, offset, clip, need / float(fps), _limit(board)) + fit
        else:
            have = clip["videoDuration"] - offset
            if have + 0.5 / float(fps) < need / float(fps):
                raise MediaError(f"{shot['id']}: 素材从 {offset}s 起只剩 {have:.3f}s，需要 {need / float(fps):.3f}s。"
                                 "重生成更长的素材、调整 clipOffset，或用 align 按镜校准；不用黑帧、静帧或重复素材补齐。")
    ffmpeg("-ss", seek, "-i", src, "-map", "0:v:0", "-vf", fit, "-frames:v", str(need), *ENCODE, "-r", rate, "-an", "-y", str(out))


MAX_RETIME = 0.15


def _limit(board: dict) -> float:
    """分镜可用 maxRetime 放宽变速上限（最多 0.3）；默认 ±15%。"""
    value = float(board.get("maxRetime", MAX_RETIME))
    if not 0 < value <= 0.3:
        raise MediaError("maxRetime 只接受 0–0.3")
    return value


def _retime(shot: dict, offset: float, clip: dict, target: float, limit: float = MAX_RETIME) -> str:
    """按镜校准：把素材 [clipOffset, clipEnd) 匀速拉伸/压缩到本镜目标时长（变速上限 ±15%）。"""
    end = float(shot["clipEnd"])
    span = end - offset
    if span <= 0 or end > clip["videoDuration"] + 0.05:
        raise MediaError(f"{shot['id']}: clipEnd {end} 无效（素材视频时长 {clip['videoDuration']}s）")
    ratio = target / span
    if abs(ratio - 1) > limit + 1e-6:
        raise MediaError(f"{shot['id']}: 需要变速 {ratio:.2f} 倍，超过 ±{limit:.0%}；这一镜请重生成，不要硬拉。")
    return f"trim=duration={span:.6f},setpts=(PTS-STARTPTS)*{ratio:.6f},"


def align(board_path: Path, board: dict, clip_rel: str, threshold: float, cuts: list[float] | None = None) -> dict:
    """整段生成后按镜校准：在生成片里找硬切，按顺序对应分镜的硬切，写回每镜 clip/clipOffset/clipEnd。

    同一段硬切之间若有多个镜头（hardCutBefore=false），按目标时长比例切分。检测到的硬切数和分镜不一致时不写文件。
    """
    base = board_path.parent
    problems, rows = validate(board, base)
    if problems:
        raise MediaError("分镜未通过校验：\n- " + "\n- ".join(problems))
    clip_path = _resolve(base, clip_rel)
    info = probe(clip_path)
    # 转圈、闪光等让检测误报时，先用 around 看生成片，再用 cuts 手动给出生成片里的真切点
    found = sorted(cuts) if cuts else [c["seconds"] for c in detect_cuts(clip_path, 0, None, threshold)["cuts"]]
    groups: list[list[int]] = []
    for index, shot in enumerate(board["shots"]):
        if index == 0 or shot.get("hardCutBefore") is not False:
            groups.append([index])
        else:
            groups[-1].append(index)
    if len(found) != len(groups) - 1:
        return {"written": False, "expectedCuts": len(groups) - 1, "detectedCuts": found,
                "hint": "调 --threshold，或用 around 看生成片后用 --cuts 手动给出切点时间。"}
    if any(not 0 < t < info["videoDuration"] for t in found) or len(set(found)) != len(found):
        raise MediaError(f"切点必须互不相同且落在 0–{info['videoDuration']}s 之间：{found}")
    bounds = [0.0, *found, info["videoDuration"]]
    fps = parse_rate(board["fps"])
    report = []
    for g, members in enumerate(groups):
        seg_start, seg_end = bounds[g], bounds[g + 1]
        targets = [rows[i]["frames"] / float(fps) for i in members]
        total, cursor = sum(targets), seg_start
        if g == len(groups) - 1 and seg_end - seg_start > total:
            seg_end = seg_start + total  # 末段多出来的只是尾巴素材：截断，不压缩
        for i, target in zip(members, targets):
            end = cursor + (seg_end - seg_start) * target / total
            shot = board["shots"][i]
            shot.update(clip=clip_rel, clipOffset=round(cursor, 4), clipEnd=round(end, 4))
            report.append({"id": shot["id"], "clipOffset": shot["clipOffset"], "clipEnd": shot["clipEnd"],
                           "speed": round(target / (end - cursor), 4)})
            cursor = end
    over = [r for r in report if abs(r["speed"] - 1) > _limit(board) + 1e-6]
    if over:
        return {"written": False, "overLimit": over,
                "hint": "这些镜头和原片时长差太多：重生成这一镜，或在分镜顶层设 maxRetime（≤0.3）后重跑。"}
    write_json(board_path, board)
    return {"written": True, "clip": clip_rel, "shots": report}


def compose(board_path: Path, board: dict, out: Path, audio: str) -> dict:
    base = board_path.parent
    problems, rows = validate(board, base, for_compose=True)
    if problems:
        raise MediaError("分镜未通过校验：\n- " + "\n- ".join(problems))
    fps = parse_rate(board["fps"])
    total = sum(r["frames"] for r in rows)
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="xr-compose-") as work:
        work_dir = Path(work)
        listing = []
        for index, row in enumerate(rows):
            seg = work_dir / f"{index:03d}.mp4"
            _segment(row, board, base, fps, seg)
            got = probe(seg)["frames"]
            if got != row["frames"]:
                raise MediaError(f"{row['id']}: 片段 {got} 帧，应为 {row['frames']} 帧")
            listing.append(f"file '{seg}'\n")
        (work_dir / "list.txt").write_text("".join(listing), encoding="utf-8")
        video = work_dir / "video.mp4"
        ffmpeg("-f", "concat", "-safe", "0", "-i", str(work_dir / "list.txt"), "-c", "copy", "-y", str(video))
        seconds = float(Fraction(total) / fps)
        start = frame_time(to_frame(float(board["range"]["start"]), fps), fps)
        if audio == "none":
            shutil.copyfile(video, out)
        else:
            a_src = _resolve(base, board["source"]) if audio == "source" else _resolve(Path.cwd(), audio)
            a_seek = ["-ss", f"{start:.6f}"] if audio == "source" else []
            if not probe(a_src)["audio"]:
                raise MediaError(f"音频来源没有音轨：{a_src}")
            ffmpeg("-i", str(video), *a_seek, "-i", a_src, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
                   "-c:a", "aac", "-b:a", "192k", "-t", f"{seconds:.6f}", "-movflags", "+faststart", "-y", str(out))
    result = probe(out)
    report = {"output": result, "expectedFrames": total, "frameMatch": result["frames"] == total, "audio": audio,
              "shots": [{k: r[k] for k in ("id", "route", "startFrame", "endFrame", "frames")} for r in rows]}
    write_json(out.with_suffix(".compose.json"), report)
    if not report["frameMatch"]:
        raise MediaError(f"成片 {result['frames']} 帧，应为 {total} 帧")
    return report


def _srt_time(seconds: float) -> str:
    ms = max(0, round(seconds * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def captions(board: dict, out: Path) -> dict:
    start = float(board["range"]["start"])
    cues = sorted((c for s in board.get("shots", []) for c in s.get("captions") or []), key=lambda c: c["start"])
    body = "".join(f"{i}\n{_srt_time(c['start'] - start)} --> {_srt_time(c['end'] - start)}\n{c['text']}\n\n" for i, c in enumerate(cues, 1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(body, encoding="utf-8")
    return {"srt": str(out.resolve()), "cues": len(cues)}


def burn(video: Path, srt: Path, out: Path) -> dict:
    filters = run([tool("ffmpeg"), "-hide_banner", "-filters"])
    if " subtitles " not in filters:
        raise MediaError("当前 FFmpeg 没有 subtitles 滤镜（缺 libass）。把 SRT 导入剪映 / Premiere / DaVinci 做字幕层，"
                         "或安装带 libass 的 FFmpeg 后再烧录。")
    # 不把用户路径拼进滤镜串：复制到临时目录的固定文件名，在该目录里执行
    with tempfile.TemporaryDirectory(prefix="xr-burn-") as work:
        shutil.copyfile(srt, Path(work) / "subs.srt")
        run([tool("ffmpeg"), "-hide_banner", "-nostdin", "-v", "error", "-i", str(Path(video).resolve()),
             "-vf", "subtitles=subs.srt", *ENCODE, "-c:a", "copy", "-y", str(Path(out).resolve())], cwd=work)
    return probe(out)


def side_by_side(board: dict, base: Path, result: Path, out: Path, height: int) -> dict:
    """左原片右复刻。两路先各自转成同帧率、同帧数、从 0 起的中间文件，再逐帧并排，保证同号帧配对。"""
    src = _resolve(base, board["source"])
    fps = parse_rate(board["fps"])
    rate = board["fps"]
    info = probe(result)
    frames = info["frames"]
    first = to_frame(float(board["range"]["start"]), fps)
    norm = ["-vf", f"fps={rate},scale=-2:{height},setsar=1", "-frames:v", str(frames), *ENCODE, "-r", rate, "-an"]
    with tempfile.TemporaryDirectory(prefix="xr-sbs-") as work:
        left, right = Path(work) / "left.mp4", Path(work) / "right.mp4"
        ffmpeg("-ss", frame_seek(first, fps), "-i", src, *norm, "-y", str(left))
        ffmpeg("-i", str(result), *norm, "-y", str(right))
        got = (probe(left)["frames"], probe(right)["frames"])
        if got != (frames, frames):
            raise MediaError(f"分屏两路帧数不一致：原片 {got[0]}，复刻 {got[1]}，应为 {frames}")
        ffmpeg("-i", str(left), "-i", str(right), *(["-i", str(result)] if info["audio"] else []),
               "-filter_complex", "[0:v][1:v]hstack=inputs=2[v]", "-map", "[v]",
               *(["-map", "2:a:0", "-c:a", "aac", "-t", f"{info['duration']:.6f}"] if info["audio"] else ["-an"]),
               *ENCODE, "-r", rate, "-frames:v", str(frames), "-y", str(out))
    return probe(out)


def keyframe_board(video: Path, out_dir: Path, interval: float, per_page: int) -> dict:
    info = probe(video)
    fps = parse_rate(info["fps"])
    picks = sorted({min(to_frame(i * interval, fps), info["frames"] - 1)
                    for i in range(int(info["duration"] / interval) + 1) if i * interval < info["duration"]})
    times = [round(frame_time(f, fps), 3) for f in picks]
    pages = []
    with tempfile.TemporaryDirectory(prefix="xr-board-") as work:
        frames = [grab_frame(str(video), frame_seek(f, fps), Path(work) / f"{i:04d}.jpg", width=960) for i, f in enumerate(picks)]
        for page, offset in enumerate(range(0, len(frames), per_page), 1):
            path = out_dir / f"keyframes-{page:02d}.jpg"
            tile(frames[offset: offset + per_page], path, columns=3, cell=480)
            pages.append({"image": str(path.resolve()), "timestamps": times[offset: offset + per_page]})
    meta = {"video": info["path"], "interval": interval, "order": "row-major", "pages": pages,
            "rule": "通过率 = 通过帧 / 全部预定义关键帧；不要只挑最像的帧。"}
    write_json(out_dir / "keyframes.json", meta)
    return meta


def verify(board_path: Path, board: dict, result: Path, threshold: float, tolerance: int) -> dict:
    problems, rows = validate(board, board_path.parent)
    if problems:
        raise MediaError("分镜未通过校验：\n- " + "\n- ".join(problems))
    fps = parse_rate(board["fps"])
    info = probe(result)
    expected_frames = sum(r["frames"] for r in rows)
    detected = detect_cuts(str(result), 0, None, threshold)["cuts"]
    found = [c["frame"] for c in detected]
    cuts, used = [], set()
    for row in rows[1:]:
        if row.get("hardCutBefore") is False:
            continue
        # 一对一匹配：已经配给别的镜头的检测切点不能再用，避免两刀共用一个检测结果
        near = min((f for f in found if f not in used), key=lambda f: abs(f - row["startFrame"]), default=None)
        error = None if near is None or abs(near - row["startFrame"]) > tolerance else near - row["startFrame"]
        if error is not None:
            used.add(near)
        cuts.append({"shot": row["id"], "expectedFrame": row["startFrame"], "detectedFrame": near if error is not None else None,
                     "errorFrames": error, "pass": error == 0})
    extra = [c for c in detected if c["frame"] not in used]
    checks = {
        "fps": {"expected": board["fps"], "actual": info["fps"], "pass": parse_rate(info["fps"]) == fps},
        "frames": {"expected": expected_frames, "actual": info["frames"], "pass": info["frames"] == expected_frames},
        "size": {"expected": [board["output"]["width"], board["output"]["height"]], "actual": [info["width"], info["height"]],
                 "pass": [info["width"], info["height"]] == [board["output"]["width"], board["output"]["height"]]},
        "audio": {"actual": info["audio"], "pass": info["audio"] is not None},
        "hardCuts": {"total": len(cuts), "zeroFrame": sum(c["pass"] for c in cuts), "pass": all(c["pass"] for c in cuts)},
    }
    report = {"result": info["path"], "checks": checks, "cuts": cuts, "extraDetected": extra,
              "note": "这里只验机器硬门槛（帧率、帧数、尺寸、音轨、硬切 0 帧）。动作、表情、商品外观、台词要看分屏和看板逐项判。"
                      "extraDetected 可能是闪白或镜内快速运动，逐个用 around 核对。",
              "pass": all(c["pass"] for c in checks.values())}
    write_json(result.with_suffix(".verify.json"), report)
    return report


def to_gif(video: Path, out: Path, height: int, fps: int, max_mb: float) -> dict:
    """分屏视频转 GIF：调色板两遍法；超过体积上限就逐级缩小。有 gifsicle 时再做一次有损压缩。"""
    out.parent.mkdir(parents=True, exist_ok=True)
    for scale in (1.0, 0.85, 0.7, 0.55):
        h = max(120, int(height * scale) // 2 * 2)
        ffmpeg("-i", str(video), "-vf",
               f"fps={fps},scale=-2:{h}:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];"
               "[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle", "-loop", "0", "-y", str(out))
        if shutil.which("gifsicle"):
            run([shutil.which("gifsicle"), "-O3", "--lossy=60", "-b", str(out)])
        size = out.stat().st_size / 1024 / 1024
        if size <= max_mb:
            return {"gif": str(out.resolve()), "height": h, "fps": fps, "sizeMB": round(size, 2)}
    out.unlink(missing_ok=True)
    raise MediaError(f"GIF 缩到最小仍有 {size:.1f}MB，超过 {max_mb}MB；请缩短片段或降低 --fps")
