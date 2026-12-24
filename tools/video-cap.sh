#!/bin/sh
# Dựng video code cho mọi bài của một cấp, bỏ qua bài đã có: sh tools/video-cap.sh hsk2
cd "$(dirname "$0")/.." || exit 1
ids=$(node -e "global.window={ZH:{levels:[]}};require('./data/$1.js');console.log(window.ZH.levels[0].lessons.map(s=>s.id).join(' '))")
for id in $ids; do
  [ -f "video/code/$id.mp4" ] && continue
  for lan in 1 2; do
    PYTHONIOENCODING=utf8 python tools/video-code.py "$id" 2>&1 | grep -v -i warn | tail -3
    [ -f "video/code/$id.mp4" ] && break
  done
done
echo "XONG $1"
