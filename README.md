# Dino's Fresh Kitchen

Wholesale-ready marketing site for Dino's Mediterranean Fresh, built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Before going live

1. **Wire up the forms.** `src/components/wholesale/WholesaleForm.tsx` and
   `src/components/ContactForm.tsx` (and the footer newsletter form) currently
   simulate a submission. Replace the `TODO` block in each `onSubmit` with a
   real endpoint — e.g. a [Formspree](https://formspree.io) form ID, or your
   own `/api` route.
2. **Update `site.url`** in `src/data/site.ts` if the production domain
   changes — it feeds metadata, Open Graph tags, and the sitemap.
3. **Analytics.** No analytics snippet is wired in yet; add your provider's
   script to `src/app/layout.tsx`.

## Content

All copy, ingredients, and imagery were sourced from the previous
dinosfreshkitchen.com. Product and brand data live in `src/data/products.ts`,
`src/data/retailers.ts`, and `src/data/site.ts` — update those files rather
than hunting through components when a product or fact changes.

One product (**Moroccan Black Bean Dip**) has verified name/category only —
the legacy site's own product page for it duplicated another product's
content, so no ingredient list could be confirmed. Fill in
`products.find(p => p.slug === "moroccan-black-bean-dip")` once you have a
verified spec sheet.

## Structure

- `src/app/*` — routes (App Router)
- `src/components/*` — shared UI; `src/components/home/*` are homepage-only sections
- `src/data/*` — all site content/copy as typed data
- `public/images/*` — brand, product, and retailer imagery
