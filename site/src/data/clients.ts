// العملاء اللي اشتغل معاهم — الأسماء متاخدة من أرشيف Vimeo
// (https://vimeo.com/user143715046)، مش مكتوبة من الراس.
//
// اللوجو: حط ملف باسم الـslug في `public/clients/` —
// `faya.svg` أو `faya.png`. اللي ملوش ملف بيتعرض اسمه مكتوب
// (wordmark) بدل مربع فاضي، فالصف بيفضل كامل وإنت بتضيف اللوجوهات
// واحد واحد. SVG أحسن: بيفضل حاد على أي مقاس وحجمه أصغر.
//
// لون اللوجو مش مهم: الموقع بيحوّله أبيض بالـCSS. المهم إن الخلفية
// تكون شفافة.

export type Client = { slug: string; name: string };

export const clients: Client[] = [
  { slug: 'dragon',        name: 'Dragon' },
  { slug: 'teryana',       name: 'Teryana' },
  { slug: 'faya',          name: 'Faya' },
  { slug: 'fit-punch',     name: 'FIT Punch GYM' },
  { slug: 'iasst',         name: 'IASST' },
  { slug: 'grids99',       name: 'GRIDS99' },
  { slug: 'likemoon',      name: 'Likemoon' },
  { slug: 'movera',        name: 'Movera' },
  { slug: 'gam3ty',        name: 'جامعتي' },
  { slug: 'world-sport',   name: 'World Sport' },
  { slug: 'the-greek-gym', name: 'The Greek GYM' },
  { slug: 'qaf',           name: 'Qaf' },
  { slug: 'nutribites',    name: 'Nutribites' },
  { slug: 'yamdoors',      name: 'Yamdoors' },
  { slug: 'home-ksa',      name: 'Home KSA' },
  { slug: 'barq',          name: 'Barq' },
  { slug: 'joint-clinic',  name: 'Joint Clinic' },
  { slug: 'tax-man',       name: 'TAX MAN' },
  { slug: 'malaz',         name: 'Malaz' },
  { slug: 'hike',          name: 'Hike' },
  { slug: 'slim-and-fit',  name: 'Slim & Fit' },
  { slug: 'falcon-club',   name: 'Falcon Club' },
  { slug: 'tomato-coffee', name: 'Tomato Coffee' },
  { slug: 'hirak',         name: 'Hirak' },
  { slug: 'asenda',        name: 'Asenda' },
  { slug: 'beyo-mate',     name: 'Beyo Mate' },
  { slug: 'koch',          name: 'Koch' },
];
