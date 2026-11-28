// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // الموقع منشور على GitHub Pages لحد ما يبقى فيه دومين خاص.
  // اللينكات المطلقة (canonical وOG والـsitemap) كلها بتتبني منه —
  // لو اتغيّر الدومين، ده السطر الوحيد اللي يتغيّر.
  site: 'https://mohamed22184.github.io',
});
