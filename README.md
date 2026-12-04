# Eric P. Rosberg – Loan Originator Website

Next.js 16 (App Router) + Tailwind CSS v4 site for Eric P. Rosberg, Loan Originator, NMLS 1691120.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What | Where |
| --- | --- |
| All client details (name, phones, email, NMLS, address, social links, About copy, disclaimer) | `app/data/site-config.ts` |
| Brand colors, fonts and animation keyframes | `app/globals.css` (`brand` #470000, `brand-2` #500F01) |
| Home page (imports each section) | `app/page.tsx` |
| Page sections, one per file | `app/components/*.tsx` |
| Reusable pieces (buttons, cards, headings, reveal animations, social links, logo, portrait, disclaimer) | `app/components/shared/` |
| Loan program content | `app/data/loanPrograms.ts` |
| Calculator configuration | `app/data/tools-data.ts` |
| Site-wide SEO / Open Graph metadata | `app/layout.tsx` |

## Adding Eric's headshot

1. Save the photo as `public/img/eric-rosberg.jpg` (portrait orientation works best).
2. In `app/data/site-config.ts`, set `headshot: "/img/eric-rosberg.jpg"`.

Until then, the site shows a branded "ER" monogram wherever the portrait appears.

## Animations

Animations are CSS-only (no Framer Motion dependency): scroll reveals use a small
`IntersectionObserver` component (`shared/Reveal.tsx`), headings use
`shared/TextReveal.tsx`, and keyframes are defined in `globals.css`. Everything
is disabled automatically for visitors who set "reduce motion".
