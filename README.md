# Clearpath Lending

A premium, enterprise-grade personal loan lead generation website for U.S. consumers, built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (with `@tailwindcss/vite` plugin)
- **Tailwind CSS v4** (CSS-first `@theme` token system, no `tailwind.config.js`)
- **React Router v7** for client-side routing with route-level code splitting (`React.lazy`)
- **Framer Motion** for animation
- **Lucide React** for icons
- **React Hook Form** for form state and validation

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b` (type checking) followed by `vite build`. The output is written to `dist/`.

### Linting

```bash
npm run lint
```

Uses `oxlint`.

## Project Structure

```
src/
  components/
    layout/       Header, Footer, page Layout, mobile sticky CTA
    ui/            Reusable primitives: Button, Card, Accordion, Badge, etc.
    home/          Home page section components
    forms/         ContactForm, ApplyForm (multi-step), and step components
    shared/        Seo, PageHero, LegalLayout, TrustBadges, PageLoader
  data/            Static content: FAQ items, testimonials, loan uses
  lib/             Constants (nav links, states, loan ranges), form style helpers
  pages/           One component per route
  types/           Shared TypeScript interfaces
```

## Design System

Colors, typography, spacing, and shadows are defined as CSS custom properties in `src/index.css` via Tailwind v4's `@theme` block:

- **Primary (navy):** `#0A2540`
- **Secondary (blue):** `#2563EB`
- **Accent (green):** `#16A34A`
- **Background:** `#F8FAFC` / **Cards:** `#FFFFFF` / **Text:** `#111827` / **Borders:** `#E5E7EB`
- **Typography:** Space Grotesk (display), Inter (body), IBM Plex Mono (numeric/tabular data)
- **Signature motif:** the "ledger rule" — a dashed, tick-marked divider used at trust moments (hero, section breaks, form steps) to reinforce a bank-statement / audit-trail feel without gradients or glassmorphism.

No linear gradients are used anywhere in the UI, per the design brief. All colors are solid.

## Compliance Notes

This site is content for a **lead generation / matching service**, not a direct lender:

- No copy states or implies guaranteed approval, guaranteed offers, or instant funding.
- Every reference to loan amounts, rates, or payments is explicitly marked illustrative.
- The footer includes a permanent compliance disclaimer describing the matching-service model.
- Privacy Policy, Terms of Service, Disclaimer, and Cookie Policy pages are linked from every page footer.
- The application form's final step includes three separate, individually required consent checkboxes (accuracy certification, Terms/Privacy agreement, and contact consent), matching standard lead-gen compliance patterns.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/personal-loans` | Personal Loans |
| `/how-it-works` | How It Works |
| `/about` | About Us |
| `/faq` | FAQ (with category filtering) |
| `/contact` | Contact |
| `/apply` | 6-step pre-qualification application |
| `/privacy-policy` | Privacy Policy |
| `/terms-of-service` | Terms of Service |
| `/disclaimer` | Disclaimer |
| `/cookie-policy` | Cookie Policy |
| `*` | 404 Not Found |

## Notes for Deployment

- Google Fonts are loaded via `<link>` tags in `index.html` with system-font fallbacks defined in the `@theme` block, so the site degrades gracefully if the font CDN is unreachable.
- This project is a client-rendered SPA. For production, configure your host (Vercel, Netlify, etc.) to serve `index.html` for all unmatched routes (SPA fallback) so client-side routing and the 404 page work correctly on direct URL loads.
- All form submissions in this build are simulated (no backend wired up) — `ApplyForm.tsx` and `ContactForm.tsx` contain a `setTimeout` placeholder where a real API call would go.
