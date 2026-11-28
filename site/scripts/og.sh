#!/bin/sh
# بيصوّر /og ويحفظها `public/og.jpg` — شغّل الديف سيرفر الأول (./dev.sh).
#
# بنصوّر 1200×630 بكثافة ×2 وبنقص الكارت (800×420 من 200,105) بدل ما
# نصوّر 800×420 على طول: في المقاس الصغير دوك الموقع بيدخل في الكادر.
set -e
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP=$(mktemp -d)
"$CHROME" --headless --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 \
  --screenshot="$TMP/full.png" http://localhost:4321/og >/dev/null 2>&1
sips -c 840 1600 --cropOffset 210 400 "$TMP/full.png" --out "$TMP/card.png" >/dev/null
sips -z 420 800 "$TMP/card.png" --out "$TMP/small.png" >/dev/null
sips -s format jpeg -s formatOptions 85 "$TMP/small.png" \
  --out "$(dirname "$0")/../public/og.jpg" >/dev/null
rm -rf "$TMP"
echo "✓ public/og.jpg"
