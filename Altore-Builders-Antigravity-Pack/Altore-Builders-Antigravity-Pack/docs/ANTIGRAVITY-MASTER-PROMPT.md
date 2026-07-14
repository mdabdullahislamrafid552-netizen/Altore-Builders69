# COPY FROM HERE — ANTIGRAVITY MASTER PROMPT

Act as a senior UI/UX designer, brand strategist, conversion copywriter and frontend developer. Build a polished, production-quality, fully responsive one-page website for Altore Builders, a luxury residential remodeling and design company in Houston, Texas.

Before coding, inspect every supplied file and read:

- `README-FIRST.md`
- `docs/ASSET-MAP.md`
- `site-content.json`
- `social/brand-style-board.png`
- `social/visual-reference-contact-sheet.png`
- all files inside `references/`

The final tall reference, `references/09-one-page-layout-reference.png`, is inspiration for layout rhythm, section order, editorial typography, spacing, project-card composition and premium architectural tone. It belongs to another brand. Do not copy its Arcova name, logo, text, statistics, photos or identity. Create an original Altore Builders design.

## Non-negotiable asset rules

Use the exact supplied Altore logo. Never redraw, regenerate, recolor, distort or replace it.

- Desktop header source: `logo/webp/logo-header-160.webp`; display 60–64px square.
- Mobile header source: `logo/png/logo-mobile-112.png`; display 46–50px square.
- Footer source: `logo/webp/logo-footer-320.webp`; display 140–170px square.
- Open Graph image: `social/og-share-card-1200x630.png`.
- Browser icons: use the supplied favicon, Apple and Android files from `logo/png/`.

Files inside `references/` are visual research. Never show Instagram/browser UI on the public website. Use `references/05-chimney-before-after-reference.png` as the Chimney Restoration project image. `references/04-kitchen-remodel-visual-reference.png` may be used only as a temporary prototype image if no better kitchen photo exists. Treat the other reference images as private brand/layout guidance, not website backgrounds.

Use original project photography when available. For missing photography, create or source license-safe concept imagery matching `docs/IMAGE-GENERATION-PROMPTS.md`. Never claim concept/stock images are completed Altore Builders projects. Put every public image path in one central data/config file so it can be replaced without editing components.

## Verified business information

- Business: Altore Builders
- Service line: Luxury Remodeling & Design
- Primary tagline: Design. Build. Elevate.
- Secondary message: Built with Purpose. Crafted for Life.
- Location: Houston, TX
- Phone: (346) 621-2590
- Phone link: `tel:+13466212590`
- Address: 10540 Cypress Creek Pkwy, Houston, TX 77070
- Website: `https://altorebuilders.com`
- Instagram: `@altorebuilders`
- Instagram URL: `https://www.instagram.com/altorebuilders/`
- Primary CTA: Book Your Free Consultation

Do not invent an email address, awards, years of experience, project totals, customer ratings, certifications, testimonials, client names or service guarantees.

## Product goal and audience

Build a premium lead-generation website for Houston-area homeowners considering kitchen, bathroom or whole-home remodeling. It should communicate thoughtful design, detailed planning and quality craftsmanship, then guide the visitor toward a free consultation.

The experience should feel luxurious, architectural, trustworthy, mature and detail-oriented—high-end without feeling cold. It must look like a custom luxury design-build website, not a generic contractor template or rounded SaaS landing page.

## Technology

Use:

- Vite
- React
- TypeScript
- Tailwind CSS
- Lucide React for restrained line icons

Build one page only. Do not create empty routes or links to nonexistent pages. Use semantic HTML, reusable components, data-driven arrays and a clean central content/image configuration. Avoid unnecessary libraries and ensure the project starts and builds without console or TypeScript errors.

## Brand system

Use these design tokens:

- Luxury Black: `#090A0B`
- Rich Charcoal: `#121416`
- Elevated Surface: `#191B1D`
- Signature Gold: `#C79232`
- Light Gold: `#E0B35B`
- Warm Cream: `#F3EEE5`
- Soft White: `#FAF8F3`
- Muted Text: `#AAA59C`
- Gold border: `rgba(199,146,50,0.28)`

Headings: Cormorant Garamond or DM Serif Display.
Body and UI: Manrope or Inter.

Use gold only for important accents, thin rules, icon strokes, section numbers, CTAs and hover states. Alternate deep charcoal and warm cream sections. Use generous whitespace, editorial line breaks, a precise grid, restrained borders and mostly square or subtly rounded corners.

Avoid bright gradients, blue/purple accents, excessive glassmorphism, cartoon icons, pill-heavy layouts, noisy textures, huge border radii and aggressive animation.

## Navigation

Create a transparent sticky header over the hero with:

- Logo
- Home
- Projects
- Services
- Process
- About
- FAQ
- Contact
- Outlined gold CTA: Free Consultation

All links smoothly scroll to matching section IDs. Header becomes a solid dark surface with a subtle gold-tinted border after scrolling. Update the active nav item based on the visible section. Add a keyboard-accessible mobile menu that closes after a selection. Clicking the logo returns to the top.

