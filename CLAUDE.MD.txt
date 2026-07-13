# CLAUDE.md

Instructions for working in this repo. Read this fully before writing code.

## Project

Personal résumé/portfolio site for **Avinash K**, a Senior AI QA Automation Engineer / SDET (~10 yrs). Goal: get found by recruiters and hiring managers, showcase professional experience + GitHub, and let people download the résumé. This is **experience-led** — the work timeline is the centerpiece; GitHub projects are supporting proof, not the main act.

Primary audiences: (1) recruiters / HR — skimming in 30–60s, and (2) engineers — checking depth. Design for both.

## Stack

- **Astro** (static output) + **TypeScript** + **Tailwind CSS**
- Content in local data files (see Content model) — no CMS
- **Supabase** for the public views/clicks counter (the one dynamic piece)
- Deploy: **Vercel** — Astro static output plus the Vercel adapter for the single counter API route
- **Vercel Analytics** for a private traffic / Web-Vitals dashboard (cookie-free, zero-config) — separate from, and in addition to, the public on-page counter
- Résumé PDF served as a static asset

Astro is chosen for zero-JS-by-default SEO/performance and simple, predictable structure. Do not introduce React/Next unless a feature genuinely needs client interactivity — keep islands minimal.

## Commands

<!-- TODO: confirm once scaffolded; these are the Astro defaults -->
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build` (outputs to `dist/`)
- Preview build: `npm run preview`
- Before saying a task is done: run `npm run build` and confirm it passes.

## Structure

```
src/
  data/            # SOURCE OF TRUTH — edit content here, never hardcode in components
    profile.ts     # name, title, tagline, location, links
    experience.ts  # roles (see seed below)
    skills.ts      # categorized skills
    projects.ts    # curated public repo slugs to feature + any NDA-safe case studies
    resume.ts      # single résumé source -> feeds /resume page AND the PDF
  pages/
    index.astro    # homepage: hero + about + experience + projects + contact
    resume.astro   # crawlable résumé page (indexed) + Download PDF button
    api/
      counter.ts   # Astro endpoint (deployed as a Vercel serverless function): increment + return {views, clicks}
  components/
  lib/
    github.ts      # build-time fetch of curated public repos' metadata
public/
  resume.pdf       # downloadable résumé
