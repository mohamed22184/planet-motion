// بينزّل صورة الغلاف (poster) لكل مشروع من Vimeo، من الـoEmbed العام —
// مفيش توكن ولا مفتاح. الصورة بتروح `public/posters/<slug>.jpg`.
//
// القياس: الـposter صورة واحدة ~40KB بتظهر فورًا، واللوب mp4 بـ1MB
// بينزل بعدها لو موجود. يعني الكارت مابيفضلش مستطيل فاضي وإحنا
// مستنيين تصدير اللوبات.
//
// الاستخدام:  node scripts/fetch-posters.mjs            (الناقص بس)
//             node scripts/fetch-posters.mjs --force    (ينزّل كله تاني)
import { mkdir, writeFile, access } from 'node:fs/promises';
import { allItems } from '../src/data/work.ts';

const DIR = new URL('../public/posters/', import.meta.url);
const force = process.argv.includes('--force');

await mkdir(DIR, { recursive: true });

const exists = async (u) => access(u).then(() => true, () => false);

let got = 0, skipped = 0, failed = 0;

for (const item of allItems) {
  if (!item.vimeo) continue;
  const out = new URL(`${item.slug}.jpg`, DIR);
  if (!force && (await exists(out))) { skipped++; continue; }

  const api = `https://vimeo.com/api/oembed.json?url=${
    encodeURIComponent(`https://vimeo.com/${item.vimeo}`)
  }&maxwidth=1280`;

  try {
    const meta = await fetch(api).then((r) => {
      if (!r.ok) throw new Error(`oembed ${r.status}`);
      return r.json();
    });
    // الـthumbnail بييجي بمقاس مصغّر في اللينك؛ بنطلب أوسع نسخة
    const src = meta.thumbnail_url.replace(/_\d+x\d+/, '_1280');
    const buf = await fetch(src).then((r) => {
      if (!r.ok) throw new Error(`image ${r.status}`);
      return r.arrayBuffer();
    });
    await writeFile(out, Buffer.from(buf));
    console.log(`✓ ${item.slug}.jpg  (${(buf.byteLength / 1024).toFixed(0)}KB)  ${meta.title}`);
    got++;
  } catch (err) {
    console.error(`✗ ${item.slug} — ${item.vimeo}: ${err.message}`);
    failed++;
  }
}

console.log(`\n${got} نزلوا · ${skipped} موجودين · ${failed} فشلوا`);
if (failed) process.exitCode = 1;
