#!/usr/bin/env python3
"""deck.json 可读性体检（生成前跑）：python3 engine/readability.py deck.json [--min-notes 80] [--max-notes 320]

逐页统计标题字数、上屏总字数、版式条目数、备注字数，按 references/aesthetics.md 第 3 节的密度上限和
references/readability.md 的讲稿规则报 ❌ / ⚠️。lint.py 查的是生成后的 pptx（溢出 / 出界 / 压字），
这个查的是生成前的内容：字太多、条目太多、备注不像讲稿。退出码：0 全绿，1 有 ❌。

只依赖标准库，不需要模板和 LibreOffice。
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

CJK = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")
LATIN_WORD = re.compile(r"[A-Za-z0-9][A-Za-z0-9'’\-.,%]*")
URL = re.compile(r"https?://|www\.", re.I)
EMOJI = re.compile(r"[\U0001F000-\U0001FAFF\u2600-\u27BF\ufe0f\u20e3]")
MD_MARK = re.compile(r"^\s*([-*•]|\d+[.)])\s+|\*\*|^#{1,6}\s|\|.*\|", re.M)
SELF_REF = re.compile(r"本页|这一页|这页|此页|on this slide|in this slide", re.I)

# 版式条目数上限（aesthetics.md 第 3 节）
LIMITS = {"cards": (2, 6), "bullets": (1, 10), "stats": (1, 4), "process": (2, 6), "timeline": (2, 6),
          "compare": (1, 5), "quote": (1, 1), "statement": (1, 1), "text": (1, 6), "image": (1, 1), "table": (1, 7)}
PER_ITEM = {"cards": 52, "bullets": 30, "stats": 30, "process": 30, "timeline": 30, "compare": 20, "quote": 40, "statement": 40}
PAGE_SOFT, PAGE_HARD = 200, 260
TITLE_CJK, TITLE_WORDS = 14, 7


def nchars(s: str) -> int:
    """上屏字数：中文按字，英文按词，数字串算 1。"""
    if not s:
        return 0
    cjk = len(CJK.findall(s))
    rest = CJK.sub(" ", str(s))
    words = len(LATIN_WORD.findall(rest))
    return cjk + words


def _strs(v):
    """把任意字段拍平成字符串列表。"""
    if v is None:
        return []
    if isinstance(v, str):
        return [v]
    if isinstance(v, (list, tuple)):
        out = []
        for x in v:
            out.extend(_strs(x))
        return out
    if isinstance(v, dict):
        out = []
        for x in v.values():
            out.extend(_strs(x))
        return out
    return [str(v)]


def collect(body: dict | None, acc: dict) -> None:
    """递归收集 body 里的上屏文字和每种版式的条目数。"""
    if not body:
        return
    t = body.get("type")
    if t == "split":
        collect(body.get("left"), acc)
        collect(body.get("right"), acc)
        return
    if t in ("cards", "stats", "process", "timeline"):
        items = body.get("steps" if t == "process" else "items") or []
        acc["items"][t] = acc["items"].get(t, 0) + len(items)
        acc["item_texts"].extend(_strs(items))
    elif t == "bullets":
        items = body.get("items") or []
        acc["items"][t] = acc["items"].get(t, 0) + len(items)
        acc["item_texts"].extend(_strs(items))
    elif t == "compare":
        for side in ("left", "right"):
            s = body.get(side) or {}
            acc["items"][t] = acc["items"].get(t, 0) + len(s.get("items") or [])
            acc["texts"].extend(_strs(s.get("title")))
            acc["item_texts"].extend(_strs(s.get("items")))
        acc["texts"].extend(_strs(body.get("verdict")))
    elif t == "chart":
        acc["items"]["chart"] = acc["items"].get("chart", 0) + len(body.get("categories") or [])
        acc["texts"].extend(_strs(body.get("title")))
        acc["texts"].extend(_strs(body.get("takeaway")))
        acc["texts"].extend(n["name"] for n in body.get("series") or [] if isinstance(n, dict) and n.get("name"))
    elif t == "table":
        rows = body.get("rows") or []
        acc["items"]["table"] = acc["items"].get("table", 0) + len(rows)
        acc["item_texts"].extend(_strs(body.get("header")))
        acc["item_texts"].extend(_strs(rows))
    else:
        acc["texts"].extend(_strs(body))
    acc["types"].append(t)


def check_slide(i: int, s: dict, args) -> dict:
    acc = {"texts": [], "item_texts": [], "items": {}, "types": []}
    for k in ("title", "subtitle", "lead", "conclusion", "source", "heading", "meta"):
        acc["texts"].extend(_strs(s.get(k)))
    acc["texts"].extend(_strs(s.get("items")))          # 目录条目
    acc["texts"].extend(_strs(s.get("slots")))
    collect(s.get("body"), acc)
    notes = " ".join(_strs(s.get("notes")))
    title = " ".join(_strs(s.get("title"))) or " ".join(_strs(s.get("items"))[:1])
    on_screen = sum(nchars(x) for x in acc["texts"]) + sum(nchars(x) for x in acc["item_texts"])
    errors, warns = [], []
    # 标题
    t_cjk, t_words = len(CJK.findall(title)), len(LATIN_WORD.findall(CJK.sub(" ", title)))
    if t_cjk > TITLE_CJK or (t_cjk == 0 and t_words > TITLE_WORDS):
        warns.append(f"标题偏长（{t_cjk} 字 / {t_words} 词，建议 ≤{TITLE_CJK} 字）：从原文里挑更短的结论句或截短")
    # 整页字数
    if on_screen > PAGE_HARD:
        errors.append(f"上屏 {on_screen} 字 > {PAGE_HARD}：拆页或删减")
    elif on_screen > PAGE_SOFT:
        warns.append(f"上屏 {on_screen} 字 > {PAGE_SOFT}：考虑拆页")
    # 版式条目
    for t, n in acc["items"].items():
        if t in LIMITS:
            lo, hi = LIMITS[t]
            if n < lo or n > hi:
                (errors if n > hi else warns).append(f"{t} 条目 {n} 个（建议 {lo}–{hi}）")
        if t == "chart" and n > 12:
            errors.append(f"chart 类目 {n} 个 > 12")
    if acc["types"].count("chart") and len({n.get("name") for n in (s.get("body") or {}).get("series") or [] if isinstance(n, dict)}) > 3:
        errors.append("chart 系列 > 3")
    # 单条长度
    for t, lim in PER_ITEM.items():
        if t in acc["items"]:
            long = [x for x in acc["item_texts"] if nchars(x) > lim]
            if long:
                warns.append(f"{t} 有 {len(long)} 条超过 {lim} 字（最长 {max(nchars(x) for x in long)}）")
    # 备注 = 讲稿
    nn = nchars(notes)
    if nn == 0:
        warns.append("没有备注：每页备注应是讲稿（3–5 个要点，点题 → 事实 → 桥接下一页）")
    else:
        if nn < args.min_notes:
            warns.append(f"备注 {nn} 字 < {args.min_notes}：太短，不像讲稿")
        if nn > args.max_notes:
            errors.append(f"备注 {nn} 字 > {args.max_notes}：讲稿太长应拆页，不是加快语速")
        if URL.search(notes):
            errors.append("备注里有网址：网址放讲义 / 手册，不进口播稿")
        if MD_MARK.search(notes):
            warns.append("备注里有列表 / Markdown 符号：写成完整口语句子")
        if SELF_REF.search(notes):
            warns.append("备注里有「本页 / 这一页」：讲稿直接说内容，不说页面")
    if EMOJI.search(notes) or any(EMOJI.search(x) for x in acc["item_texts"] + acc["texts"]):
        warns.append("有 emoji：投影字体常缺字，换成文字或图标")
    return {"n": i, "from": s.get("from"), "title": title[:24], "types": "+".join(t for t in acc["types"] if t) or "-",
            "on_screen": on_screen, "notes": nn, "errors": errors, "warns": warns}


def check_deck(deck: dict, args) -> list[dict]:
    slides = deck.get("slides") or []
    return [check_slide(i, s, args) for i, s in enumerate(slides)]


def main() -> int:
    ap = argparse.ArgumentParser(description="deck.json 可读性体检")
    ap.add_argument("deck")
    ap.add_argument("--min-notes", type=int, default=80, help="讲稿最短字数（默认 80）")
    ap.add_argument("--max-notes", type=int, default=320, help="讲稿最长字数（默认 320）")
    ap.add_argument("--json", action="store_true", help="输出 JSON")
    args = ap.parse_args()
    deck = json.loads(Path(args.deck).read_text(encoding="utf-8"))
    rows = check_deck(deck, args)
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=1))
    else:
        print(f"{'#':>2}  {'from':>4}  {'版式':<14} {'上屏':>4} {'备注':>4}  标题 / 问题")
        for r in rows:
            print(f"{r['n']:>2}  {str(r['from']):>4}  {r['types'][:14]:<14} {r['on_screen']:>4} {r['notes']:>4}  {r['title']}")
            for e in r["errors"]:
                print(f"      ❌ {e}")
            for w in r["warns"]:
                print(f"      ⚠️ {w}")
        ne = sum(len(r["errors"]) for r in rows)
        nw = sum(len(r["warns"]) for r in rows)
        print(f"\n共 {len(rows)} 页：❌ {ne}，⚠️ {nw}。❌ 必须修（拆页 / 删字 / 改备注）；⚠️ 每条写一句「可接受」的理由或修掉。")
    return 1 if any(r["errors"] for r in rows) else 0


if __name__ == "__main__":
    sys.exit(main())
