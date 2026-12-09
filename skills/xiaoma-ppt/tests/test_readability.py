"""readability.py 回归测试：python3 -m pytest skills/xiaoma-ppt/tests -q（纯标准库，不需要模板）"""
import json
import os
import subprocess
import sys

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENGINE = os.path.join(ROOT, "engine")
sys.path.insert(0, ENGINE)

import readability as R  # noqa: E402


def args(**kw):
    return argparse_namespace(dict(min_notes=80, max_notes=320, **kw))


def argparse_namespace(d):
    import argparse
    return argparse.Namespace(**d)


GOOD_NOTES = "先点题：三季度规模和收入都超额完成了年度节奏，这是今天要讲的第一个重点。两个事实：管理规模一千二百八十六亿元，同比增长百分之十八点六；有效客户四点二万户，净增五千三百户。桥接下一页：下面看这些数字是怎么来的，先看获客。"


def slide(**kw):
    base = {"from": 3, "title": "核心指标全面达成", "lead": "三季度管理规模和收入都超额完成年度节奏",
            "body": {"type": "stats", "items": [{"value": "1,286", "unit": "亿元", "title": "管理资产规模", "text": "同比增长 18.6%"},
                                                 {"value": "4.2", "unit": "万户", "title": "有效客户", "text": "净增 5,300 户"}]},
            "source": "示例数据", "notes": GOOD_NOTES}
    base.update(kw)
    return base


def test_good_slide_passes():
    r = R.check_slide(0, slide(), args())
    assert r["errors"] == [] and r["warns"] == []
    assert r["on_screen"] > 20 and r["notes"] >= 80


def test_nchars_counts_cjk_and_words():
    assert R.nchars("管理资产规模 1,286 亿元") == 8 + 1   # 8 个汉字 + 数字串算 1
    assert R.nchars("Revenue grew 18.6%") == 3


def test_title_too_long_is_warning():
    r = R.check_slide(0, slide(title="这是一个明显超过十四个字的很长很长的页面标题"), args())
    assert any("标题偏长" in w for w in r["warns"]) and r["errors"] == []


def test_too_many_items_is_error():
    items = [{"title": f"卡{i}", "text": "说明"} for i in range(8)]
    r = R.check_slide(0, slide(body={"type": "cards", "items": items}), args())
    assert any("cards 条目 8 个" in e for e in r["errors"])


def test_page_too_dense_is_error():
    paras = ["这一段有四十个字这一段有四十个字这一段有四十个字这一段有四十个字这一段有四十个字" for _ in range(6)]
    r = R.check_slide(0, slide(body={"type": "text", "paras": paras}), args())
    assert any("上屏" in e and "> 260" in e for e in r["errors"])


def test_notes_rules():
    r = R.check_slide(0, slide(notes="太短"), args())
    assert any("太短" in w for w in r["warns"])
    r = R.check_slide(0, slide(notes=GOOD_NOTES + "详见 https://example.com/a/b"), args())
    assert any("网址" in e for e in r["errors"])
    r = R.check_slide(0, slide(notes=GOOD_NOTES + " 这一段凑字数" * 60), args())
    assert any("讲稿太长" in e for e in r["errors"])
    r = R.check_slide(0, slide(notes=GOOD_NOTES + " - 要点一\n**重点**\n本页讲三件事"), args())
    assert any("Markdown" in w for w in r["warns"]) and any("本页" in w for w in r["warns"])


def test_split_collects_both_sides():
    body = {"type": "split", "left": {"type": "chart", "categories": ["2024", "2025"], "series": [{"name": "营收", "values": [1, 2]}]},
            "right": {"type": "bullets", "items": ["a", "b", "c"]}}
    r = R.check_slide(0, slide(body=body), args())
    assert r["types"] == "chart+bullets" and r["errors"] == []


def test_cli_exit_code(tmp_path):
    good = tmp_path / "good.json"
    good.write_text(json.dumps({"slides": [slide()]}), encoding="utf-8")
    bad = tmp_path / "bad.json"
    bad.write_text(json.dumps({"slides": [slide(notes=GOOD_NOTES + " http://x.y")]}, ensure_ascii=False), encoding="utf-8")
    ok = subprocess.run([sys.executable, os.path.join(ENGINE, "readability.py"), str(good)], capture_output=True, text=True)
    ng = subprocess.run([sys.executable, os.path.join(ENGINE, "readability.py"), str(bad)], capture_output=True, text=True)
    assert ok.returncode == 0, ok.stdout + ok.stderr
    assert ng.returncode == 1 and "❌" in ng.stdout
    js = subprocess.run([sys.executable, os.path.join(ENGINE, "readability.py"), str(good), "--json"], capture_output=True, text=True)
    assert json.loads(js.stdout)[0]["n"] == 0