## 1. Hero

Use `hero-luxury-remodel.webp` as the final hero image slot. It must cover approximately 92–100vh. Position the focal architecture toward the right, with a dark controlled overlay on the left for text.

Eyebrow:
`LUXURY REMODELING & DESIGN · HOUSTON, TX`

Headline:
`Your Vision.`
`Beautifully Built.`

Supporting copy:
`Thoughtful design, detailed planning, and exceptional craftsmanship for kitchens, bathrooms, and whole-home transformations.`

Primary CTA: `Start Your Project` → scroll to Contact.
Secondary CTA: `Explore Our Work` → scroll to Projects.

Signature: `DESIGN · BUILD · ELEVATE`

Add a small location badge and understated scroll indicator. Use a slow image entrance and elegant text reveal, while respecting reduced-motion preferences.

## 2. Overlapping value bar

Overlap a dark value bar between Hero and Projects. Use four verified value points, not fake statistics:

- Free Custom 3D Design
- Full-Service Remodeling
- Quality Craftsmanship
- Houston-Based Team

Use refined gold Lucide icons, thin separators and concise supporting text. Stack cleanly on mobile.

## 3. Featured transformations

Use a warm cream background.

Eyebrow: `FEATURED WORK`

Heading: `Spaces Designed Around the Way You Live.`

Copy: `Explore thoughtful transformations where design, planning, and craftsmanship come together.`

Create a premium asymmetric grid with four cards:

1. Kitchen Transformations — `project-kitchen.webp` as a large portrait card.
2. Bathroom Retreats — `project-bathroom.webp`.
3. Whole-Home Remodeling — `project-whole-home.webp`.
4. Chimney Restoration — use `references/05-chimney-before-after-reference.png` and preserve its before/after comparison.

Each card needs a readable category/title overlay, restrained dark gradient, gold arrow and subtle image zoom. Do not add fake project names or addresses. CTA below grid: `Discuss a Similar Project` → Contact.

## 4. Services

Use a deep charcoal background.

Eyebrow: `OUR SERVICES`

Heading: `End-to-End Remodeling Solutions.`

Intro: `From the first idea to the final walkthrough, Altore Builders brings design, planning, and construction together through one clear process.`

Create six elegant service cards:

1. Kitchen Remodeling — Thoughtfully planned kitchens combining beauty, storage, performance and everyday comfort.
2. Bathroom Remodeling — Functional, refined bathrooms designed around comfort, durability and long-term value.
3. Whole-Home Remodeling — Cohesive transformations that improve flow, appearance and functionality.
4. Tub Conversions — Practical bathroom conversions planned for accessibility, comfort and a clean modern finish.
5. Chimney Restoration — Detailed restoration focused on protection, performance and lasting craftsmanship.
6. Custom 3D Design & Planning — Visualize layouts, finishes and important choices before construction begins.

Use thin gold line icons and controlled hover states. Do not use large photos in this section.

## 5. Optional promotional offer

Build this as a component controlled by one configuration value: `SHOW_PROMO = true`. It must be removable without changing layout code.

Use `offer-before-after.webp` as the wide image slot with a dark overlay.

Eyebrow: `LIMITED-TIME REMODELING OFFER`

Offer:
`25% OFF Labor & Materials`

Secondary benefit:
`FREE Custom 3D Design`

Applies to displayed categories:
`Kitchens · Bathrooms · Whole-Home Remodels`

CTA: `Claim Your Free Consultation` → Contact.

Disclaimer: `Limited-time offer. Terms, eligibility, and project requirements may apply. Confirm current availability with Altore Builders.`

Keep the section premium; it must not resemble a cheap coupon banner.

## 6. The Altore Difference / About

Use a split editorial layout with `altore-difference.webp` on one side and copy on the other.

Eyebrow: `THE ALTORE DIFFERENCE`

Heading:
`Built with Purpose.`
`Crafted for Life.`

Body:
`A beautiful remodel begins long before construction. Altore Builders combines thoughtful design, detailed planning, and skilled craftsmanship to create spaces shaped around your home, your needs, and your way of living.`

Points:

- Thoughtful, personalized design
- Detailed planning before construction
- Quality-focused craftsmanship
- Clear project communication
- One team and one coordinated process

Feature statement: `One team. One clear process. A space designed around your life, then built with precision.`

CTA: `Start a Conversation` → Contact.

## 7. Process

Use a warm cream background and a four-step timeline. It should be horizontal on desktop and vertical on mobile.

Eyebrow: `OUR PROCESS`

Heading: `From Vision to a Space Built for You.`

01 — Discover
`We listen, measure, and understand your space, vision, priorities, and goals.`

02 — Design
`We develop layouts, selections, and custom 3D concepts around the way you live.`

03 — Plan
`You receive a clear scope, project details, budget direction, and timeline.`

04 — Build
`The project is executed with care, quality craftsmanship, and consistent communication.`

Use thin connectors, circular gold numbers and restrained scroll animation.

## 8. Design Details

Create an editorial three-card section inspired by the educational Instagram references, but do not copy their poster layouts or unverified technical measurements.

