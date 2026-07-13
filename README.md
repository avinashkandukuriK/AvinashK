# Avinash K — Portfolio

Personal résumé / portfolio site. **Astro** (static) + **TypeScript** + **Tailwind**,
deployed on **Vercel**, with a small Supabase-backed public views/clicks counter.

Experience-led: the work timeline is the centerpiece; curated public GitHub
frameworks are supporting proof.

## Stack

- Astro static output + the Vercel adapter (one serverless route: the counter)
- Tailwind CSS, zero-JS-by-default; small islands for contact reveal + counter
- Supabase for the public counter (locked-down `security definer` RPC)
- Vercel Analytics (cookie-free) for a private traffic dashboard
- Résumé served as a static PDF at `/resume.pdf`, derived from the same data

## Commands

```bash
npm install
npm run dev      # local dev
npm run build    # -> dist/ (run before shipping)
npm run preview  # preview the production build
```

## Content — single source of truth

All content lives in `src/data/*`. Edit there, never inline in components.

- `profile.ts` — name, title, tagline, links (email/phone are contact-reveal only)
- `experience.ts` — roles (the centerpiece) + education
- `skills.ts` — categorized skills (no percentage bars)
- `projects.ts` — curated repo slugs + optional NDA-safe case studies
- `resume.ts` — pulls the above together; feeds `/resume` and the PDF

The `/resume` page and `public/resume.pdf` derive from the same data so they
don't drift. Regenerate the PDF with `scripts/build-resume-pdf.py` after content
changes (see that file).

## Projects (build-time GitHub fetch)

`src/lib/github.ts` fetches curated public repo metadata at build time → static
HTML (SEO-friendly). It falls back to `projects.ts` metadata if the API is
unreachable, so the build never fails on network. No auth needed; add a
**read-only** `GITHUB_TOKEN` only if you hit the rate limit — never a token that
can read private repos. A weekly GitHub Action (`.github/workflows/rebuild.yml`)
pings a Vercel deploy hook to refresh.

Private employer work (GM, Meijer, banks) is **not** shown as repos — it lives in
the Experience timeline and optional NDA-safe case studies.

## Counter setup (Supabase)

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor. It creates a single-row
   `counters` table with RLS on and two `security definer` RPCs; the anon key can
   only increment/read via those functions.
3. Set env vars locally (`.env`) and in Vercel:
   `SUPABASE_URL`, `SUPABASE_ANON_KEY`.

Until configured, the endpoint responds gracefully and the footer shows `—`.

## Environment variables

See `.env.example`. Never commit `.env`. `SITE_URL` sets canonical/OG/sitemap
URLs — update it to your deployed domain.

## Deploy (Vercel)

Import the repo in Vercel. Framework preset: **Astro**. Add the env vars above.
Ships on `*.vercel.app`; add a custom domain later.

## Accessibility & SEO

Static HTML per page, per-page title/description, Open Graph + Twitter tags,
`og.png`, JSON-LD `Person` schema with `sameAs`, sitemap, robots.txt, semantic
headings, keyboard-accessible contact reveal, visible focus rings, WCAG 2.1 AA
color contrast.
