# IMPERIUM

An independent investigative publication built with Next.js App Router, TypeScript, Tailwind CSS, Motion and MDX.

IMPERIUM investigates the gap between what institutions promise and what people actually experience. This repository contains the complete working website: editorial homepage, open investigation files, published methodology guides, a searchable archive, a private tip intake workflow, a restricted editor inbox, and supporting policy pages.

The site is deliberately evidence-led. It does **not** contain invented placement figures, student testimonials, documents, sources, founders, partnerships, credentials, or fake counters. Open investigations show status, questions, methodology, and clearly labelled gaps rather than conclusions.

---

## Table of contents

1. [Quick start](#quick-start)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Routes](#routes)
5. [Environment variables](#environment-variables)
6. [Editor access and tip workflow](#editor-access-and-tip-workflow)
7. [Content model](#content-model)
8. [Design system](#design-system)
9. [Animations and accessibility](#animations-and-accessibility)
10. [SEO and metadata](#seo-and-metadata)
11. [Security controls](#security-controls)
12. [Deployment notes](#deployment-notes)
13. [Development workflows](#development-workflows)
14. [Verification](#verification)
15. [Editorial rules](#editorial-rules)
16. [Known limitations](#known-limitations)
17. [Component sources and licences](#component-sources-and-licences)

---

## Quick start

Requirements:

- Node.js 22 or newer
- npm 11 or newer

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

If port `3000` is already occupied, use another port:

```bash
npx next dev -p 3100
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

The repository is not configured as a Git repository. No commits or pushes are made by the setup process.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js `16.4.6`, App Router |
| Language | TypeScript |
| Styling | Tailwind CSS `4.3.3` with Turbopack CSS loader |
| Animation | Motion `14.14.0` |
| Icons | Lucide `1.82.0` |
| Content | MDX via `@next/mdx` `16.4.6` |
| Validation | Zod `4.6.7` |
| Utilities | `clsx`, `tailwind-merge`, `server-only` |
| Runtime | Node.js route handlers for filesystem-backed private submissions |
| Rendering | Cache Components and Partial Prerendering enabled |

Key configuration lives in `next.config.ts`:

- `cacheComponents: true`
- `partialPrefetching: true`
- MDX page extensions enabled
- `poweredByHeader: false`
- global security headers
- Turbopack Tailwind CSS loader

No whole third-party template was copied. Components were adapted to the IMPERIUM design system.

---

## Project structure

```text
src/
├── app/
│   ├── about/                     About page
│   ├── admin/                     Restricted editor inbox page
│   ├── api/
│   │   ├── admin/
│   │   │   ├── files/[id]/[name]/ Private attachment download
│   │   │   ├── login/             Editor token login
│   │   │   ├── logout/            Editor session logout
│   │   │   ├── submissions/       List submissions
│   │   │   └── submissions/[id]/  Update submission status
│   │   └── tips/                  Public tip submission endpoint
│   ├── contact/                   Contact routing page
│   ├── corrections/               Corrections policy and log
│   ├── investigations/
│   │   ├── [slug]/                Investigation detail pages
│   │   └── page.tsx               Investigation index
│   ├── privacy/                   Privacy policy
│   ├── reports/                   Searchable reports archive
│   ├── standards/                 Editorial standards
│   ├── submit/                    Tip form
│   ├── error.tsx                  Client error boundary
│   ├── globals.css                Design system and global styles
│   ├── icon.svg                   Site icon
│   ├── layout.tsx                 Root layout, fonts, metadata, header/footer
│   ├── not-found.tsx              404 page
│   ├── opengraph-image.tsx        Generated social image
│   ├── page.tsx                   Homepage
│   ├── robots.ts                  robots.txt
│   ├── sitemap.ts                 sitemap.xml
│   └── template.tsx               Page transition wrapper
├── components/
│   ├── admin-inbox.tsx            Editor login, review, status controls
│   ├── archive-browser.tsx        Search, filters and sorting
│   ├── data-placeholder.tsx       Honest empty data panel
│   ├── evidence-key.tsx           Evidence label vocabulary
│   ├── investigation-row.tsx      Editorial list entry
│   ├── reveal.tsx                 Scroll reveal wrapper
│   ├── site-footer.tsx            Global footer
│   ├── site-header.tsx            Sticky responsive navigation
│   ├── status-badge.tsx           Investigation status indicator
│   ├── ticker.tsx                 Editorial word ticker
│   └── tip-form.tsx               Client-side tip form
├── content/
│   ├── investigations.ts          Investigation data and types
│   ├── site.ts                    Site constants, categories, navigation
│   └── mdx/                       Editorial MDX documents
├── lib/
│   ├── admin-auth.ts              Token verification and signed sessions
│   ├── rate-limit.ts              In-memory rate limiter
│   ├── tips-store.ts              Private filesystem submission store
│   ├── utils.ts                   Class and date helpers
│   └── validation.ts              Zod schema and file validation
├── mdx-components.tsx             MDX component mappings
```

Private submissions are written to `.private/tips/` at the project root. That directory is ignored by `.gitignore` and is never part of `public/`.

---

## Routes

### Public pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial homepage: hero, current investigation, latest files, approach, submit callout |
| `/investigations` | Index of open and scoping investigations |
| `/investigations/[slug]` | Investigation or report detail page |
| `/reports` | Searchable archive with category, status and sort filters |
| `/about` | Mission, independence statement, principles and methodology |
| `/standards` | Editorial standards and evidence label key |
| `/corrections` | Corrections policy and current log |
| `/privacy` | Honest description of tip data handling |
| `/contact` | Routing for tips, corrections, responses and privacy requests |
| `/submit` | Public tip form; excluded from search indexing |

### Restricted pages

| Route | Purpose |
| --- | --- |
| `/admin` | Editor inbox; disabled unless admin environment variables are configured |

### API routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/tips` | `POST` | Validate and store a public tip |
| `/api/admin/login` | `POST` | Verify editor token and issue an HttpOnly session cookie |
| `/api/admin/logout` | `POST` | Clear editor session cookie |
| `/api/admin/submissions` | `GET` | List private submissions for authenticated editors |
| `/api/admin/submissions/[id]` | `PATCH` | Change a submission status |
| `/api/admin/files/[id]/[name]` | `GET` | Download a private attachment for authenticated editors |

`robots.txt` disallows `/admin`, `/api/` and `/submit`. Submission details are not exposed in public pages, sitemaps, client bundles or unauthenticated APIs.

---

## Environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Then edit `.env.local`.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public canonical URL used in metadata, sitemap and robots. Set before `npm run build`. |
| `ADMIN_TOKEN` | For `/admin` | Shared editor token. Must be a long random value. |
| `ADMIN_SESSION_SECRET` | For `/admin` | Secret used to HMAC-sign editor session cookies. Must differ from `ADMIN_TOKEN`. |

Example:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_TOKEN=replace-with-a-long-random-token
ADMIN_SESSION_SECRET=replace-with-a-different-long-random-secret
```

Generate values locally:

```bash
node -e "const {randomBytes}=require('node:crypto'); console.log('ADMIN_TOKEN='+randomBytes(32).toString('base64url')); console.log('ADMIN_SESSION_SECRET='+randomBytes(32).toString('base64url'));"
```

If either admin variable is missing, `/admin` remains visible as a page but editor login and all editor APIs reject access. In production, replace the shared token with individual editor identities before exposing the system to multiple editors.

`.env.local` is ignored by Git. `.env.example` is committed as documentation.

---

## Editor access and tip workflow

### How a tip moves through the system

1. A contributor fills in the form at `/submit`.
2. The client posts `FormData` to `/api/tips`.
3. The API applies rate limiting, honeypot and timing checks.
4. Zod validates textual fields.
5. Attachments are checked for count, size, extension, MIME type and file signature.
6. `saveTip()` in `src/lib/tips-store.ts` creates `.private/tips/<uuid>/`.
7. The submission record and attachments are written with restrictive permissions.
8. The contributor receives a reference UUID.
9. An editor signs in at `/admin` and reviews the private record.
10. Editors can mark a submission `NEW`, `IN REVIEW` or `ARCHIVED` and download attachments through authenticated routes.
11. Nothing is published automatically. An editor must verify material before it appears in any investigation.

### Form fields

- Subject
- Institution name, or `not applicable`
- Category
- Description
- Preferred contact method, optional
- Supporting documents, optional
- Hidden honeypot field, not shown to users
- Client timing token, checked server-side

### Attachment rules

- Up to 3 files
- 5 MB maximum per file
- 10 MB total maximum
- Allowed: PDF, PNG, JPG, JPEG, WEBP, TXT, CSV, DOCX
- MIME type and magic bytes are both checked where applicable
- Files are stored outside `public/`
- Downloads require an authenticated editor session

### Session behaviour

- Login rate limit: 8 attempts per 10 minutes per client key
- Session lifetime: 8 hours
- Cookie: HttpOnly, SameSite=Lax, Secure in production
- Signature: HMAC-SHA256 with `ADMIN_SESSION_SECRET`
- Logout clears the cookie immediately

The site does **not** claim absolute anonymity or end-to-end encryption. The privacy page states the actual limitations.

---

## Content model

Investigation data lives in `src/content/investigations.ts`.

Each entry contains:

- `id` — editorial file number, e.g. `001` or `R01`
- `slug` — URL segment
- `title`
- `category`
- `status`
- `summary`
- `intro`
- `whyItMatters`
- `keyQuestions`
- `scope`
- `dataRequests`
- `publishedAt`, optional
- `updatedLabel`
- `readingTime`
- `kind` — `investigation` or `report`

Statuses:

- `RESEARCH IN PROGRESS`
- `SCOPING`
- `PUBLISHED`
- `AWAITING VERIFICATION`

Evidence labels:

- `VERIFIED` — checked against a describable source
- `ESTIMATE` — calculated with the method shown
- `FIRSTHAND ACCOUNT` — one person’s experience
- `UNVERIFIED SUBMISSION` — received but not independently checked
- `QUESTION AWAITING ANSWERS` — no reliable figure yet

Site-wide labels, categories and navigation live in `src/content/site.ts`.

MDX documents live in `src/content/mdx/`:

- `placement-methodology.mdx` — methodology for the open 2023 placement investigation
- `placement-field-guide.mdx` — published guide to reading placement reports

`src/mdx-components.tsx` maps MDX elements to site components and typography.

---

## Design system

Global styles are defined in `src/app/globals.css` using Tailwind v4 theme tokens.

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#0B0B0B` | Main background |
| `surface` | `#111111` | Secondary background |
| `panel` | `#171717` | Card and panel background |
| `paper` | `#F1F0EB` | Primary text |
| `muted` | `#929292` | Secondary text |
| `line` | `#292929` | Borders and dividers |
| `alert` | `#D92D2D` | Accent, status and primary action |
| `alert-soft` | `#3A1414` | Soft red context backgrounds |

Typography:

- Headings: Space Grotesk
- Body: Inter
- Metadata, labels and timestamps: JetBrains Mono

Fonts are self-hosted at build time through `next/font/google`.

Reusable classes:

- `.site-shell` — consistent page container and responsive gutters
- `.eyebrow` — uppercase mono label
- `.mono-label` — smaller metadata label
- `.display` — oversized editorial heading
- `.panel` — bordered surface
- `.btn`, `.btn-primary`, `.btn-ghost` — shared button treatment
- `.link-underline` — animated underline for navigation links
- `.grid-lines` — thin archival grid treatment
- `.field`, `.field-label` — form controls
- `.prose-editorial` — MDX/article typography

Visual treatment:

- Fine grain texture via a low-opacity inline SVG background
- Thin grid lines in editorial sections
- Large numeric markers and strong typographic hierarchy
- No stock photography, neon gradients, glassmorphism or glowing effects

---

## Animations and accessibility

Motion is used sparingly:

- `src/app/template.tsx` — short page entrance transition
- `src/components/reveal.tsx` — scroll-triggered reveal
- `src/components/ticker.tsx` — slow editorial word ticker
- Header navigation links — underline hover state
- Investigation rows — restrained hover state

Accessibility features:

- Skip link to `#main-content`
- Semantic `header`, `nav`, `main`, `section`, `article`, `aside` and `footer` landmarks
- Visible focus outline using the accent colour
- `aria-expanded` and `aria-controls` on mobile navigation
- Accessible names that include visible text
- `aria-invalid` and `aria-describedby` on form errors
- `prefers-reduced-motion` support that disables animation and smooth scrolling
- Muted text colour chosen to meet contrast requirements

Lighthouse verification on the homepage after final fixes:

- Accessibility: `1.00`
- Best Practices: `1.00`
- SEO: `1.00`

---

## SEO and metadata

Root metadata is defined in `src/app/layout.tsx`:

- Title template: `%s | IMPERIUM`
- Description
- Open Graph metadata
- Twitter card metadata
- Canonical URL
- Robots allow/follow
- Viewport theme colour

Each public page defines its own title, description and canonical path. Investigation detail pages also generate Open Graph article metadata.

Additional SEO assets:

- `src/app/sitemap.ts` — all public pages and investigation routes
- `src/app/robots.ts` — crawl rules and sitemap reference
- `src/app/opengraph-image.tsx` — generated 1200×630 social image
- `src/app/icon.svg` — site icon
- JSON-LD `Article` metadata on pages with `publishedAt`

Set `NEXT_PUBLIC_SITE_URL` to the real domain before building, because metadata and sitemap output are generated from it.

---

## Security controls

Implemented controls:

- Zod server-side validation for all tip fields
- Honeypot field to discard casual bot submissions
- Minimum and maximum form completion timing
- Per-client rate limits on tip and login endpoints
- MIME type plus magic-byte checks for attachments
- Private filesystem storage outside `public/`
- Restrictive file modes for submission records and attachments
- UUID-based submission directories
- Path traversal guards in the private store
- HMAC-signed HttpOnly editor session cookie
- Timing-safe token comparison
- Authentication checks on every editor API route
- `Cache-Control: no-store` on private editor responses
- Global security headers:
  - `X-Content-Type-Options`
  - `Referrer-Policy`
  - `X-Frame-Options`
  - `Permissions-Policy`
  - `Content-Security-Policy`

The site intentionally avoids promising anonymity or encryption it does not provide.

---

## Deployment notes

The current storage implementation is appropriate for a **single self-hosted Node.js process with a persistent filesystem**.

Before deploying to a serverless or multi-instance platform:

1. Replace `src/lib/tips-store.ts` with a private database and private object store.
2. Keep attachments out of any public bucket or CDN path.
3. Replace the in-memory rate limiter in `src/lib/rate-limit.ts` with a shared store such as Redis.
4. Use individual editor accounts and stronger authentication than a shared token.
5. Add an immutable audit log for editor actions.
6. Add malware scanning for uploaded files if the tip line is publicly promoted.
7. Tighten the CSP by removing `'unsafe-inline'` where the runtime allows it.
8. Configure TLS so Secure cookies work correctly.
9. Set `NEXT_PUBLIC_SITE_URL` to the production canonical URL before building.
10. Ensure `.env.local` and `.private/` are never included in the deployment artifact.

The private directory is:

```text
.private/tips/<submission-uuid>/submission.json
.private/tips/<submission-uuid>/<stored-attachment>
```

It is created automatically when the first submission is saved.

---

## Development workflows

### Add an investigation

1. Add an object to `INVESTIGATIONS` in `src/content/investigations.ts`.
2. Use a unique `slug`.
3. Choose an honest `status`.
4. Fill questions, scope and requested evidence.
5. Do not add findings unless they have a describable source and reproducible definition.
6. If needed, add an MDX file under `src/content/mdx/`.
7. Import that MDX into `src/app/investigations/[slug]/page.tsx`.

### Add a category

1. Add it to `CATEGORIES` in `src/content/site.ts`.
2. The tip form, archive filter and category label helper pick it up automatically.

### Change design tokens

1. Edit `@theme` in `src/app/globals.css`.
2. Keep the restrained palette intact.
3. Check contrast after any text or background change.

### Change submission rules

- Text validation: `src/lib/validation.ts`
- File validation: `src/lib/validation.ts`
- Storage: `src/lib/tips-store.ts`
- Rate limits: `src/lib/rate-limit.ts`, `src/app/api/tips/route.ts`, `src/app/api/admin/login/route.ts`
- Editor auth: `src/lib/admin-auth.ts`

### Test the tip workflow locally

1. Set both admin environment variables.
2. Start the site.
3. Submit a tip at `/submit`.
4. Sign in at `/admin`.
5. Confirm the submission appears.
6. Change its status.
7. Download an attachment if one was uploaded.
8. Delete test data from `.private/tips/` before handoff.

---

## Verification

Run:

```bash
npm run lint
npm run build
```

Expected:

- ESLint reports no errors.
- Next.js builds all static and dynamic routes successfully.
- Public pages are prerendered or partially prerendered where appropriate.
- Editor and tip APIs are dynamic server routes.

Browser checks already performed:

- Homepage rendering and navigation
- Mobile navigation toggle
- Investigation index and detail pages
- MDX rendering
- Archive search and filters
- Tip submission
- Attachment upload
- Admin login
- Inbox display
- Status updates
- Private attachment access control
- No horizontal overflow on tested pages
- Lighthouse accessibility, best practices and SEO scores

---

## Editorial rules

These rules are non-negotiable.

Never add:

- Fake placement percentages
- Invented median or highest packages
- Fabricated student testimonials
- Invented documents or sources
- Allegations presented as proven facts
- Fake counters such as `10,000+ investigations`
- Invented founding dates, founders, team sizes, credentials or partnerships
- Generic AI marketing language
- Empty paragraphs written only to fill space

Every finding must include:

- A source type
- A date
- A reproducible definition or calculation
- The correct evidence label
- An opportunity for institutional response where appropriate

An omission in a source is a question, not evidence of wrongdoing. A missing figure should stay labelled as unanswered until verified.

---

## Known limitations

These are deliberate and documented rather than hidden:

- No Supabase or external database is configured because no credentials were provided.
- Submissions use local filesystem storage, not private cloud storage.
- The rate limiter is in-memory and per-process; it is not shared across instances.
- Editor access uses one shared token, not individual editor accounts.
- There is no email notification, audit trail or 2FA.
- Uploaded files are checked by type and signature, not fully scanned for malware.
- The CSP still uses `'unsafe-inline'` for Next.js compatibility.
- The footer year is fixed to `2026` to keep static prerendering deterministic with Cache Components.
- The site does not claim absolute anonymity, end-to-end encryption or guaranteed non-access by a platform operator.

Do not describe this implementation as more private or more secure than it is.

---

## Component sources and licences

No whole template was copied. Layouts and behaviours were adapted to the IMPERIUM design system from common open-source patterns.

| Dependency / reference | Licence |
| --- | --- |
| Next.js | MIT |
| React | MIT |
| Tailwind CSS | MIT |
| Motion | MIT |
| Lucide icons | ISC |
| MDX / `@next/mdx` | MIT |
| Zod | MIT |
| clsx | MIT |
| tailwind-merge | MIT |
| shadcn/ui patterns | MIT |
| 21st.dev, Aceternity UI, Magic UI references | Inspiration only; no copied component bundles |

Check the licence of any additional component before adding it. Prefer MIT-licensed components and adapt them to the design system rather than copying templates wholesale.
#   W e b s i t e  
 