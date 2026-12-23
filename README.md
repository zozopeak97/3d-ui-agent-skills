# 3D UI Agent Skills

Three original, task-focused skills for agents that build 3D user interfaces for the web. Start with the smallest useful amount of depth. Keep ordinary interface controls usable when the 3D effect is off.

| Skill | Use it to |
| --- | --- |
| [Web 3D components](skills/web-3d-components/SKILL.md) | Choose CSS 3D, Three.js or React Three Fiber and build a scene with HTML controls. |
| [Spatial panels](skills/spatial-panels/SKILL.md) | Lay out depth, focus and input across narrow screens and immersive views. |
| [Review 3D accessibility](skills/review-3d-accessibility/SKILL.md) | Check keyboard, motion, graphics fallback and performance. |

Copy a skill's whole directory into your agent's supported skills folder. The installation location depends on the agent. Example prompt: “Use `spatial-panels` to build a product preview with keyboard controls and a usable flat view.”

## What is in this repo?

| Term | Here |
| --- | --- |
| UI design | The work of designing how an interface looks and behaves. The skills guide that work. |
| Component library (UI kit) | The [reusable buttons, control groups and panels](ui-kit/README.md). |
| Design showcase | The [Spatial Studio](examples/spatial-studio/index.html) and the [offline spatial card](examples/spatial-card/index.html), which show the components together. A showcase is an example, not the library. |
| Design system | The [shared design decisions and tokens](design-system/README.md) for color, spacing, focus and motion. This is a starter, not a full system. |

## Run locally

**Spatial Studio** is the advanced showcase: live WebGL with a procedural object, three materials, pointer orbit, keyboard-operable rotation/reset, and a flat fallback that retains the selected finish. Three.js renders the scene, and pmndrs/uikit renders a decorative panel inside it. Essential instructions and controls are native HTML. The studio starts flat and only downloads the WebGL scene when you choose 3D view. There is no automatic camera movement. The illustrated hero, real finish images and short transitions turn it into an exhibit; the transitions respect the browser’s reduced-motion setting.

```sh
npm ci
npm run dev
```

Use Node 22.12 or newer. Open `/examples/spatial-studio/` at the local address printed by Vite. Build for deployment with `npm run build`. `npm run preview` serves the built version. The smaller [`examples/spatial-card/index.html`](examples/spatial-card/index.html) still opens from disk without installing anything.

```sh
npm test
npx playwright install chromium
npm run build
npm run test:browser
```

The browser checks use Chromium software WebGL and mobile touch emulation, not a test of real-device GPU speed or screen-reader speech. To also check the flat fallback in Firefox, run `npx playwright install firefox`, then `STUDIO_FIREFOX=1 npm run test:browser`. See the [flat-card checklist](examples/spatial-card/checklist.md) and the [upstream source and license notes](THIRD_PARTY.md).

## العربية

**تصميم الواجهات (UI design)** هو شغل تصميم شكل الواجهة وطريقة استخدامها. **[مكتبة المكوّنات (UI kit)](ui-kit/README.md)** فيها عناصر قابلة لإعادة الاستخدام. **[معرض التصميم](examples/spatial-card/index.html)** بيعرض المكوّنات مع بعض بواجهة جاهزة للتجربة. **[نظام التصميم](design-system/README.md)** بيحدّد القواعد والألوان والمسافات المشتركة. الموجود هون أساس لنظام، مش نظام كامل بعد.

ثلاث مهارات أصلية للإيجنت لحتى يبني واجهات ويب ثلاثية الأبعاد: مكوّنات 3D، ترتيب اللوحات بالمشهد، وفحص إمكانية الوصول والأداء. انسخ مجلد المهارة كاملاً لمكان المهارات اللي بيدعمه الإيجنت عندك.

جرّب [`index.html`](examples/spatial-card/index.html) بمتصفحك. المثال بيبدّل بين عرض ثلاثي بـCSS وعرض مسطّح. أزرار التحكم بتضل خارج المشهد وبنفس المكان. لو جهازك مفعّل تقليل الحركة، المثال بيبدأ بالعرض المسطّح. ما فيه تثبيت ولا اتصال بالشبكة. لفحص ملفات المهارات والروابط، شغّل `node --test scripts/validate.test.cjs` من مجلد المشروع. لاختبار المتصفح الآلي، استخدم أوامر Playwright فوق.

**Spatial Studio** هو المعرض المتقدّم: مشهد WebGL، ثلاث خامات، تدوير وتحكّم بالكيبورد، وعرض مسطّح بيحافظ على الخامة المختارة. لتشغيله، شغّل `npm ci` وبعدين `npm run dev` وافتح `/examples/spatial-studio/` على العنوان المحلي اللي بيظهر.
