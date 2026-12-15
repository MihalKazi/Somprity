# Somprity (সম্প্রীতি) — Build Plan

Living plan. Any session (human or AI) starts here. Tick boxes as work lands. Update "Status" at bottom before stopping.

Source proposal: `Sompriti — Team Nirbhoy.pdf` / `.pptx` (Team Nirbhoy). Name changed after deck: **Somprity**, domain **somprity.org**. Ignore "sompriti.com" in deck mock.

---

## 1. What the site is

Interfaith harmony platform for Bangladesh. Counters online religious hate speech and disinformation.

Audience: youth across faiths, college/university students, religious and community leaders.

Sections (from deck slides 2–3):

| Section | Route (bn / en) | Content |
|---|---|---|
| Incident Watch (home) | `/` , `/en` | Bangladesh district map, incident markers, side panel: status, location, date, summary, sources. Filters: location (division/district), date range, status |
| Incident detail | `/incidents/[slug]` | Full report, sources, verification status, related fact-checks |
| Faith & Facts | `/faith-facts` | Fact-checks: claim → verdict → context → perspectives across faiths. Tag `disinfo` = Disinfo Tracking (no separate section) |
| Fact-check detail | `/faith-facts/[slug]` | |
| Resources | `/resources` | Blogs, articles, guides ("Pause. Check. Verify.") |
| Post detail | `/resources/[slug]` | |
| Youth Campaigns | `/campaigns` | 90-sec reel competition, quiz, reels gallery (embeds) |
| Quiz | `/campaigns/quiz` | Interactive quiz, client-side scoring |
| Get Involved | `/get-involved` | Volunteer form, submit tip, submit reel link, contact |
| About | `/about` | Mission, Team Nirbhoy (4 members, slide 10) |
| Admin | `/admin/*` | Custom admin (no CMS platform). Not localized, Bangla+English UI labels |

## 2. Decisions (locked)

- **Language:** Bangla default at `/`. English under `/en`. Every content field has `_bn` and `_en`; `_en` optional, fallback to bn with notice.
- **Editors are non-devs** → custom admin with rich text editor.
- **No CMS platform** (no Keystatic/Sanity/etc). Custom admin.
- **DB: Supabase** (Postgres + Auth + Storage). Keep portable: plain SQL migrations in repo, standard Postgres, no Supabase-only features beyond Auth + Storage. Exit path = `pg_dump` + swap storage adapter.
- **Incidents:** placeholder data now, real data later. Placeholders clearly marked "নমুনা / Sample".
- **Map privacy:** district-level only. Never exact coordinates of victims/places of worship. Marker = district centroid.
- **No public incident submission straight to map.** Public sends tips → `submissions` table → OSINT team verifies → editor creates incident.
- **Reel competition:** no video upload/hosting. Entrants post on FB/IG/TikTok/YouTube, submit link via form. Gallery = embeds.
- **Excluded from site:** "Digital Respect Cohesion Fellowship 2026" logo/branding (`image4.png`) and any mention of it. Site stands as Somprity only.
- **Design quality: high.** Use `impeccable` skill for design direction before building pages. Style from deck.

## 3. Stack

Check latest stable versions at scaffold time (`npm view <pkg> version`). Do not pin from memory.

| Part | Pick | Notes |
|---|---|---|
| Framework | Next.js (App Router, TypeScript) | Server components for public pages; `revalidatePath`/`revalidateTag` on admin save |
| Styling | Tailwind CSS v4 | Design tokens as CSS vars in `@theme` |
| i18n | `[lang]` segment + JSON dictionaries (Next docs pattern) | Middleware/proxy: `/` → rewrite to `bn`, `/en/*` → `en`. No extra i18n lib unless needed |
| DB client | `@supabase/supabase-js` + `@supabase/ssr` | Cookie-based session for admin |
| Auth | Supabase Auth, email + password, invite-only | No public signup. Roles in `profiles.role` |
| Storage | Supabase Storage bucket `media` | Public read, editor write. Next `<Image>` for resize |
| Rich text | Tiptap | Store as JSON + rendered HTML (sanitized) |
| Forms/validation | Zod + server actions | Same schema client + server |
| Map | Inline SVG of 64 districts from GeoJSON (pre-projected at build) | Light, styleable to match watercolor look. Source: geoBoundaries BGD ADM2 or similar open data — verify license, credit in footer |
| Spam protection | Honeypot + server-side rate limit (per IP, in Postgres) | No 3rd-party captcha v1 |
| Fonts | Self-hosted via `next/font` | Bangla + Latin pair picked in design phase (candidates: Hind Siliguri, Noto Serif Bengali, Tiro Bangla, Anek Bangla) |
| Deploy | Any Node host: `next build && next start`, or Docker. Vercel OK but not required | `output: 'standalone'` for Docker |
| Tests | Vitest (logic), Playwright (smoke + RLS checks) | Keep small |