```

## Content model (single source of truth)

All content lives in `src/data/*`. Components import from there. The résumé page and the PDF must derive from the same `resume.ts` so they never drift.

**Seed data (from résumé — verify before shipping):**

- Name: Avinash K
- Title: AI QA Automation Engineer / SDET
- Tagline: ~10 years building AI-native test automation across web, mobile, API, and LLM-powered platforms. Specialized in GenAI-powered QA.
- Location: Austin, TX
- Links: LinkedIn `https://www.linkedin.com/in/avinash-k-991685140/`, GitHub `https://github.com/avinashkandukuriK`, email `kavinash2582@gmail.com`
- Experience (reverse chronological):
  1. **General Motors** — SDET / Test Automation Engineer — Austin, TX — Dec 2022–Present. AI-native QA; end-to-end automation validating Google Gemini LLMs + Java APIs; +20% test speed via GenAI-driven generation.
  2. **Meijer** — SDET / Test Automation Engineer — Grand Rapids, MI — Feb 2021–Nov 2022. Retail/e-commerce; E2E POS testing; led team of 4; CI/CD on AWS EC2 (−25% regression cycle).
  3. **BBVA US Bank** — SDET / Automation Developer — Birmingham, AL — Dec 2018–Feb 2021. Credit monitoring/decision; built Spring MVC4 test-management app; parallel AWS execution (−40% cycle).
  4. **Regions Bank** — Test Automation Engineer — Birmingham, AL — Oct 2017–Dec 2018. Mortgage web/mobile; accessibility testing (JAWS, WAVE, WCAG 2.1 AA); led team of 6; TOSCA.
  5. **LexisNexis** — Automation Engineer — Raleigh, NC — Dec 2016–Oct 2017. Legal research platform; C#/.NET; SpecFlow/Cucumber/NUnit.
- Education: MS Information Technology, Murray State University (Dec 2016); BS Mechanical Engineering, Kakatiya University, India (Apr 2015).
- Skill categories: Testing Tools · Languages · AI & GenAI Tools · Frameworks · CI/CD & Version Control · Databases · Performance Testing · Test Management · Methodologies. (Full lists in résumé.)

## Features

### 1. Experience timeline (centerpiece)
Reverse-chronological roles with company, title, location, dates, a one-line summary, and tech tags. This is the primary section — give it weight.

### 2. Projects showcase (curated public repos, build-time)
Avinash HAS a strong public GitHub (`avinashkandukuriK`, 22 public repos, existing profile README). Feature a **curated set of his public automation-framework repos**, fetched at **build time** → static HTML (SEO-friendly), refreshed via a scheduled rebuild (weekly GitHub Action or Vercel cron). The public GitHub REST API needs no auth for a build; add a read-only token ONLY if you hit rate limits — never a token that can read private repos.

Curate to the 4–5 strongest framework repos (depth over breadth). From his pins:
- `api-test-framework-cucumber-spring` — parallel Cucumber + Spring Boot API framework; DB validation, CSV, ExtentReports (strongest — real description)
- `MobileAppiumFramework` — Appium mobile automation (Java)
- `CypressFrameworks` — Cypress (JS)
- `ParallelTesting_Csharp` — parallel execution (C#)
- `RobotCucumberFramework` — Robot + Cucumber
- SKIP `Java_task` — DSA/interview practice, not a portfolio piece.
Store chosen repo slugs in `src/data/projects.ts`; fetch metadata (name, description, language, stars, URL) at build in `lib/github.ts`.

**Private employer work** (GM, Meijer, banks — proprietary/NDA) is NOT shown as repos. Represent it via the Experience timeline, plus optional NDA-safe case studies (architecture + impact only, no proprietary detail, no code links).

Reuse his existing profile README as source copy for the hero/about/skills — it already positions him as "Senior SDET | Java Automation Engineer | AI Testing & Automation Framework Specialist."

### 3. Résumé: page + download
An indexed `/resume` HTML page (so experience is crawlable) plus a **Download PDF** button → `public/resume.pdf`. Both derive from `resume.ts`.

### 4. Public views + clicks counters
Two shared integers shown on the page: total **views** and total **clicks (any click)**.
- Store in Supabase; increment via a locked-down `security definer` RPC. The public key must ONLY be able to increment — enforce with RLS. It must not read/write anything else.
- API: `src/pages/api/counter.ts` (Astro endpoint, deployed as a Vercel serverless function) increments and returns `{views, clicks}`.
- Client rules (important — public numbers must stay believable):
  - Count a **view once per session** (sessionStorage flag), not per refresh.
  - **Batch/throttle clicks** client-side; flush with `navigator.sendBeacon` on page-leave.
  - **Rate-limit** the endpoint.
- This public counter is separate from Vercel Analytics: the counter is the number shown *to visitors*; Vercel Analytics is *your* private dashboard for pageviews, clicks, and Web Vitals.

### 5. Contact reveal
"Show contact" button reveals contact details on click — kept out of the initial static HTML so scrapers don't harvest them. Reveal shows:
- **Email** as a clickable `mailto:` link (`kavinash2582@gmail.com`) so a click opens the visitor's mail client to message Avinash. Include a copy button too.
- **Phone** (629-777-6208) — revealed here only, never in the initial HTML.
Assemble/obfuscate both in JS. Must be keyboard-accessible. LinkedIn + GitHub shown as icons (these can stay visible; they're already public).

## SEO (non-negotiable — it's the point of the site)
- Every page pre-rendered static HTML.
- Per-page `<title>`, meta description, Open Graph + Twitter card tags, and an `og.png`.
- **JSON-LD `Person`** schema with `sameAs` = [LinkedIn, GitHub]. This tells Google these profiles are Avinash.
- `sitemap.xml`, `robots.txt`, semantic headings (one `h1`/page), alt text on all images.
- Cookie-free analytics only (Vercel Analytics qualifies) — no consent banner.

## Conventions
- Content changes = edit `src/data/*`, never inline in components.
- Tailwind utility classes; keep any custom CSS minimal.
- Semantic HTML; WCAG 2.1 AA (contrast, keyboard nav, ARIA where needed). Avinash has accessibility-testing background — the site should model it.
- Keep client JS to small islands. A fully static page should ship ~0 KB JS.
- Mobile-first; recruiters check on phones. Target <2s load, strong Core Web Vitals.

## Do NOT
- **Never expose private/employer repos or code, and never use a token that can read them.** Keep project case studies NDA-safe (architecture + impact, not proprietary detail).
- No skill-percentage bars / charts (meaningless, reads as junior).
- No bravado copy ("10x", "guru", "master of X").
- No cookie-based analytics / consent banners.
- Don't commit tokens or the Supabase service key.
- Don't clone an existing portfolio's design pixel-for-pixel.
- Don't expose the raw email or phone in static HTML.

## Workflow
- Conventional-style commits (e.g. `feat:`, `fix:`, `content:`).
- Run `npm run build` before completing any task.
- Env vars (`.env`, never committed): `GITHUB_TOKEN` (read-only), `SUPABASE_URL`, `SUPABASE_ANON_KEY`.

## Decisions (from Avinash)
- **Domain**: ship on `*.vercel.app` for now; add a custom domain later.
- **Phone**: behind the contact reveal only; email is a clickable `mailto:`. Neither in initial HTML.
- **Headshot**: optional — leave a hero photo slot that can be filled later.
- **Projects**: feature curated public repos at build time (Feature 2); private employer work represented via Experience + optional NDA-safe case studies.

## Still to confirm
- **GitHub handle** `avinashkandukuriK`: confirmed (22 public repos, existing profile README).
- **Which repos to feature**: default to the 4–5 framework repos above (excluding `Java_task`). Confirm the final set, or point to specific repos among the other 22.
- **Case studies (optional)**: pick any private-work projects worth a write-up (e.g. GM Gemini-LLM validation harness, Meijer POS automation) and confirm what's NDA-safe to describe.