Eyebrow: `DESIGN DETAILS MATTER`

Heading: `Great Remodeling Is Planned, Not Guessed.`

Cards:

- Kitchen Planning — `detail-kitchen.webp`
- Bathroom Systems — `detail-bathroom.webp`
- Material & Finish Selection — `detail-materials.webp`

Copy:

- `Proper layout, measurements, ventilation, and material choices improve everyday performance.`
- `Thoughtful drainage, plumbing, waterproofing, and ventilation help protect the finished space.`
- `Coordinated finishes create a timeless result while supporting durability and maintenance.`

CTA: `Bring Us Your Remodeling Questions` → Contact.

## 9. FAQ

Build a keyboard-accessible accordion; only one item opens at a time.

1. What types of remodeling projects do you handle?
   Altore Builders focuses on kitchens, bathrooms, tub conversions, whole-home remodeling, custom design planning, and selected restoration work.

2. Do you help with design before construction?
   Yes. Altore Builders uses thoughtful planning and custom 3D design to help homeowners visualize important decisions before construction begins.

3. Which areas do you serve?
   Altore Builders is based in Houston, Texas. Contact the team to confirm service availability for your specific address in the Greater Houston area.

4. How do I get started?
   Start by requesting a free consultation. Share your goals, location, and project type so the team can discuss the appropriate next steps.

5. Can I discuss budget and timeline during the consultation?
   Yes. Include your preferred budget range and desired timeline in the inquiry so the initial conversation can be more productive.

## 10. Contact

Use `contact-background.webp` as a low-opacity background under a strong dark overlay. Keep form readability excellent.

Eyebrow: `START YOUR PROJECT`

Heading: `Ready to Elevate Your Home?`

Copy: `Tell us what you are planning, and let’s begin with a free remodeling consultation.`

Show clickable contact information:

- `(346) 621-2590`
- `10540 Cypress Creek Pkwy, Houston, TX 77070`
- `@altorebuilders`

Create a polished inquiry form:

- Full Name
- Phone Number
- Email Address
- Project Location
- Project Type dropdown
- Estimated Budget dropdown
- Desired Start Time dropdown
- Project Details
- Consent checkbox
- Submit button: `Request My Free Consultation`

Project types: Kitchen Remodeling, Bathroom Remodeling, Whole-Home Remodeling, Tub Conversion, Chimney Restoration, Custom 3D Design, Other.

Add clear labels, validation, errors, disabled/loading state and success state. Do not fake a network request. Keep the form endpoint in one clearly named configuration variable for later integration; never expose secrets. Add a secondary click-to-call CTA.

## 11. Footer

Use the supplied footer logo. Include:

- `Design. Build. Elevate.`
- Short description: `Altore Builders creates thoughtfully planned residential spaces through detailed design, quality craftsmanship, and a remodeling experience built around the homeowner.`
- One-page navigation links
- Phone
- Address
- Instagram
- Website domain
- Back-to-top button
- `© 2026 Altore Builders. All rights reserved.`

Do not create fake Privacy Policy or Terms pages. If legal links are visually required, mark them as pending content and do not navigate to empty pages.

## Motion and interaction

Use smooth anchor scrolling, subtle section reveals, slow hero movement, controlled image zoom, gold arrow motion, button fill transitions, header transition, process animation, FAQ animation and a polished mobile-menu transition. Respect `prefers-reduced-motion`. Avoid heavy parallax and anything that makes the site feel like a template demo.

## Responsive and accessibility requirements

Verify at 1440px, 1024px, 768px, 390px and 360px.

- No horizontal overflow.
- Touch targets at least 44px.
- Strong focus states.
- Semantic landmarks and heading hierarchy.
- Accessible form labels and errors.
- Keyboard-accessible navigation, menu and accordion.
- Sufficient text contrast.
- Images keep intended focal points.
- Project cards and timeline stack naturally on mobile.
- Sticky UI never covers content.

## Performance and SEO

- Page title: `Altore Builders | Luxury Remodeling & Design in Houston, TX`
- Meta description: `Altore Builders provides thoughtful kitchen, bathroom, and whole-home remodeling and design services in Houston, Texas. Book your free consultation.`
- Use `social/og-share-card-1200x630.png` for Open Graph and Twitter sharing.
- Add LocalBusiness structured data using only verified information.
- Add canonical URL placeholder.
- Eager-load the hero with fixed dimensions and high fetch priority.
- Lazy-load below-fold images.
- Use WebP where available.
- Reserve image dimensions to prevent layout shift.
- Add concise descriptive alt text.

## Final acceptance checklist

Before finishing, confirm:

1. The page builds without TypeScript, console or missing-asset errors.
2. The entire experience is one page.
3. Every header link and CTA works.
4. The exact Altore logo is used at the specified sizes.
5. No Arcova branding remains.
6. No Instagram/browser UI appears publicly.
7. No fake metrics, reviews, awards or claims were added.
8. Phone, address, Instagram and business name match `site-content.json`.
9. Concept imagery is not described as a verified completed project.
10. Desktop and mobile views both feel custom, luxurious and complete.