## 4. Design direction

**CURRENT (2026-12-15, user): "One baseline"**: a multi-script type specimen. Arabic (Amiri), Sanskrit/Devanagari (Tiro Devanagari Sanskrit), Pali in Brahmi (Noto Sans Brahmi), English (Tiro, italic) and Bangla (Tiro Bangla display, Anek Bangla UI) sit on one shared gold baseline. Scripts appear as single WORDS only (peace, truth, knowledge, harmony, together: `src/data/script-words.ts`), never verses as decoration. Deck watercolor art kept in clean frames. Palette: ground #f6f1e7, navy #14213d, teal #0f6e64, vermilion #c8553d, gold #c9a227 (guides only). Signature: hero word morphs through the five scripts (`script-morph.tsx`); every section heading shares its baseline with its theme word in five scripts (`baseline-head.tsx`). Contract: `.impeccable/surfaces/src-app-lang-page-tsx.md`.

The khata notebook notes below are SUPERSEDED (kept for history).

### (superseded) Khata direction

**Concept: "Field notebook"** — paper archive of civic journalism. Calm, trustworthy, warm. Verified dossier pinned on a table: paper, ink, stamps, pins. Not loud news site, not NGO stock-photo.

- Slide images (image5, 10, 20 checked) are text-free: blank torn-paper left panel + illustration right → hero layout = text in paper panel, illus right. On mobile stack.
- Cards = lighter paper sheets, soft shadow, occasional 0.5–1° tilt (polaroid feel, image20).
- Torn edge = SVG mask component, reused as section divider.
- Orange = large headings, map pins, one accent per screen. Navy = body/lines. Teal = map, verified, buttons.
- Status as ink stamps: যাচাই চলছে (awaiting, amber), যাচাইকৃত (verified, teal), ভুয়া / বিভ্রান্তিকর (false/misleading, red).
- Faith & Facts: claim quote → verdict stamp → context → perspectives as tabs per faith.
- Resources: editorial reading width ~65ch, Bangla line-height ~1.7.
- Campaigns: filmstrip motif (image21), quiz as flip cards.
- Motion light: paper slide-in, pin drop, stamp. Respect `prefers-reduced-motion`.
- Admin: plain, same tokens, no texture.
- Budget: home first load < ~500 KB, AVIF/WebP, lazy images.
- image5 (slide 1, three men) = home hero, chosen by user 2026-12-15. Hero text kept short; map is section 2.

### Animation (user wants modern motion)

Library policy (user, 2026-12-15): use modern libs when they beat hand-written code; never two libs for same job.

- **Motion** (motion.dev): component motion — springs, layout anims, gestures, hover/tap.
- **GSAP** (free incl. ScrollTrigger, DrawSVG, MorphSVG, SplitText): scroll timelines, map draw-in, map story mode.
- **Lenis**: smooth scroll, synced to GSAP ticker. Off with reduced motion.
- Page transitions: native View Transitions (card → detail morph).
- Text reveal per word, never per letter (Bangla conjuncts break).
- Skip: three.js (no 3D), MapLibre (privacy).

Other libs: shadcn/ui (Radix) + lucide + sonner (admin UI), TanStack Table (admin lists), react-hook-form + Zod (forms), dnd-kit (drag sort), Tiptap (rich text), d3-geo + topojson (build-time only), sharp (image processing). Dates/numbers bn via `Intl`.
- Moments: torn-paper hero slide-in, card paper tilt on hover, verdict stamp thump, filmstrip scroll (Campaigns), quiz flip cards, nav underline glide.
- `prefers-reduced-motion` → instant states everywhere.

### Map = apex feature ("Living ink map", blueprint = slide 4 / image20)

