#!/bin/sh
# بينشر الموقع على https://mohamed22184.github.io
#
# الريبو `mohamed22184.github.io` فيه الموقع المبني (dist) بس — الكود
# فاضل في `planet-motion` الخاص. GitHub بينشر أي ريبو بالاسم ده
# تلقائيًا من main.
#
# الاستخدام:  cd site && sh scripts/deploy.sh
set -e
export PATH="$HOME/.local/node/bin:$PATH"
cd "$(dirname "$0")/.."

REMOTE=git@github.com:mohamed22184/mohamed22184.github.io.git

npm run build

OUT=$(mktemp -d)
cp -R dist/. "$OUT/"
# من غير الملف ده GitHub بيشغّل Jekyll، وJekyll بيتجاهل أي فولدر
# بيبدأ بـ`_` — يعني `_astro/` (كل الـCSS والـJS) كان هيختفي.
touch "$OUT/.nojekyll"

cd "$OUT"
git init -q -b main
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
# force: الريبو ده نسخة من البيلد مش تاريخ شغل — كل نشر بيستبدل اللي قبله
git push -q --force "$REMOTE" main
cd - >/dev/null
rm -rf "$OUT"
echo "✓ اتنشر — https://mohamed22184.github.io (بياخد دقيقة لحد ما يظهر)"
