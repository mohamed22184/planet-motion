// مصدر واحد للشغل: الصفحة الرئيسية بتبني منه الفراغ الثلاثي،
// وصفحات المشاريع بتتولّد منه كمان. أي مشروع جديد بيتضاف هنا بس.

export type Item = {
  slug: string;
  title: string;
  client: string;
  role: string;
  year: string;
  tools: string;
  tc: string;
  /** رقم الفيديو على Vimeo — منه البلاير في صفحة المشروع والـposter.
   *  فاضي = الكارت يفضل مستطيل من غير صورة ولا بلاير. */
  vimeo: string;
  brief: string;
  approach: string;
  result: string;
  /** عرض الكارت في الفراغ (بكسل، على مقاس 1440) */
  w: number;
  ar: string;
  /** إزاحة الكارت عن مركز عنقوده */
  dx: number; dy: number; dz: number;
};

export type Section = {
  id: string;
  label: string;
  meta: string;
  /** مسافة المشاهدة للقطة دي */
  d: number;
  /** مركز العنقود في الفراغ */
  x: number; y: number; z: number;
  items: Item[];
};

// الشغل الحقيقي من https://vimeo.com/user143715046 — العنوان والمدة
// والسنة والنسبة كلها من بيانات الفيديو نفسه على Vimeo، مش متخمّنة.
// الجرد الكامل (72 فيديو) في docs/vimeo-inventory.md.
//
// الـbrief سطر وصفي من اللي باين في الفيديو. الـapproach والـresult
// فاضيين عن قصد: دول محتاجين كلام منك (قرارات الشغل، رد فعل العميل)،
// والقسم الفاضي مابيتعرضش في صفحة المشروع بدل ما نخترع أرقام.
type Spec = {
  slug: string; title: string; client?: string; role: string;
  year: string; tc: string; vimeo: string; brief: string;
  w: number; ar: string; dx: number; dy: number; dz: number;
};
const P = (o: Spec): Item => ({
  tools: 'After Effects · Premiere Pro',
  approach: '', result: '',
  ...o,
  client: o.client ?? '',
});

/** للكروت اللي مش مشاريع (About / Contact) */
const Page = (slug: string, title: string, w: number, ar: string): Item => ({
  slug, title, client: '', role: '', year: '', tools: '', tc: '', vimeo: '',
  brief: '', approach: '', result: '', w, ar, dx: 0, dy: 0, dz: 0,
});

