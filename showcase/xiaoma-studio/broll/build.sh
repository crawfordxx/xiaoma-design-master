#!/usr/bin/env bash
# 生成 B-roll 展示资产：38 个镜头的海报帧、16 套风格对照、竖屏样张、示例计划、成片 reel。
# 用法：bash showcase/xiaoma-studio/broll/build.sh   （需要 node、ffmpeg、studio 引擎已 npm install）
set -euo pipefail
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
SKILL="$REPO/skills/xiaoma-studio"
OUT="$REPO/showcase/xiaoma-studio/broll"
ENGINE="$SKILL/engine"
CREATE="$SKILL/broll/scripts/create.mjs"
POSTER="$OUT/presenter.svg"
TMP="$(mktemp -d /tmp/broll-showcase.XXXXXX)"
mkdir -p "$OUT/posters" "$OUT/styles" "$OUT/portrait" "$OUT/docs"

echo "== 1/5 海报帧（16:9，结束帧）"
ids=$(cd "$SKILL/broll/shots" && ls *.mjs | grep -v "^_" | sed 's/\.mjs$//')
for id in $ids; do
  dur=$(node -e "import('$SKILL/broll/shots/$id.mjs').then(m=>console.log(m.meta.duration))" 2>/dev/null)
  t=$(python3 -c "print(max(0.5, round($dur-0.6,2)))")
  [ -f "$OUT/posters/$id.jpg" ] && continue
  node "$CREATE" --shot "$id" --out "$TMP/$id" --poster "$POSTER" --style "$(node -e "import('$SKILL/broll/shots/$id.mjs').then(m=>console.log(m.meta.defaultStyle||'black-grid-white'))" 2>/dev/null)" --stills "$t" --dir "$TMP/$id/stills" >/dev/null 2>"$TMP/$id.err" || { echo "FAIL $id"; cat "$TMP/$id.err"; continue; }
  magick "$TMP/$id/stills/000.png" -resize 960x540 -quality 86 "$OUT/posters/$id.jpg"
  echo "  $id"
done

echo "== 2/5 16 套风格对照（kpi-quad-strip）"
for st in black-grid-white pure-bw dark-yellow-grid frosted-white craft-green-mat ice-blue-lab wallstreet-crimson-gold sandbox-mint-stack pitch-neon-lime walnut-studio-cyan noir-crimson-spec paper-ink-orange grunge-vintage-sand studio-silver-noir cobalt-course terracotta-desk-grid; do
  [ -f "$OUT/styles/$st.jpg" ] && continue
  node "$CREATE" --shot kpi-quad-strip --out "$TMP/st-$st" --style "$st" --stills 6.0 --dir "$TMP/st-$st/stills" >/dev/null 2>&1 || { echo "FAIL style $st"; continue; }
  magick "$TMP/st-$st/stills/000.png" -resize 640x360 -quality 86 "$OUT/styles/$st.jpg"
done

echo "== 3/5 竖屏样张（9:16）"
for id in ranking-top-five kpi-quad-strip steps-numbered-pill diagram-funnel-absorption lower-third-nameplate compare-feature-matrix; do
  [ -f "$OUT/portrait/$id.jpg" ] && continue
  node "$CREATE" --shot "$id" --out "$TMP/p-$id" --aspect 9:16 --poster "$POSTER" --stills 6.0 --dir "$TMP/p-$id/stills" >/dev/null 2>&1 || { echo "FAIL portrait $id"; continue; }
  magick "$TMP/p-$id/stills/000.png" -resize 405x720 -quality 86 "$OUT/portrait/$id.jpg"
done

echo "== 4/5 示例计划"
cp "$OUT/script.txt" "$TMP/script.txt"
node "$CREATE" --plan "$TMP/script.txt" --out "$OUT/plan.json" >/dev/null 2>&1 || true

echo "== 5/5 成片 reel"
render() { # id style duration
  local id="$1" style="$2"
  node "$CREATE" --shot "$id" --out "$TMP/v-$id" --style "$style" --poster "$POSTER" --render --scale 1 >/dev/null 2>"$TMP/v-$id.err" || { echo "FAIL render $id"; cat "$TMP/v-$id.err"; return 1; }
}
clips=()
for spec in "chapter-label-stack dark-yellow-grid" "kpi-quad-strip black-grid-white" "ranking-top-five frosted-white" "diagram-funnel-absorption cobalt-course" "steps-numbered-pill pure-bw" "chart-stacked-share-shift frosted-white" "compare-feature-matrix sandbox-mint-stack" "diagram-sequence-lanes ice-blue-lab" "type-copy-correction pitch-neon-lime" "ui-phone-coverflow-fan black-grid-white"; do
  set -- $spec
  if [ -f "$OUT/docs/clip-$1.mp4" ]; then clips+=("$OUT/docs/clip-$1.mp4"); continue; fi
  render "$1" "$2" && ffmpeg -hide_banner -loglevel error -y -i "$TMP/v-$1/output.mp4" -vf "scale=960:540:flags=lanczos" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart "$OUT/docs/clip-$1.mp4" && clips+=("$OUT/docs/clip-$1.mp4") && echo "  clip $1"
done
if [ ${#clips[@]} -gt 0 ]; then
  printf "file '%s'\n" "${clips[@]}" > "$TMP/reel.txt"
  # 片段是 960×540 的网页版；reel 放大到 1280×720 便于在 README 里看
  ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$TMP/reel.txt" -vf "scale=1280:720:flags=lanczos" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart "$REPO/showcase/xiaoma-studio/docs/broll-reel.mp4"
  ffprobe -v error -show_entries format=duration -of csv=p=0 "$REPO/showcase/xiaoma-studio/docs/broll-reel.mp4"
fi
echo "DONE $OUT"