- 64 real district paths, projected with d3-geo **at build** → static SVG, d3 not shipped to client.
- Painted look: SVG `feTurbulence` + `feDisplacementMap` watercolor edges, paper grain, teal ink fill, main rivers (Padma, Meghna, Jamuna) from open data.
- Pins: orange awaiting, navy verified, red false/misleading. At district centroid only.
- Sequence (GSAP DrawSVG): outline ink-draw on load (~1.2s) → rivers flow → pins spring-drop staggered.
- Hover/tap district: lift + shadow + bn/en name + count.
- Click division → viewBox spring zoom → districts.
- Click pin → curved ink connector draws to polaroid incident card (slide 4 look) → "View full report" morphs to detail via View Transition.
- Time scrubber + play: pins appear/fade by month ("data becomes interactive story").
- Toggle pins ↔ heat (district shade by count).
- Later: scroll story mode (map flies between incidents).
- A11y: keyboard nav districts/pins, list-view fallback "তালিকা দেখুন".
- Budget: map JS < ~60 KB gz, SVG < ~150 KB. Test on mid-range Android.
- Rejected: MapLibre/Google tiles (street zoom breaks privacy, tile host dep), 3D WebGL (heavy).
- Phase 2 builds map first, before other pages.

- Process: impeccable skill → tokens → build real homepage with sample data → team review → roll out. No Figma; design in code.

- Background: cream/aged paper texture (crop from left side of slide images, e.g. image21, or CSS/SVG noise).
- Headings: warm orange (~`#E8743B`). Body/subheads: deep navy (~`#1E3A6E`). Accent: teal/green (~`#2F6F6A`, `#3E8E7E` mock button).
- Status colors: awaiting = amber, verified = teal/green, false/misleading = muted red.
- Title serif feel (mock uses serif "Incident Watch"). Bangla needs real Bengali font, not fallback.
- Watercolor + ink illustrations of Bangladeshi life, mosque/temple/church together.
- Torn paper edge dividing text panel and illustration (deck signature).
- Mock (slide 3): top nav (Incident Watch · Faith & Facts · Resources · Youth Campaigns · Get Involved button), 3-column home: map | incident panel | 3 cards stacked (Faith & Fact-Checking, Articles & Guides, Youth Campaigns).
- Mobile first: map full width, incident panel becomes bottom sheet, cards stack.
- Hex values eyeballed — finalize in design phase, check WCAG AA contrast (orange on cream likely fails for small text → orange only for large headings).

### Asset map (`design/source/pptx-media/`)

| File | Slide | Probable use |
|---|---|---|
| image5, image9 | 1 | Hero: team illustration / paper. Team portrait illus = maybe not for public hero |
| image4 | 1,6,7,8 | EXCLUDED — "Digital Respect Cohesion Fellowship 2026" logo. Never use on site |
| image13 | 2 | "Our Solution" — youth at table with laptop map → Get Involved / About hero |
| image15 | 3 | Website mock (reference only, not an asset) |
| image20 | 4 | Illustrated BD map + photos → Incident Watch hero / reference for map style |
| image21 | 5 | Megaphone/film strip → Campaigns hero |
| image10, image12 | 6 | Faith & Fact-Checking illus |
| image11, image8 | 7 | "Different faiths, shared lives" → About / home band |
| image7 | 8 | Community + books → Resources hero |
| image6 | 9 | Photos + phone on tripod → Campaigns / reel competition |
| image16 | 10 | Desk with laptop/magnifier → footer band / About |
| image14, 17, 18, 19 | 10 | Team portraits (circle crops) → About |

Images are 1672×941 slide-size PNGs, 2–4 MB. Some include baked-in paper/torn edge. Convert to AVIF/WebP, crop per use. Check each for baked text before use.

## 5. Data model (Supabase / Postgres)

All tables: `id uuid pk default gen_random_uuid()`, `created_at`, `updated_at`, `created_by uuid → profiles`. Content tables also: `status text check in ('draft','published')`, `published_at`, `slug text unique`.

