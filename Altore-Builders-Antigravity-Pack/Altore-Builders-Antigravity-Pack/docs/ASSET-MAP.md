# Altore Builders — Website Asset Map

## Logo and browser assets

| File | Website placement | CSS display size | Notes |
|---|---|---:|---|
| `logo/webp/logo-header-160.webp` | Desktop sticky header | 60–64px square | Preferred header asset; transparent outside circle |
| `logo/png/logo-mobile-112.png` | Mobile header | 46–50px square | Keep aspect ratio 1:1 |
| `logo/webp/logo-footer-320.webp` | Footer brand block | 140–170px square | Do not stretch |
| `logo/png/favicon-32.png` | Browser favicon | 32×32 | Add to `<head>` |
| `logo/png/favicon-48.png` | Browser favicon fallback | 48×48 | Add to `<head>` |
| `logo/png/apple-touch-icon-180.png` | Apple touch icon | 180×180 | Add to `<head>` |
| `logo/png/android-chrome-192.png` | PWA/Android icon | 192×192 | Manifest asset |
| `logo/png/android-chrome-512.png` | PWA/Android large icon | 512×512 | Manifest asset |
| `logo/logo-master-transparent.png` | Master/fallback | Native 623×623 | Never upscale past native size |
| `logo/logo-original-640x648.png` | Archive only | — | Untouched original supplied by client |

## Social and design system assets

| File | Placement | Notes |
|---|---|---|
| `social/brand-style-board.png` | Antigravity visual reference only | Defines black/gold/cream palette, tone and brand copy |
| `social/og-share-card-1200x630.png` | Open Graph and social sharing preview | Use as `og:image` and `twitter:image` |
| `social/visual-reference-contact-sheet.png` | Antigravity visual reference only | Quick overview of all supplied references |

## Supplied visual references

| File | Use | Do not do |
|---|---|---|
| `references/01-instagram-profile-brand-reference.png` | Confirm brand, handle, bio and visual identity | Do not place Instagram UI on the website |
| `references/02-brand-hero-message-reference.png` | Hero copy, overlay treatment and mood | Do not use as the hero background itself |
| `references/03-design-build-process-reference.png` | Process section copy and gold/black editorial layout | Do not embed the poster as a full website section |
| `references/04-kitchen-remodel-visual-reference.png` | Kitchen project direction; prototype image only if necessary | Replace with original high-res image for production |
| `references/05-chimney-before-after-reference.png` | Featured project: Chimney Restoration | Keep the before/after comparison intact |
| `references/06-kitchen-planning-content-reference.png` | Educational-content style reference | Do not copy unverified measurements/codes into website copy |
| `references/07-bathroom-plumbing-content-reference.png` | Bathroom-planning content direction | Do not reproduce technical claims without verification |
| `references/08-remodeling-offer-reference.png` | Optional promotion section content | Offer must be easy to turn off when expired |
| `references/09-one-page-layout-reference.png` | Page structure, rhythm, spacing and card composition | Do not copy Arcova name, logo, text, stats or imagery |

## Required website image slots

Original project photos should always be preferred. If they are unavailable, create or source license-safe concept imagery using `docs/IMAGE-GENERATION-PROMPTS.md`.

| Suggested filename | Section | Recommended source ratio | Desktop render |
|---|---|---:|---:|
| `hero-luxury-remodel.webp` | Hero background | 16:10, minimum 1920×1200 | Full viewport cover |
| `project-kitchen.webp` | Featured Projects — Kitchen | 4:5, minimum 1200×1500 | Large portrait card |
| `project-bathroom.webp` | Featured Projects — Bathroom | 4:5, minimum 1200×1500 | Portrait card |
| `project-whole-home.webp` | Featured Projects — Whole Home | 4:5, minimum 1200×1500 | Portrait card |
| `05-chimney-before-after-reference.png` | Featured Projects — Chimney | Existing 4:3 | Comparison card |
| `altore-difference.webp` | The Altore Difference | 3:4, minimum 1400×1800 | Split-section image |
| `offer-before-after.webp` | Limited-Time Offer | 16:9, minimum 1600×900 | Wide comparison image |
| `detail-kitchen.webp` | Design Details — Kitchen | 4:3, minimum 1200×900 | Editorial card |
| `detail-bathroom.webp` | Design Details — Bathroom | 4:3, minimum 1200×900 | Editorial card |
| `detail-materials.webp` | Design Details — Materials | 4:3, minimum 1200×900 | Editorial card |
| `contact-background.webp` | Final CTA/contact | 21:9, minimum 2100×900 | Dark wide background |

## Section-by-section placement

1. **Header:** `logo-header-160.webp`; use `object-fit: contain`, never crop.
2. **Hero:** `hero-luxury-remodel.webp`; focus point approximately 65% center so architecture remains visible behind left-aligned copy.
3. **Featured Projects:** kitchen is the largest card; bathroom and whole-home are smaller supporting cards; chimney uses the supplied clean before/after visual.
4. **Services:** no large photos required; use refined Lucide line icons.
5. **Promotion:** `offer-before-after.webp`; use a dark overlay so the gold offer copy remains readable.
6. **Altore Difference:** `altore-difference.webp`; image on left and editorial text on right at desktop; stack on mobile.
7. **Process:** no photo required; use numbered timeline and thin gold connector.
8. **Design Details:** use three close-up/editorial images; avoid technical diagrams containing AI-generated labels.
9. **FAQ:** no photo required.
10. **Contact:** `contact-background.webp` at low opacity with dark overlay; keep the form readable.
11. **Footer:** `logo-footer-320.webp`.
12. **SEO/social:** `og-share-card-1200x630.png`.

## Image handling rules

- Convert public photos to WebP, usually quality 82–88.
- Provide fixed width/height or `aspect-ratio` to prevent layout shift.
- Hero loads eagerly with `fetchpriority="high"`; below-fold images use lazy loading.
- Use meaningful alt text; do not stuff keywords.
- Never label stock/concept imagery as an actual completed Altore Builders project.
- Keep all image imports/paths in one central data/config file for easy replacement.

