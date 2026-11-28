#!/usr/bin/env python3
"""自测：合成一条已知切点的原片，跑完 拆解→分镜→参考帧→回拼→验收 全链路，不调用任何模型。

用法：python3 scripts/selftest.py   （成功退出码 0，失败打印原因）
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
CLI = [sys.executable, str(HERE / "replicate.py")]
sys.path.insert(0, str(HERE))
from xr.media import ffmpeg  # noqa: E402

CUTS = [15, 121, 140]   # 25fps 下 0.60 / 4.84 / 5.60 秒
TOTAL = 250             # 10 秒


def cli(*args: str, expect: int = 0) -> dict:
    proc = subprocess.run([*CLI, *args], capture_output=True, text=True)
    if proc.returncode != expect:
        raise AssertionError(f"{args[0]} 退出码 {proc.returncode}（期望 {expect}）\n{proc.stdout}\n{proc.stderr}")
    return json.loads(proc.stdout) if proc.stdout.strip().startswith("{") else {}


def make_source(path: Path, cuts: list[int], total: int, rate: str) -> None:
    bounds = [0, *cuts, total]
    looks = ["color=c=0xC83232:", "testsrc2=", "color=c=0x2040C0:", "mandelbrot=", "color=c=0x20A040:"]
    inputs, graph = [], []
    for i in range(len(bounds) - 1):
        inputs += ["-f", "lavfi", "-i", f"{looks[i]}s=540x960:r={rate},trim=end_frame={bounds[i + 1] - bounds[i]},setpts=PTS-STARTPTS"]
        graph.append(f"[{i}:v]setsar=1,format=yuv420p[v{i}]")
    n = len(bounds) - 1
    graph.append("".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0[v]")
    ffmpeg(*inputs, "-f", "lavfi", "-i", "sine=f=440:d=20", "-filter_complex", ";".join(graph), "-map", "[v]", "-map", f"{n}:a",
           "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", rate, "-c:a", "aac", "-shortest", "-y", str(path))


def mid_range_30fps(w: Path) -> None:
    """30fps、选段起点正好在切点（6.667 秒）上：按秒定位会晚一帧，这里必须 0 帧。"""
    src = w / "src30.mp4"
    make_source(src, [200, 298], 362, "30")
    cuts = cli("cuts", str(src), "--start", "6.667", "--end", "12")
    assert [c["frame"] for c in cuts["cuts"]] == [298], cuts["cuts"]
    cli("init", str(src), "--start", "6.667", "--end", "12", "--ratio", "9:16", "--out", str(w / "sb30.json"))
    board = json.loads((w / "sb30.json").read_text())
    s1, s2 = board["shots"]
    gen = w / "gen30.mp4"
    ffmpeg("-f", "lavfi", "-i", "smptehdbars=s=720x1280:r=24", "-t", "3", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-y", str(gen))
    tail = dict(s2, id="s03", start=11.0, route="source")
    board["shots"] = [dict(s1, route="source"), dict(s2, end=11.0, route="generate", clip="gen30.mp4"), tail]
    (w / "sb30.json").write_text(json.dumps(board, ensure_ascii=False))
    out = w / "out30.mp4"
    report = cli("compose", str(w / "sb30.json"), "--out", str(out))
    assert report["frameMatch"] and report["expectedFrames"] == 160, report
    verdict = cli("verify", str(w / "sb30.json"), "--result", str(out))
    assert verdict["pass"] and [c["errorFrames"] for c in verdict["cuts"]] == [0, 0], json.dumps(verdict, ensure_ascii=False)
    clip = cli("clip", str(src), "--start", "6.667", "--end", "9.933", "--mute", "--out", str(w / "clip30.mp4"))
    assert clip["frames"] == 98, clip
    assert cli("cuts", str(w / "clip30.mp4"))["cuts"] == [], "截取片段不应带入相邻镜头的帧"


def align_whole_clip(w: Path) -> None:
    """路线 A：整段生成片比原片快 3% 且末尾多 1 秒，align 按镜校准（末段截断）后硬切仍须 0 帧。"""
    src = w / "src-al.mp4"
    make_source(src, CUTS, TOTAL, "25")
    fast = w / "whole-fast.mp4"
    ffmpeg("-i", str(src), "-vf", "setpts=PTS*0.97,fps=24,tpad=stop_mode=clone:stop_duration=1", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-y", str(fast))
    cli("init", str(src), "--ratio", "9:16", "--out", str(w / "sb-al.json"))
    board = json.loads((w / "sb-al.json").read_text())
    for shot in board["shots"]:
        shot["route"] = "generate"
    (w / "sb-al.json").write_text(json.dumps(board, ensure_ascii=False))
    aligned = cli("align", str(w / "sb-al.json"), "--clip", "whole-fast.mp4")
    assert aligned["written"] and all(0.95 < r["speed"] < 1.1 for r in aligned["shots"]), aligned
    out = w / "out-al.mp4"
    cli("compose", str(w / "sb-al.json"), "--out", str(out))
    verdict = cli("verify", str(w / "sb-al.json"), "--result", str(out))
    assert [c["errorFrames"] for c in verdict["cuts"]] == [0, 0, 0], json.dumps(verdict["cuts"], ensure_ascii=False)


def longer_audio_track(w: Path) -> None:
    """生成片音轨比视频长：align 必须按视频流时长校准，回拼才能成功。"""
    src = w / "src-au.mp4"
    make_source(src, [], 250, "25")
    gen = w / "gen-au.mp4"
    ffmpeg("-i", str(src), "-f", "lavfi", "-i", "sine=f=330:d=10.5", "-map", "0:v", "-map", "1:a",
           "-vf", "setpts=PTS*0.96,fps=24", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-y", str(gen))
    cli("init", str(src), "--ratio", "9:16", "--out", str(w / "sb-au.json"))
    board = json.loads((w / "sb-au.json").read_text())
    board["shots"][0]["route"] = "generate"
    (w / "sb-au.json").write_text(json.dumps(board, ensure_ascii=False))
    aligned = cli("align", str(w / "sb-au.json"), "--clip", "gen-au.mp4")
    assert aligned["written"] and aligned["shots"][0]["clipEnd"] <= 9.61, aligned
    assert cli("compose", str(w / "sb-au.json"), "--out", str(w / "out-au.mp4"))["frameMatch"]
    board = json.loads((w / "sb-au.json").read_text())
    board["shots"][0].update(route="graphics", graphics={"background": "#fff"})
    (w / "sb-au.json").write_text(json.dumps(board, ensure_ascii=False))
    cli("check", str(w / "sb-au.json"), expect=2)


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="xr-selftest-") as work:
        w = Path(work)
        src = w / "source.mp4"
        make_source(src, CUTS, TOTAL, "25")
        info = cli("probe", str(src))
        assert info["fps"] == "25/1" and info["frames"] == TOTAL, info

        cuts = cli("cuts", str(src), "--out", str(w / "cuts.json"))
        assert [c["frame"] for c in cuts["cuts"]] == CUTS, cuts["cuts"]

        sheet = cli("sheet", str(src), "--out", str(w / "sheet.jpg"))
        assert Path(sheet["image"]).is_file() and len(sheet["timestamps"]) >= 5
        near = cli("around", str(src), "--at", "4.84", "--window", "0.2", "--out", str(w / "around.jpg"))
        assert [f["frame"] for f in near["frames"]] == list(range(116, 127)), near["frames"]

        cli("init", str(src), "--ratio", "9:16", "--out", str(w / "storyboard.json"))
        board = json.loads((w / "storyboard.json").read_text())
        assert len(board["shots"]) == 4
        gen = w / "gen.mp4"   # 冒充模型生成：不同帧率、尺寸
        ffmpeg("-f", "lavfi", "-i", "smptehdbars=s=1080x1920:r=30", "-t", "6", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-y", str(gen))
        routes = [("source", {}), ("generate", {"clip": "gen.mp4"}), ("graphics", {"graphics": {"background": "#FFFFFF"}}),
                  ("reuse", {"clip": "gen.mp4", "clipOffset": 1.0, "look": {"zoom": 1.2, "brightness": -0.05}})]
        for shot, (route, extra) in zip(board["shots"], routes):
            shot.update(route=route, **extra)
        board["shots"][0]["captions"] = [{"start": 0.1, "end": 0.55, "text": "第一句"}]
        (w / "storyboard.json").write_text(json.dumps(board, ensure_ascii=False))

        checked = cli("check", str(w / "storyboard.json"), "--compose", "--min", "4", "--max", "10", "--price-per-second", "1")
        assert checked["pass"] and checked["plan"]["generateShots"] == 1, checked
        refs = cli("refs", str(w / "storyboard.json"), "--out", str(w / "refs"))
        assert refs["images"] == 12, refs
        index = json.loads((w / "refs" / "shot-references.json").read_text())
        assert index["shots"][0]["samples"][-1]["frame"] == CUTS[0] - 1, "尾帧应属于本镜"

        out = w / "final-nosub.mp4"
        report = cli("compose", str(w / "storyboard.json"), "--out", str(out))
        assert report["frameMatch"] and report["output"]["width"] == 720 and report["output"]["audio"], report
        verdict = cli("verify", str(w / "storyboard.json"), "--result", str(out))
        assert verdict["pass"], json.dumps(verdict, ensure_ascii=False, indent=2)
        assert [c["errorFrames"] for c in verdict["cuts"]] == [0, 0, 0]

        assert cli("captions", str(w / "storyboard.json"), "--out", str(w / "final.srt"))["cues"] == 1
        sbs = cli("sbs", str(w / "storyboard.json"), "--result", str(out), "--out", str(w / "sbs.mp4"), "--height", "640")
        assert sbs["frames"] == TOTAL, sbs
        assert len(cli("board", str(w / "sbs.mp4"), "--out", str(w / "board"))["pages"]) == 1
        synced = [c["frame"] for c in cli("cuts", str(w / "sbs.mp4"))["cuts"]]
        assert synced == CUTS, f"分屏左右应在同一帧切换：{synced}"
        mid_range_30fps(w)
        align_whole_clip(w)
        longer_audio_track(w)

        board["shots"][3]["clipOffset"] = 3.0   # 素材不够长：必须报错，不能补黑帧
        (w / "storyboard.json").write_text(json.dumps(board, ensure_ascii=False))
        cli("compose", str(w / "storyboard.json"), "--out", str(w / "bad.mp4"), expect=1)
        board["shots"][1]["start"] = 0.7        # 镜头不连续：校验失败
        (w / "storyboard.json").write_text(json.dumps(board, ensure_ascii=False))
        cli("check", str(w / "storyboard.json"), expect=2)
    print("selftest 通过：25/30fps 切点 0 帧（含选段起点在切点上）、帧数守恒、分屏同步、整段生成按镜校准、参考帧半开区间、素材不足与不连续均被拦截。")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as exc:
        print(f"selftest 失败：{exc}", file=sys.stderr)
        sys.exit(1)
