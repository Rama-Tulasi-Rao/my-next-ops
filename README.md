# My Next Ops — Corporate Marketing Website

A premium, conversion-focused marketing site for **My Next Ops**, a Business Operations & Offshore
Workforce Solutions company serving businesses in the **UK, UAE, Australia and the US**.

Built with **Angular 16 (module-based), Bootstrap 5 and SCSS**. No Tailwind, no Angular Material, no jQuery.

---

## Quick start

```bash
npm install
npm start          # ng serve → http://localhost:4200
npm run build      # production build → dist/my-next-ops
```

Requires Node 18.10+ (tested on Node 22).

---

## What's inside

- **6 pages + 404:** Home, About, Services, Industries, Why Choose Us, Contact, and a branded 404.
- **Design system:** navy + luxury-gold on warm off-white, glassmorphism, soft layered shadows, gradient
  grounds, dot-grid texture, rounded cards, tasteful scroll/hover/count-up animation (all respect
  `prefers-reduced-motion`).
- **Self-hosted fonts:** Poppins (display) + Inter (body) via `@fontsource` — no external font calls.
- **Reusable component library**, sticky blur-on-scroll navbar, footer, newsletter, floating WhatsApp /
  book-a-call / scroll-to-top buttons, page preloader.
- **SEO:** per-route title/description/canonical/Open Graph/Twitter tags (`SeoService`), Organization
  JSON-LD, semantic HTML, alt text, heading hierarchy.
- **Lead form:** validated reactive form that delivers enquiries by email **and** stores them in a Google
  Sheet (see below).

## Project structure

```
src/
├─ app/
│  ├─ core/        singletons: SeoService, ContactService, layout chrome (header, footer,
│  │               floating actions, preloader), app-config.ts
│  ├─ shared/      reusable UI components + directives (SharedModule)
│  ├─ pages/       lazy-loaded feature modules (home, about, services, industries,
│  │               why-choose-us, contact, not-found)
│  ├─ data/        typed content — all copy/metrics live here, never in templates
│  └─ models/      TypeScript interfaces
├─ styles/         7-1 SCSS: abstracts (tokens, mixins), base, vendor (bootstrap), components, utilities
└─ assets/         images/ (scenes + people), favicon.svg, apps-script/ (contact backend)
```

## Editing content

All copy, metrics, services, testimonials, FAQs, industries and team members live in `src/app/data/*.ts`.
Edit those files to change wording — no template changes required.

## Contact form (email + Google Sheet)

The form posts to a free **Google Apps Script Web App**. Follow
[`src/assets/apps-script/SETUP.md`](src/assets/apps-script/SETUP.md) (about 5 minutes), then paste the
deployed URL into `src/app/core/app-config.ts` → `contactEndpoint`. Until then, the form validates and
shows a success state locally without sending.

## Before launch — replace placeholders

- Contact details in `src/app/data/site.data.ts` (phones, emails, address, social, WhatsApp number).
- Real client logos in place of the `app-logo-marquee` placeholder names.
- Real, attributed testimonials + headshots in `src/app/data/testimonials.data.ts`.
- Confirm every published metric and compliance claim is accurate for the business.

## Images

Royalty-free photography (Unsplash licence) is bundled under `src/assets/images/`. Swap for the client's
own or licensed imagery when available.