```
profiles        id (= auth.users.id), full_name, role ('admin'|'editor'), created_at

divisions       id smallint, name_bn, name_en                       -- 8, seeded
districts       id smallint, division_id, name_bn, name_en,
                geo_code, centroid_x, centroid_y                     -- 64, seeded, SVG coords

incidents       slug, title_bn, title_en, summary_bn, summary_en,
                body_bn (jsonb), body_en (jsonb),
                district_id, occurred_on date, date_precision ('day'|'month'),
                verification ('awaiting'|'verified'|'false'|'misleading'),
                is_sample bool default false, cover_image,
                status, published_at

incident_sources incident_id, title, url, publisher, accessed_on, sort

fact_checks     slug, claim_bn, claim_en, verdict ('true'|'false'|'misleading'|'unverified'|'context'),
                context_bn/en (jsonb), perspectives jsonb [{faith, text_bn, text_en}],
                tags text[], cover_image, status, published_at

fact_check_sources  same shape as incident_sources

incident_fact_checks  incident_id, fact_check_id    -- link related

posts           slug, type ('blog'|'article'|'guide'), title_bn/en, excerpt_bn/en,
                body_bn/en (jsonb), body_html_bn/en, cover_image, author_name,
                tags text[], status, published_at

campaigns       slug, title_bn/en, body_bn/en, starts_on, ends_on, rules_bn/en,
                hashtag, status

campaign_entries  campaign_id, entrant_name, platform, url, approved bool, created_at
                  -- shown in gallery only if approved

quiz_questions  campaign_id null, question_bn/en, options jsonb [{text_bn,text_en}],
                correct_index, explanation_bn/en, sort, status

submissions     kind ('tip'|'volunteer'|'reel'|'contact'), name, email, phone,
                district_id null, message, url null, ip_hash, handled bool, created_at

rate_limits     key text, window_start, count   -- for public forms
```

### RLS (required on every table)

- `anon`: SELECT only `status = 'published'` rows on content tables (+ sources of published parents, divisions, districts, approved campaign_entries, published quiz_questions). INSERT only on `submissions` (and `campaign_entries` via server action) — no SELECT.
- `editor`: full CRUD on content tables, SELECT/UPDATE on `submissions`.
- `admin`: everything + `profiles` management.
- Role check via `security definer` function `is_editor()` / `is_admin()` reading `profiles.role`.
- `service_role` key server-only, used only for invites. Never in client bundle.
- Test: Playwright/Vitest script with anon key asserts drafts and submissions not readable.

### Storage

Bucket `media`: public read; insert/update/delete for editors (policy uses `is_editor()`). Max file size 5 MB, images only.

## 6. Admin (`/admin`)

- Login (email + password). Forgot password via Supabase email.
- Dashboard: counts, recent drafts, new submissions badge.
- Incidents: list (filter status/verification/district), create/edit form: district picker, date, verification, bn/en tabs, Tiptap body, sources repeater, sample flag, publish toggle, preview link.
- Fact-checks: same pattern + perspectives repeater + tags.
- Posts: type, Tiptap, cover upload, tags.
- Campaigns: details + entries moderation (approve/reject).
- Quiz: question list, drag sort, options editor.
- Submissions inbox: filter kind, mark handled, "create incident from tip".
- Media library: upload, list, copy URL.
- Users (admin only): invite by email, set role, remove.
- UI: bn/en labels toggle, mobile usable, autosave draft to localStorage, confirm before delete.
- On save: `revalidatePath` affected public routes.

Skip v1: comments, revision history, audit log, analytics, scheduled publishing, multi-step review workflow. Add when needed.

## 7. Phases

