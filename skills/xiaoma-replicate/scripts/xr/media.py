"""FFmpeg / FFprobe 基础封装：探测、帧率换算、按帧取图。只依赖标准库。"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import tempfile
from fractions import Fraction
from pathlib import Path


class MediaError(RuntimeError):
    pass


def tool(name: str) -> str:
    """优先读环境变量 XR_FFMPEG / XR_FFPROBE，其次 PATH。"""
    path = os.environ.get("XR_" + name.upper()) or shutil.which(name)
    if not path:
        raise MediaError(f"找不到 {name}。请安装 FFmpeg，或用环境变量 XR_{name.upper()} 指向可执行文件。")
    return path


def run(args: list[str], *, capture: bool = True, binary: bool = False, cwd: str | None = None) -> str | bytes:
    proc = subprocess.run(args, capture_output=capture, check=False, cwd=cwd)
    if proc.returncode != 0:
        err = proc.stderr.decode("utf-8", "replace")[-1500:] if proc.stderr else ""
        raise MediaError(f"命令失败（{Path(args[0]).name}）：{err.strip() or proc.returncode}")
    out = proc.stdout or b""
    return out if binary else out.decode("utf-8", "replace") + (proc.stderr or b"").decode("utf-8", "replace")


def ffmpeg(*args: str) -> str:
    return run([tool("ffmpeg"), "-hide_banner", "-nostdin", "-v", "error", *args])  # type: ignore[return-value]


def parse_rate(rate: str) -> Fraction:
    try:
        value = Fraction(rate)
    except (ValueError, ZeroDivisionError) as exc:
        raise MediaError(f"无法解析帧率 {rate!r}") from exc
    if not 1 <= value <= 240:
        raise MediaError(f"帧率 {rate} 超出合理范围")
    return value


def probe(path: str | Path) -> dict:
    """返回时长、帧率（有理数字符串）、总帧数、尺寸、音轨、是否疑似变帧率。"""
    path = str(path)
    if not Path(path).is_file():
        raise MediaError(f"文件不存在：{path}")
    raw = run([tool("ffprobe"), "-v", "error", "-count_packets", "-show_entries",
               "format=duration,start_time:stream=index,codec_type,codec_name,width,height,r_frame_rate,"
               "avg_frame_rate,nb_read_packets,sample_rate,channels,sample_aspect_ratio,duration",
               "-of", "json", path])
    data = json.loads(raw[: raw.rfind("}") + 1])
    video = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), None)
    if not video:
        raise MediaError("文件里没有视频轨")
    audio = next((s for s in data.get("streams", []) if s.get("codec_type") == "audio"), None)
    avg = video.get("avg_frame_rate")
    try:
        fps = parse_rate(video.get("r_frame_rate") or avg)
    except MediaError:
        fps = parse_rate(avg)  # 部分变帧率文件的 r_frame_rate 是 90000/1 这类时基值
    vfr = bool(avg and avg != "0/0" and abs(float(Fraction(avg)) - float(fps)) > 0.01)
    duration = float(data.get("format", {}).get("duration") or 0)
    frames = int(video.get("nb_read_packets") or round(duration * float(fps)))
    return {
        "path": str(Path(path).resolve()),
        "duration": round(duration, 3),
        "fps": f"{fps.numerator}/{fps.denominator}",
        "fpsFloat": round(float(fps), 4),
        "frames": frames,
        # 视频流本身的时长：容器时长取各流最大值，音轨更长时会偏长
        "videoDuration": round(float(Fraction(frames) / fps), 3),
        "width": int(video.get("width") or 0),
        "height": int(video.get("height") or 0),
        "sar": video.get("sample_aspect_ratio") or "1:1",
        "videoCodec": video.get("codec_name"),
        "audio": None if not audio else {"codec": audio.get("codec_name"), "sampleRate": audio.get("sample_rate"),
                                          "channels": audio.get("channels")},
        "variableFrameRate": vfr,
    }


def to_frame(seconds: float, fps: Fraction) -> int:
    return int(round(Fraction(seconds).limit_denominator(100000) * fps))


def frame_seek(frame: int, fps: Fraction) -> str:
    """输入端精确定位：目标帧前 1/4 帧，保证落在该帧而不是前一帧。"""
    t = max(Fraction(0), (Fraction(frame) - Fraction(1, 4)) / fps)
    return f"{float(t):.6f}"


def seek_at(seconds: float, fps: Fraction) -> str:
    """把秒先对齐到原片帧，再给出该帧的精确定位时间（避免 6.667 这类四舍五入落到下一帧）。"""
    return frame_seek(to_frame(seconds, fps), fps)


def frame_time(frame: int, fps: Fraction) -> float:
    return float(Fraction(frame) / fps)


def passthrough_args() -> list[str]:
    """FFmpeg ≥5.1 用 -fps_mode，旧版本退回 -vsync。"""
    out = run([tool("ffmpeg"), "-hide_banner", "-h", "long"])
    return ["-fps_mode", "passthrough"] if "-fps_mode" in out else ["-vsync", "passthrough"]


def grab_frame(src: str, seconds: str, out: Path, width: int | None = None) -> Path:
    out.parent.mkdir(parents=True, exist_ok=True)
    out.unlink(missing_ok=True)  # 防止旧文件让存在性检查误判
    # mjpeg 只收 full range；limited range 的原片先转换，否则报 Non full-range YUV
    size = f"'min({width},iw)':-2" if width else "iw:ih"
    ffmpeg("-ss", seconds, "-i", src, "-frames:v", "1", "-vf", f"scale={size}:out_range=full,format=yuvj420p",
           "-q:v", "2", "-y", str(out))
    if not out.is_file() or out.stat().st_size == 0:
        raise MediaError(f"没有取到画面：{src} @ {seconds}s")
    return out


def image_size(path: Path) -> tuple[int, int]:
    raw = run([tool("ffprobe"), "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(path)])
    width, height = (int(v) for v in raw.strip().splitlines()[0].split(",")[:2])
    return width, height


def tile(frames: list[Path], out: Path, *, columns: int, cell: int) -> Path:
    """把若干图片拼成联系表（从左到右、从上到下）。格子按首帧比例，长边 = cell。"""
    if not frames:
        raise MediaError("没有可拼接的画面")
    columns = max(1, min(columns, len(frames)))
    rows = -(-len(frames) // columns)
    width, height = image_size(frames[0])
    scale = cell / max(width, height)
    cw, ch = max(2, round(width * scale / 2) * 2), max(2, round(height * scale / 2) * 2)
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="xr-tile-") as work:
        for index, frame in enumerate(frames):
            shutil.copyfile(frame, Path(work) / f"f{index:04d}.jpg")
        ffmpeg("-framerate", "1", "-i", str(Path(work) / "f%04d.jpg"), "-vf",
               f"scale={cw}:{ch}:force_original_aspect_ratio=decrease,pad={cw}:{ch}:(ow-iw)/2:(oh-ih)/2:color=0x3a3a3a,"
               f"setsar=1,tile={columns}x{rows}:nb_frames={len(frames)}:padding=4:margin=4:color=0x3a3a3a",
               "-frames:v", "1", "-q:v", "3", "-y", str(out))
    if not out.is_file():
        raise MediaError("联系表生成失败")
    return out


def write_json(path: Path, value: object) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)
    return path
