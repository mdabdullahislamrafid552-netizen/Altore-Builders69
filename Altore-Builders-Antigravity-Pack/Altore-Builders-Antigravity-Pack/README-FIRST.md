# Altore Builders — Antigravity Asset Pack

এই pack-টি unzip করে Antigravity project-এর সঙ্গে upload করবেন। সব image একই কাজে ব্যবহার করা যাবে না—`references` folder-এর বেশিরভাগ file design direction বোঝানোর জন্য, live website image হিসেবে নয়।

## প্রথমে যে files upload করবেন

1. `logo/logo-master-transparent.png`
2. `logo/webp/logo-header-160.webp`
3. `logo/webp/logo-footer-320.webp`
4. `social/brand-style-board.png`
5. `references/09-one-page-layout-reference.png`
6. সম্পূর্ণ `references` folder
7. `docs/ANTIGRAVITY-MASTER-PROMPT.md`
8. `docs/ASSET-MAP.md`

## গুরুত্বপূর্ণ নিয়ম

- Logo-র shape, color, text বা metallic finish পরিবর্তন করবেন না।
- Header-এ circular logo desktop-এ 60–64px এবং mobile-এ 46–50px display করবেন। High-resolution source হিসেবে 160px file ব্যবহার করবেন।
- Instagram/browser UI website-এ দেখাবেন না।
- `references/01`, `02`, `03`, `06`, `07`, `08`, `09` শুধু brand/layout/content reference। এগুলো hero background বা public project photo হিসেবে ব্যবহার করবেন না।
- `references/05-chimney-before-after-reference.png` project section-এ ব্যবহার করা যেতে পারে, কারণ এটি clean before/after project visual।
- `references/04-kitchen-remodel-visual-reference.png` resolution কম; prototype-এ ব্যবহার করা যায়, production-এ original project photo দিয়ে replace করা ভালো।
- কোনো fake review, award, project count, experience year বা client name যোগ করবেন না।

## Antigravity-তে কাজের order

1. সব assets upload করুন।
2. `docs/ANTIGRAVITY-MASTER-PROMPT.md`-এর সম্পূর্ণ prompt paste করুন।
3. Builder-কে exact filenames preserve করতে বলুন।
4. Build শেষ হলে desktop 1440px এবং mobile 390px preview check করুন।
5. পরে original project photos পাওয়া গেলে `src/data/siteData` বা central image map থেকে placeholder images replace করুন।

Detailed placement instructions: `docs/ASSET-MAP.md`

`ready-to-copy/public/assets/altore/` folder-এ website-এর essential logo, favicon, social card এবং chimney project image আগে থেকেই flat public-assets structure-এ রাখা আছে। চাইলে এই folder সরাসরি generated project-এর `public/assets/`-এ copy করবেন।