### Phase 0 — Setup
- [ ] `git init`, `.gitignore` (node_modules, .env*, .next, design/source if too big)
- [x] Scaffold Next.js (TS, App Router, Tailwind v4, ESLint) in repo root
- [ ] `.env.example` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SITE_URL`
- [ ] User creates Supabase project, fills `.env.local` (never committed)
- [ ] GitHub repo (user)

### Phase 1 — Design system
- [x] Run `impeccable` skill: direction, tokens (color, type scale, spacing, radius), Bangla+Latin font pair
- [x] Process assets: crop/convert pptx images → `public/illustrations/*.webp` (+ avif)
- [x] Paper texture + torn-edge component (SVG mask or image)
- [ ] Base components: Header/nav (bn/en switch), Footer, Button, Card, StatusBadge, Tag, SectionHeader, Prose (rich text render)
- [ ] Contrast check AA

### Phase 2 — Public site with placeholder data (no DB yet)
- [x] i18n routing + dictionaries `bn.json`, `en.json`
- [ ] Data access layer `lib/data/*` with same function signatures DB will use; v1 reads local fixtures
- [x] Get district + division + river GeoJSON (verify license), build script → projected SVG paths + centroids
- [x] Living ink map: draw-in, pins, hover, division zoom, polaroid card + ink thread, time scrubber + play, status filter, list fallback, reduced motion
- [ ] Map: heat toggle (pins ↔ district shading) — not built yet
- [x] Map tour mode (auto-fly through every incident: zoom, pulse, card, sources, progress) + source list on card (kind icon, title, link when URL exists)
- [x] Faith & Facts: 4-step scroll story (claim → check → context → every faith) + debunk ledger (tally marks per verdict, filterable sample list, `debunks` in samples.ts)
- [x] Debunk entries expand to finding + scripture slips per faith (`src/data/scripture.ts`, 4 themes × 4 faiths)
- [ ] Native readers confirm the five-script WORDS in `src/data/script-words.ts` (esp. Brahmi conjuncts)
- [ ] **Scholar review** of every scripture paraphrase + reference (one reviewer per faith) before launch
- [ ] Map perf test on mid Android
- [x] Home / Incident Watch (mock layout) with ~8 sample incidents
- [ ] Incident detail
- [ ] Faith & Facts list + detail
- [ ] Resources list + detail
- [ ] Campaigns + Quiz (client island)
- [ ] Get Involved (forms UI), About (team)
- [ ] SEO: metadata, OG images, sitemap, robots, `hreflang` bn/en
- [ ] Review with team ← checkpoint

### Phase 3 — Database
- [ ] `supabase/migrations/*.sql`: tables, enums/checks, indexes, `updated_at` trigger
- [ ] RLS policies + `is_editor()`/`is_admin()`
- [ ] Seed: divisions, districts (with SVG centroids), sample incidents (`is_sample = true`)
- [ ] Storage bucket + policies
- [ ] Swap `lib/data/*` from fixtures to Supabase
- [ ] RLS test script

### Phase 4 — Admin
- [ ] Supabase SSR auth, middleware guard on `/admin`
- [ ] Layout + dashboard
- [ ] Incidents CRUD (+ sources)
- [ ] Fact-checks CRUD
- [ ] Posts CRUD + Tiptap + image upload
- [ ] Campaigns + entries moderation
- [ ] Quiz editor
- [ ] Submissions inbox
- [ ] Media library
- [ ] Users / invites
- [ ] Revalidation on save

### Phase 5 — Public forms
- [ ] Server actions for tip/volunteer/reel/contact → `submissions`
- [ ] Honeypot + rate limit
- [ ] Success/error states bn/en

### Phase 6 — Launch
- [ ] Lighthouse mobile ≥ 90 (perf, a11y, SEO)
- [ ] Bangla typography check on real devices (Android Chrome)
- [ ] Error pages 404/500 bn/en
- [ ] Deploy (host TBD) + `somprity.org` DNS + HTTPS
- [ ] Supabase backups on; document `pg_dump` restore
- [ ] Editor guide (short, Bangla) for team
- [ ] Replace sample incidents with real data (remove `is_sample`)

## 8. Timeline (deck slide 7)

Nov 2026: data collection + website. Dec 2026: reels + blogs. Jan 2027: completion. Today (2026-12-15) site is behind → ship Phases 0–2 first so team can show it, then DB + admin.

## 9. Team (slide 10)

- Jobair Ahmad — OSINT, digital verification (verifies incidents/tips)
- Kazi Rohanuzzaman Mehal — full-stack developer, civic tech
- Fahim Hossen — journalist, storytelling (posts, incidents)
- Alif Nusratun Naher — documentation, social media research

## 10. Open questions

- Deploy host? (VPS / Vercel / Cloudflare)
- District GeoJSON source + license
- Do team portraits go public on About page? (consent)
- Final logo? (deck has none — wordmark "Somprity / সম্প্রীতি" for now)
- Contact email for site

---

## Status

**2026-12-15 (session 1):**
- Plan written. Design direction chosen by user: **Khata field notebook** (contract in `.impeccable/surfaces/src-app-lang-page-tsx.md`, product record in `PRODUCT.md`).
- Built: Next.js 16.5 + React 19.3 + Tailwind 4.3 scaffold, Bangla-first routing (`src/proxy.ts` rewrites `/` → `[lang]=bn`, English at `/en`), dictionaries `src/i18n/dict.ts`, sample data `src/data/samples.ts` (all labeled নমুনা).
- Map: `scripts/build-map.mjs` → `src/data/bd-map.json` (paths, server-rendered) + `bd-meta.json` (client). Component `src/components/map/ink-map.tsx` (GSAP DrawSVG draw-in, Motion pins/card/thread, timeline, filters, list view, division zoom).
- Art: `scripts/build-art.mjs` crops deck images → `public/art`, `public/team`.
- Homepage sections: hero+map, Faith & Facts worked example, Harmony, Resources contents page, 90-sec campaign (filmstrip, GSAP scrub), Team, Join + footer.
- Checks: `npx next build` clean, design detector 0 findings, no hydration errors, no horizontal overflow at 390px. Screenshot tool: `node scripts/shot.mjs` (needs `next start -p 3210`).
- **Not done:** impeccable finish review + DESIGN.md (design-system doc) not written yet; nav links point to home anchors until section pages exist; Join forms are placeholders ("শিগগিরই"); map heat toggle; `.env.example`; git commit of this work.
- **Next:** finish review + DESIGN.md → remaining Phase 2 pages (incident detail, Faith & Facts, Resources, Campaigns, About) → Phase 3 Supabase.

**2026-12-15 (session 1, end):** Design switched to "One baseline" (five scripts, see §4). Hero = one screen on all sizes, whole deck painting, feathered. Site-wide paper background (`public/art/paper.webp`). Map draw-in waits for viewport, slowed. Faith & Facts scripture cards = hand-drawn SVG line art per faith (`src/components/faith-art.tsx`) with draw-in. Next: user review of faith art + remaining sections in new style, then Phase 0 git commit, Phase 3 Supabase.

### Pending after image-generation quota reset (`HTTP 429` on 2026-12-16)

All 9 already generated & wired:
- `public/art/faith-{islam,hindu,buddhist,christian}-v3.webp` (`src/components/faith-art.tsx`)
- `public/art/fact-step-{claim,check,context,faiths}.webp` (`src/components/home/fact-story.tsx`)
- `public/art/fact-mock-photo.webp` (`src/components/home/fact-story.tsx`)

Still to generate (match `#f6eddd` cream cotton paper, navy ink linework, teal/vermilion/ochre/navy watercolor washes, `mix-blend-multiply`):
- [ ] **Ledger books vignette** (`1:1`) → replace `public/art/v-books.webp` in `src/components/home/debunk-ledger.tsx`
- [ ] **Harmony courtyard festival table** (`4:3`) → replace `public/art/faiths-map.webp` in `src/components/home/harmony.tsx` (Eid semai, Puja naru, Christmas cake, Probarona lanterns)
- [ ] **Resources veranda reading corner** (`4:3`) → replace `public/art/community-books.webp` in `src/components/home/resources.tsx`
- [ ] **Footer riverside dawn panorama** (`16:9`) → replace `public/art/desk-band.webp` in `src/components/site-footer.tsx`
- [ ] **Filmstrip reel frames (4× `3:2`)** → replace in `src/components/home/filmstrip.tsx`:
  - `youth-table.webp` (diverse BD students filming a reel on tripod)
  - `reel-photos.webp` (hands framing festive evening street on phone)
  - `community-board.webp` (neighbours sharing festival sweets at doorway)
  - `polaroid-river.webp` (golden-hour wooden country boats on Padma/Meghna)
- [ ] **Campaign chapter vignette** (`3:2`) → replace reused `fact-step-faiths.webp` on row 2 of the home chapter index (`src/app/[lang]/page.tsx`)
- [ ] **Stitched side-gutter line-art panels** (optional, tall monochrome dashed BD cultural/harmony illustrations) → upgrade `src/components/margin-gutters.tsx`
- [ ] **Cleanup** unused superseded files in `public/art/`: `faith-{islam,hindu,buddhist,christian}.webp`, `faith-*-v2.webp`, `hero-people.{webp,avif}`, `hero-people-m.{webp,avif}`, `polaroid-alley.*`, `v-claim.*`, `v-check.*`, `v-faiths.*`