export const sections: Section[] = [
  {
    // مفيش ريل على Vimeo — المركز بياخد أقوى شغلانة لحد ما الريل يتعمل
    id: 'reel', label: 'Featured', meta: 'Dragon', d: 470,
    x: 0, y: 0, z: -250,
    items: [
      P({ slug: 'dragon', title: 'Dragon', client: 'Dragon', role: 'Motion design',
          year: '2026', tc: '00:34', vimeo: '1163464194', w: 250, ar: '9 / 16',
          dx: 0, dy: 0, dz: 0,
          brief: 'من حملة Dragon: فيديوهات عمودية وتيزرات ولوجو أنيميشن للبراند — 12 فيديو للحملة كلها على Vimeo.' }),
    ],
  },
  {
    // كل عنقود فيه كارت مسيطر وباقي الكروت أصغر بوضوح — التباين في
    // المقاس هو اللي بيدي العين نقطة تبدأ منها
    id: 'motion', label: 'Motion', meta: '05 films', d: 180,
    x: -1560, y: -700, z: -1200,
    items: [
      P({ slug: 'founding-day', title: 'Founding Day', role: 'Motion design',
          year: '2025', tc: '01:19', vimeo: '1072678336', w: 470, ar: '16 / 9',
          dx: -150, dy: -120, dz: 200,
          brief: 'فيديو يوم التأسيس السعودي — كولاج موشن بالعرض، دقيقة و19 ثانية.' }),
      P({ slug: 'faya', title: 'Faya', client: 'Faya', role: 'Motion design',
          year: '2026', tc: '00:27', vimeo: '1163466303', w: 130, ar: '9 / 16',
          dx: 250, dy: -205, dz: -60,
          brief: 'سلسلة إعلانات عمودية لمنتجات Faya — 4 فيديوهات.' }),
      P({ slug: 'teryana', title: 'Teryana', client: 'Teryana', role: 'Motion design',
          year: '2025', tc: '00:40', vimeo: '1102044967', w: 130, ar: '9 / 16',
          dx: 255, dy: 60, dz: 150,
          brief: 'سلسلة لـTeryana للقهوة: بروموهات وموشن للباكدجات — 5 فيديوهات.' }),
      P({ slug: 'likemoon', title: 'Likemoon', client: 'Likemoon', role: 'Motion design',
          year: '2026', tc: '00:20', vimeo: '1197486588', w: 140, ar: '9 / 16',
          dx: -95, dy: 215, dz: -110,
          brief: 'إعلانات عمودية لمنتجات Likemoon — 3 فيديوهات.' }),
      P({ slug: 'iasst-saudi', title: 'IASST — Now in Saudi', client: 'IASST', role: 'Motion design',
          year: '2025', tc: '00:58', vimeo: '1102040413', w: 125, ar: '9 / 16',
          dx: 110, dy: 280, dz: -260,
          brief: 'كولاج موشن لإعلان وصول IASST للسعودية.' }),
    ],
  },
  {
    id: 'ai', label: 'AI', meta: '03 pieces', d: 190,
    x: 1580, y: -700, z: -1600,
    items: [
      P({ slug: 'ai-interior-01', title: 'AI Interior 01', role: 'AI visuals · Edit',
          year: '2025', tc: '00:30', vimeo: '1134084129', w: 200, ar: '9 / 16',
          dx: 90, dy: -110, dz: 180,
          brief: 'تصميم داخلي متولّد بالذكاء الاصطناعي — تحوّلات مستوحاة من الطبيعة.' }),
      P({ slug: 'ai-interior-02', title: 'AI Interior 02', role: 'AI visuals · Edit',
          year: '2025', tc: '00:25', vimeo: '1134077763', w: 140, ar: '9 / 16',
          dx: -200, dy: -40, dz: -40,
          brief: 'من نفس السلسلة: مساحات داخلية متولّدة بالذكاء الاصطناعي، مستوحاة من الطبيعة.' }),
      P({ slug: 'ai-interior-03', title: 'AI Interior 03', role: 'AI visuals · Edit',
          year: '2025', tc: '00:32', vimeo: '1134077575', w: 140, ar: '9 / 16',
          dx: 235, dy: 215, dz: 60,
          brief: 'الجزء التالت من السلسلة — نفس الفكرة على مساحة تانية.' }),
    ],
  },
  {
    id: 'edit', label: 'Edit', meta: '04 cuts', d: 185,
    x: -1700, y: 620, z: -1000,
    items: [
      P({ slug: 'iasst-event', title: 'IASST Event', client: 'IASST', role: 'Edit',
          year: '2025', tc: '00:43', vimeo: '1102040193', w: 450, ar: '16 / 9',
          dx: -130, dy: -115, dz: 190,
          brief: 'تغطية فعالية IASST — مونتاج بالعرض.' }),
      P({ slug: 'malaz', title: 'Malaz', client: 'Malaz', role: 'Edit',
          year: '2025', tc: '01:31', vimeo: '1100845389', w: 130, ar: '9 / 16',
          dx: 330, dy: -185, dz: -70,
          brief: 'فيديو Malaz — مونتاج عمودي، دقيقة ونص.' }),
      P({ slug: 'barq', title: 'Barq', client: 'Barq', role: 'Edit',
          year: '2025', tc: '01:22', vimeo: '1102036132', w: 130, ar: '9 / 16',
          dx: 250, dy: 135, dz: 140,
          brief: 'فيديو Barq — مونتاج عمودي لمتحدثة قدام الكاميرا.' }),
      P({ slug: 'joint-clinic', title: 'Joint Clinic', client: 'Joint Clinic', role: 'Edit',
          year: '2025', tc: '01:12', vimeo: '1102035227', w: 140, ar: '9 / 16',
          dx: -85, dy: 215, dz: -190,
          brief: 'فيديو Joint Clinic — مونتاج عمودي لمتحدث قدام الكاميرا.' }),
    ],
  },
  {
    id: 'about', label: 'About', meta: 'Banha · Egypt', d: 300,
    x: 1720, y: 620, z: -2000,
    items: [Page('about', 'About', 430, '1 / 1')],
  },
  {
    id: 'contact', label: 'Contact', meta: "Let's talk", d: 300,
    x: 0, y: 1250, z: -2400,
    items: [Page('contact', 'Contact', 500, '16 / 9')],
  },
];

/** كل المشاريع بالترتيب — للتنقّل «المشروع اللي بعده» */
export const allItems = sections.flatMap((s) =>
  s.items.map((it) => ({ ...it, section: s.label, sectionId: s.id })),
);

/** اسم ملف اللوب = slug المشروع (`faya.mp4`) — **مصدر واحد**.
 *  كان فيه تسميتين: الرئيسية بترقم (`motion-1`) وصفحة المشروع
 *  بالقسم+الـslug، فملف واحد مكنش يخدم الاتنين والهيرو كان هيفضل
 *  فاضي مهما تضيف. الـslug فريد أصلًا (هو مسار الصفحة). */
export const loopBase = (slug: string) => slug;

/** الصفحتين دول ليهم صفحاتهم الخاصة، مش صفحات مشاريع */
export const projectItems = allItems.filter(
  (i) => i.sectionId !== 'about' && i.sectionId !== 'contact',
);
