# لوبات البريفيو

اللوبات القصيرة اللي بتتعرض في كروت الرئيسية وفي هيرو صفحة المشروع.

## التسمية
**اسم الملف = slug المشروع** (نفس اللي في اللينك `/work/<slug>`).
ملف واحد بيخدم الكارت والهيرو — مفيش نسختين بتسميتين.

| الملف | المكان |
|---|---|
| `dragon.mp4` | Featured — مركز الفراغ |
| `founding-day.mp4` | Motion — Founding Day |
| `faya.mp4` | Motion — Faya |
| `teryana.mp4` | Motion — Teryana |
| `likemoon.mp4` | Motion — Likemoon |
| `iasst-saudi.mp4` | Motion — IASST Now in Saudi |
| `ai-interior-01.mp4` | AI — AI Interior 01 |
| `ai-interior-02.mp4` | AI — AI Interior 02 |
| `ai-interior-03.mp4` | AI — AI Interior 03 |
| `iasst-event.mp4` | Edit — IASST Event |
| `malaz.mp4` | Edit — Malaz |
| `barq.mp4` | Edit — Barq |
| `joint-clinic.mp4` | Edit — Joint Clinic |
| `about.mp4` | كارت About |
| `contact.mp4` | كارت Contact |

لحد ما اللوب يتحط، الكارت بيعرض صورة الغلاف من Vimeo
(`public/posters/<slug>.jpg`) — مش مستطيل فاضي.

لو غيّرت أسماء المشاريع في `src/data/work.ts`، أسماء الملفات بتتغير
معاها (الـslug هو المصدر).

الكارت اللي ملوش ملف مابياخدش عنصر فيديو أصلًا — بيفضل مستطيل فاضي
من غير أي طلب شبكة. يعني تقدر تضيفهم واحد واحد وتشوف النتيجة.

## المواصفات
| | |
|---|---|
| المدة | 3 ثواني |
| الصوت | متشال خالص |
| الدقة | 720p |
| الحجم | أقل من 1MB |
| الكودك | H.264 (ملف `.mp4`) |

ممكن تضيف نسخة `.webm` جنب الـ`.mp4` لو حبيت — المتصفح بياخد الأول
اللي يقدر يشغّله.

> **القياس:** الفيديو هو أغلى حاجة في الصفحة مش العمق. عشان كده
> الموقع بيشغّل لوب القسم المركّز عليه بس، وبيوقفه أثناء حركة
> الكاميرا. التفاصيل في `docs/motion-system.md`.
