# Onkar Sawant — Portfolio Plan

> Status: starter scaffold in place (step 1 done) · Last updated: 1 Dec 2026
> Companion files: `CLAUDE.md` (rules for Claude Code), `README.md` + `docs/` (how the code is organised)

---

## 1. Goal

A personal portfolio that helps land a **full-time senior backend role** (Node.js, TypeScript, AWS serverless, AI-heavy products).
A recruiter or hiring manager should see backend depth within ~10 seconds. The site tells the same story as the backend-only resume.

**Design reference:** jayaremala.com. Borrow its _design language_ (palette, type pairing, layout patterns, motion).
Never copy its text, mascot/brand, code or assets.

---

## 2. Scope

### In v1

- **Home**: one long page with five numbered sections
- **Projects**: index page plus one detail page per project
- **Notes**: index page plus one detail page per note
- **Hero "At a glance" card**: a non-AI facts card on the right of the hero (an AI card can replace or join it later)
- 404 page
- Frontend only, static output (every route pre-rendered to HTML)

### Decided out (do not build)

| Item                                            | Status                                                                       |
| ----------------------------------------------- | ---------------------------------------------------------------------------- |
| Any backend (API, DB, Lambda, server functions) | Out for now                                                                  |
| AI chat assistant / "Ask …" button              | Out for now                                                                  |
| Testimonials / "Kind words"                     | Removed                                                                      |
| Writing/blog section on the home page           | Removed. Notes live only on `/notes`                                         |
| LifeFeed project                                | Removed                                                                      |
| Contract/freelance availability                 | Not shown. The site says full-time only                                      |
| Contact form                                    | Not in v1 (needs a service). Use email + copy button + optional booking link |

---

## 3. Site map

```
/                    Home
  #hero              (unnumbered)
  #impact            01  What your team gets
  #work              02  The work
  #why               03  Why I build
  #how               04  How I work
  #learning          05  Always learning
  #contact           06  Let's talk
/projects            All projects (filters: All · Client work · Personal builds, plus stack tags)
/projects/:slug      Case study
/notes               Engineering notes (search + tags)
/notes/:slug         Single note
*                    404
```

Top nav: identity left (`Onkar▍` wordmark + an "Open to work" status pill that appears once the hero badge scrolls away), navigation right (Work dropdown → home sections · Projects · Notes · `⌘K` search · divider · **Resume** button with an eye icon)

---

## 4. Design system

### 4.1 Colour tokens (sampled from the reference)

Implemented in `app/styles/themes/_olive-dark.scss` (semantic) on top of `app/styles/tokens/_primitives.scss` (raw values).
Components use only the semantic names below. See `docs/STYLING.md`.

| Semantic token           | Value     | Use                                                         |
| ------------------------ | --------- | ----------------------------------------------------------- |
| `--color-bg`             | `#0F0E0C` | Page background (warm near-black)                           |
| `--color-surface`        | `#171613` | Nav, raised areas                                           |
| `--color-surface-raised` | `#201E1A` | Charcoal cards, inputs                                      |
| `--color-border`         | `#2E2B26` | Hairlines, borders                                          |
| `--color-border-strong`  | `#4D4840` | Hover borders                                               |
| `--color-text`           | `#EEEBE5` | Primary text                                                |
| `--color-text-soft`      | `#CFCAC1` | Secondary text                                              |
| `--color-text-muted`     | `#9A948A` | Body-secondary, labels (6.4:1 on bg ✅)                     |
| `--color-text-faint`     | `#6F6A62` | **Decorative / large text only** (3.6:1, fails AA for body) |
| `--color-accent`         | `#D8DE8A` | Lime: buttons, active states, progress bar, lime cards      |
| `--color-on-accent`      | `#23280F` | Text on lime (10.7:1 ✅)                                    |
| `--color-brand-olive`    | `#3B4320` | Olive card tone (text on olive 8.8:1 ✅)                    |
| `--color-focus`          | `#D8DE8A` | Focus ring                                                  |

> To make the site feel less like a clone, change only `--color-accent` (and `--color-on-accent` if needed) in the theme file.

### 4.2 Typography (self-hosted via Fontsource)

One knob, `--font-scale` (default `1`, set in the theme), multiplies every `--text-*` token, so a single value makes all text bigger or smaller site-wide.
Fluid sizes interpolate from the phone minimum (390px viewport) to the desktop maximum (1440px) with `clamp()`. Targets are in CSS px at browser zoom 100%.

| Role                             | Font                       | 390px → 1440px                | Weight | Line-height | Tracking |
| -------------------------------- | -------------------------- | ----------------------------- | ------ | ----------- | -------- |
| Display (hero H1)                | EB Garamond (variable)     | 44 → 68                       | 600    | 1.0         | −0.016em |
| Section title (H2)               | EB Garamond                | 28 → 33.6                     | 600    | 1.2         | −0.014em |
| Section number (01, 02…)         | EB Garamond                | 88 → 136, `ink` at 6% opacity | 400    | 1           | 0        |
| Impact list items                | EB Garamond                | 24 → 33.6                     | 600    | 1.05        | −0.016em |
| Card titles (H3)                 | EB Garamond                | 24 → 32                       | 600    | 1.05        | −0.016em |
| Lead / hero story                | EB Garamond                | 18 → 21.6                     | 400    | 1.62        | 0        |
| Metric label                     | Instrument Sans            | 17 → 20                       | 400    | 1.6         | 0        |
| Role line under H1               | Instrument Sans            | 16                            | 500    | 1.4         | 0        |
| Body                             | Instrument Sans (variable) | 16                            | 400    | 1.6         | −0.003em |
| UI (nav, buttons, links)         | Instrument Sans            | 15 (nav links weight 400)     | 500    | 1.2         | 0        |
| Labels (dates, eyebrows, footer) | Geist Mono (variable)      | 12, UPPERCASE                 | 400    | 1.4         | 0.16em   |
| Tags                             | Instrument Sans            | 11, not mono                  | 500    | 1.4         | 0.025em  |
| Hero badge                       | Instrument Sans            | 12, `muted`, not uppercase    | 500    | 1.4         | 0.025em  |

### 4.3 Layout

- Content max-width **1344px** (`--content-width: 84rem`), side padding 24px (mobile) / 32px (desktop). The navbar, every section and the footer share this one column
- Buttons: md 45px tall, 28px side padding, 15px text; sm 36px tall, 18px side padding. Navbar height 65px
- Section spacing: 128px desktop, 80px mobile
- Breakpoints (`app/styles/abstracts/_breakpoints.scss`): `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Test at **360, 768, 1024, 1440**

### 4.4 Signature components

| Component                         | Spec                                                                                                                                                                                                                                                           |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Wordmark**                      | "Onkar" in EB Garamond plus a lime block cursor `▍` that blinks (1.1s, steps). Static under reduced motion. Favicon is the same mark as SVG                                                                                                                    |
| **DotGrid**                       | Background dots: 1px, every 24px, `--grid-dot-color`, radial mask fading toward the edges. Hero only                                                                                                                                                           |
| **SectionHeading**                | Optional mono eyebrow → big faded number → serif H2 → muted one-line subtitle → hairline. **Built: `components/ui/SectionHeading`.**                                                                                                                           |
| **Button / primary**              | Lime pill, `--color-on-accent` text, height 44px, trailing arrow that nudges 2px on hover. **Built: `components/ui/Button` (`Button` for actions, `ButtonLink` for navigation).**                                                                              |
| **Button / ghost**                | Transparent pill, 1px `--color-border` border, `--color-text` text, border → `--color-border-strong` on hover                                                                                                                                                  |
| **Card**                          | Radius 16px, 1px `--color-border` border. Three tones via `data-tone`: `olive`, `charcoal` (surface-raised), `lime` (accent bg + on-accent text). **Built: `components/ui/Card`.** Slight tilt (−1.5°, 0.75°, −0.5° …) that straightens and lifts 4px on hover |
| **Tag / chip**                    | Geist Mono 11px, 1px border, radius 6px, px 8 / py 2. **Built: `components/ui/Tag`.**                                                                                                                                                                          |
| **Accordion** (skills)            | Row: serif title left, mono count + `+`/`−` right, hairline divider. Expands to chips                                                                                                                                                                          |
| **Tooltip**                       | On chip hover/focus: "Used in: UTEC, EY Risk.ai", where each name links to its project                                                                                                                                                                         |
| **ScrollProgress**                | 2px lime bar fixed at the very top                                                                                                                                                                                                                             |
| **SideDots** (home only, ≥1024px) | Fixed right edge, one dot per section. The active dot becomes a short lime bar with a mono section label                                                                                                                                                       |
| **BackToTop**                     | Fixed bottom-left, 40px circle, lime SVG progress ring. Appears after 600px of scroll                                                                                                                                                                          |
| **Navbar**                        | Sticky, `--nav-height`, translucent `--color-bg` + backdrop blur, hairline bottom border once scrolled                                                                                                                                                         |
| **StatusPill**                    | Mono label with a dot: `LIVE` (lime), `IN PROGRESS` (text-soft), `NEXT` (muted)                                                                                                                                                                                |

### 4.5 Motion: CSS first, no animation library

Measured: the `motion` library added ~43 KB gzipped to the home page, so motion is pure CSS.

- **Section reveal:** `components/motion/Reveal` (`trigger="scroll"`): CSS scroll-driven animation (`animation-timeline: view()`), opacity + 16px rise. Browsers without support simply show the content
- **Hero entrance:** `Reveal trigger="load"` with `delay` for staggering. Word-by-word H1: wrap each word in a span with `--i` and `animation-delay: calc(var(--i) * 70ms)`
- **Cards:** hover straighten/lift 0.3s (built into `Card`)
- **Impact panel:** CSS cross-fade 0.25s on `data-active`
- **Reduced motion:** everything sits inside the `motion-safe` mixin, so nothing moves when users ask for less motion
- If an interaction truly needs JS animation, ask first, then lazy-load the library for that component only

---

## 5. Page specs

### 5.1 Home

#### Hero (`#hero`)

- **Badge** (mono, lime dot): `Open to full-time · Immediate joiner · Pune, India` ← TODO(onkar): add "Remote / Hybrid" if wanted
- **H1** (pick one or write your own):
  - A: "Hey, I'm Onkar. I like making slow, messy systems simple and fast."
  - B: "Hey, I'm Onkar. I build the backend: the APIs, the pipelines, the parts that can't go down."
- **Role line:** "Senior Software Engineer — Node.js, TypeScript & AWS serverless"
- **Credibility line** (muted): `5+ yrs at LTIMindtree, iProgrammer & more · Clients: UltraTech, P&G, EY`
- **Origin paragraph** (serif lead, 2–3 lines) ← TODO(onkar)
- **CTAs:** `[Resume (eye icon)]` (primary, opens the resume link in a new tab) · `[Let's talk]` (ghost → `#contact`) · LinkedIn / GitHub / email icons
- **Bottom strip** (hairline above): left "Hiring? See what your team gets ↓", right `email · Pune, India`
- **Right side:** the `HeroDeck`: a stack of 5 cards (card 1 "At a glance", cards 2–5 result stats) from `app/content/deck.ts`, with counter, dots, prev/next, swipe, ←/→ and a 6s auto-advance that pauses on hover/focus and has a pause/play button. Below `lg` it stacks under the text. Shown while `features.heroCard` is true

#### 01 What your team gets (`#impact`)

- Subtitle (own words): "Pick the problem on your roadmap. Each one links to work I've already shipped."
- **Desktop:** left column lists 5 problem titles (serif; inactive items muted with a leading dot). Right panel shows a mono eyebrow (domain · client), a **giant metric** (EB Garamond ~5rem) with its label, a 2-line description, `See the case study →` (links to `/projects/:slug`), and a mono hint `01 / 05 · ↑ ↓ to switch`
- **Mobile:** horizontal swipe cards with snap scrolling
- **Keyboard:** ↑/↓ (and ←/→) switch items while the section has focus. No autoplay
- **Bottom strip:** "Looking for full-time senior backend roles: B2B fintech infrastructure, AI-application products, search-heavy platforms, serverless-native teams." `[Download resume]`

| #   | Problem title                  | Proof (project)                                                                  | Metric                                      |
| --- | ------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------- |
| 1   | Search that keeps up at scale  | UTEC: OpenSearch + MySQL/Mongo sync, change-watching Lambda                      | TODO (e.g., query latency, records indexed) |
| 2   | AI agents in production        | EY Risk.ai: agentic platform, GPT-4 → GPT-5.1 re-architecture                    | TODO                                        |
| 3   | Migrations without downtime    | P&G Olay: BigCommerce → Shopify GraphQL · Vkonnect: EC2 → Lambda                 | TODO                                        |
| 4   | Secure, audited infrastructure | UTEC: VAPT-hardened, nested CloudFormation, 6M users                             | `6M` users ✅                               |
| 5   | Shipping safely, every time    | CI/CD: Reapmind (CodeCommit, Amplify), iProgrammer (Postman post-deploy reports) | TODO                                        |

#### 02 The work (`#work`)

- **Roles:** 2–3 tilted cards (olive / charcoal / lime) showing mono dates, serif company, title, a 3-line summary and mono location. The link "Full history in the resume ↗" opens the PDF
- **Featured builds:** 3 cards from `projects` where `featured: true`, then `All projects →`

#### 03 Why I build (`#why`)

- Origin story: 2–3 short serif paragraphs ← TODO(onkar)
- **Right now** (StatusPills): Building: this portfolio (`LIVE`) · notes on backend engineering (`IN PROGRESS`) · PrepVerse (`IN PROGRESS`). Next: a full-time senior backend role (`NEXT`)

#### 04 How I work (`#how`)

- Left sticky column: heading + subtitle. Right column holds the three blocks below
- **How I execute** (5 numbered). Drafts to edit:
  1. Measure before optimizing
  2. If it isn't in code (IaC, migrations, config), it doesn't exist
  3. Make failure boring: idempotency, retries, dead-letter queues
  4. Ship small and often, behind flags when it's risky
  5. Leave a runbook, so the next person isn't paged for my code
- **The don'ts** (5). Drafts:
  1. No deploy without automated checks
  2. No silent failures. Everything logs, alerts or retries
  3. No clever code where boring code works
  4. No hand-edited production config
  5. No "works on my machine"
- **Skills & tools accordion** with groups and counts:
  - Languages · Backend & APIs · AWS & Cloud · Databases & Search · AI & Agents · DevOps & Testing
  - Each chip has a "Used in …" tooltip. The `See where each skill was used` toggle shows usage inline for every chip

#### 05 Always learning (`#learning`)

- Subtitle: "Where I studied, what I've completed, and what I'm working through now."
- `lg`: education card (BCA, Bharati Vidyapeeth, 2018 – 2021, CGPA 8.40 / 10) beside the "In progress" list (StatusPills; AWS Solutions Architect Associate target date ← TODO(onkar)). Stacks below `lg`
- **Completed:** certificates grouped by issuer (HackerRank, Udemy) in a grid below; each row has name, issuer and `Verify ↗` (new tab, accessible name "Verify <name> certificate")
- Data: `app/content/learning.ts`. The skills list in 04 links here with "See certifications ↓"; the role cards' Education line links to `#learning`

#### 06 Let's talk (`#contact`)

- One line: "Open to full-time senior backend roles. Immediate joiner."
- **Left:** email in large type with a copy button (toast "Copied"), plus LinkedIn, GitHub and Resume links
- **Right:** "Book a call" card, rendered **only if** `site.links.booking` is set (Cal.com link)
- No form in v1

#### Footer

- Wordmark · `© 2026 Onkar Sawant` · `Last updated <build date>` (injected at build time)
- Columns: Site (Home, Projects, Notes) · Elsewhere (GitHub, LinkedIn, Email) · Resume
- Own tagline ← TODO(onkar)

### 5.2 Projects index (`/projects`)

- Heading "Projects" + subtitle
- **Filters:** segmented control `All · Client work · Personal builds` plus multi-select stack chips. State lives in the URL (`?kind=client&tag=aws`) so filtered views can be shared
- **Grid:** 2 columns (desktop) / 1 column (mobile). Each card shows kind label, period, title, 2-line summary, top metric, up to 4 stack chips + `+n`, and a StatusPill on personal builds
- Empty state when the filters match nothing

**Initial project list**

| Slug                 | Kind     | Title                               | Notes                                               |
| -------------------- | -------- | ----------------------------------- | --------------------------------------------------- |
| `utec`               | client   | UTEC: construction SaaS at 6M users | VAPT, nested CloudFormation, OpenSearch             |
| `risk-ai`            | client   | EY Risk.ai: agentic AI platform     | GPT-4 → GPT-5.1 re-architecture                     |
| `olay-migration`     | client   | P&G Olay: commerce migration        | BigCommerce → Shopify GraphQL                       |
| `vkonnect`           | client   | Vkonnect Health: telemedicine       | MERN, EC2 → Lambda                                  |
| `prepverse`          | personal | PrepVerse                           | Animated knowledge-graph study site (`IN PROGRESS`) |
| `interview-practice` | personal | Interview-Practice tracker          | Gamified study tracker, GitHub                      |
| `portfolio`          | personal | This site                           | Vite + React + React Router, static (`LIVE`)        |

> TODO(onkar): confirm per client whether the real name may be shown. If not, set `clientDisplay` to an anonymized label (e.g., "Construction SaaS for a cement major").

### 5.3 Project detail (`/projects/:slug`)

- Breadcrumb `Projects / <title>`
- Header: mono eyebrow (`Client work · 2023–2024`), title, one-line summary
- Meta grid: Role · Client (or anonymized label) · Period · Stack chips
- Metric tiles (2–4): big serif numbers with mono labels
- Markdown body with sections in this order: **Context → Problem → What I built → Architecture** (optional image at `public/projects/<slug>/architecture.png`) **→ Results → What I'd do differently**
- Links (GitHub / Live) when present
- Prev / Next project, then the CTA strip "Hiring for problems like this? Let's talk →"

### 5.4 Notes index (`/notes`)

- Heading "Notes" + subtitle (own words, e.g., "Things I learned the hard way, written down so I don't learn them twice.")
- Client-side search across title, summary and tags. Tag chips
- List rows: mono date · serif title · summary · tags · read time (words ÷ 200)
- `draft: true` notes are hidden in production builds

### 5.5 Note detail (`/notes/:slug`)

- Title, date, read time, tags
- Prose column ~68ch. Headings get anchor links. Code blocks highlighted (`rehype-highlight`, theme matched to the tokens)
- Sticky table of contents on ≥1280px
- Prev / Next note
- **Seed notes** (from the Interview-Practice repo): Node.js event loop · ACID & isolation levels · one system-design write-up

### 5.6 404

- Serif "Lost in the stack." · mono `404 · route not found` · buttons: Home, Projects

---

## 6. Command palette (`⌘K` / `Ctrl K`)

Built with `cmdk`. Fully client-side.

- **Navigate:** each home section, Projects, Notes
- **Projects:** every project (opens its detail page)
- **Notes:** every note
- **Actions:** Copy email · View resume · Open LinkedIn · Open GitHub
- Also opened from the nav search button. Esc closes it. Focus is trapped while open

---

## 7. Content model

All copy, links and numbers live in `app/content/`. Routes pass them as props into features. Components never see content.
The scaffold's `app/content/types.ts` has `Site`, `Project`, `Metric`, `NoteMeta`. Add the rest below in step 3.

```ts
// app/content/types.ts (target shape)
export type Tone = "olive" | "charcoal" | "lime";
export type Status = "live" | "in-progress" | "next";

export interface Site {
  name: string; // "Onkar Sawant"
  shortName: string; // "Onkar"
  roleLine: string; // "Senior Software Engineer — Node.js, TypeScript & AWS serverless"
  location: string; // "Pune, India"
  availability: string; // "Open to full-time · Immediate joiner · Pune, India"
  email: string;
  links: { linkedin: string; github: string; resume: string; booking?: string };
  hero: { headline: string; credibility: string; story: string };
  seo: { title: string; description: string; url: string; ogImage: string };
}

export interface ImpactItem {
  id: string;
  title: string; // "Search that keeps up at scale"
  eyebrow: string; // "Construction SaaS · Search"
  metric: string; // "6M"
  metricLabel: string; // "users on a VAPT-hardened platform"
  description: string; // 1–2 sentences
  projectSlug: string;
}

export interface Role {
  company: string;
  title: string;
  start: string; // "2021-07"
  end: string | "present";
  location: string;
  summary: string; // ≤ 3 lines
  tone: Tone;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  kind: "client" | "personal";
  title: string;
  client?: string; // real name, only if allowed
  clientDisplay?: string; // anonymized label otherwise
  period: string; // "2023 – 2024"
  role: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  links?: { github?: string; live?: string };
  status?: Status; // personal builds
  featured?: boolean;
  tone: Tone;
  // body: app/content/projects/<slug>.md
}

export interface Skill {
  name: string;
  usedIn: string[]; /* project slugs */
}
export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export interface Principle {
  title: string;
  detail?: string;
}
export interface About {
  story: string[]; // paragraphs
  now: { label: string; items: { text: string; status: Status }[] }[];
  execute: Principle[];
  donts: Principle[];
}

// Note front matter (app/content/notes/<slug>.md)
export interface NoteMeta {
  title: string;
  date: string; // ISO
  tags: string[];
  summary: string;
  draft?: boolean;
}
```

Markdown is read in route loaders via `app/lib/content.server.ts` (`import.meta.glob` + `front-matter`) and turned into HTML **at build time** by `app/lib/markdown.server.ts` (`unified` + `remark-gfm` + `rehype-slug` + `rehype-highlight`). The browser gets finished HTML and no markdown parser. Feature flags live in `app/config/features.ts`, not in content.

---

## 8. Tech stack

Full reasoning: `docs/ARCHITECTURE.md`. Versions are what the starter installed (Dec 2026).

| Concern    | Choice                                                                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | React Router 8.5, **framework mode, `ssr: false`, every route pre-rendered** (`react-router.config.ts` lists project + note slugs from content)             |
| Build      | Vite 8 (Rolldown)                                                                                                                                           |
| UI         | React 19 + TypeScript 5.9 (strict)                                                                                                                          |
| Styling    | **SCSS Modules** (`sass-embedded`) + CSS custom properties, three-tier tokens, cascade layers                                                               |
| Motion     | CSS only (`Reveal` component, `motion-safe` mixin)                                                                                                          |
| Icons      | `lucide-react` (only imported icons ship)                                                                                                                   |
| Markdown   | Build-time: `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-slug`, `rehype-highlight`, `rehype-stringify`, `front-matter`                 |
| ⌘K palette | `cmdk`, added in step 12 (not installed yet)                                                                                                                |
| Fonts      | `@fontsource-variable/eb-garamond`, `…/instrument-sans`, `…/geist-mono` (self-hosted)                                                                       |
| Utils      | `clsx` → `cn()`                                                                                                                                             |
| Quality    | ESLint 9 (+ typescript-eslint, react-hooks, jsx-a11y, **import-law rules**), Stylelint (standard-scss + token rules), Prettier, Vitest, Husky + lint-staged |
| Hosting    | Vercel, static (`vercel.json` → `build/client`)                                                                                                             |

### Folder structure

```
portfolio/
├─ CLAUDE.md  PLAN.md  README.md
├─ docs/                          ARCHITECTURE · STYLING · CONVENTIONS · RECIPES
├─ react-router.config.ts         ssr: false + prerender list
├─ vite.config.ts                 SCSS load path + CSS-module naming
├─ eslint.config.js               incl. import-law rules
├─ stylelint.config.mjs           incl. no-hex + z-index rules
├─ public/                        resume/, og.png, favicon.svg, robots.txt
└─ app/
   ├─ root.tsx                    html shell, fonts, global styles, 404/error page
   ├─ routes.ts                   URL map
   ├─ routes/                     home, projects, project-detail, notes, note-detail
   ├─ content/                    types.ts, site.ts, projects.ts (+ impact, roles, skills, about in step 3)
   │  ├─ projects/<slug>.md
   │  └─ notes/<slug>.md
   ├─ config/                     features.ts (feature flags)
   ├─ features/                   hero/, projects/, notes/ (+ impact, work, why, how, contact, command-palette)
   ├─ components/
   │  ├─ ui/                      Button, Card, SectionHeading, MonoLabel, Tag (+ StatusPill, Accordion, Tooltip, Wordmark)
   │  ├─ layout/                  Container, Section (+ Navbar, Footer, ScrollProgress, SideDots, BackToTop)
   │  └─ motion/                  Reveal
   ├─ hooks/                      (useScrollSpy, useScrollProgress, useHotkey… as needed)
   ├─ lib/                        cn, seo, reading-time, content.server, markdown.server
   └─ styles/                     main.scss, _layers, abstracts/, tokens/, themes/, base/
```

---

## 9. SEO & sharing

- Per-route `<title>` and meta description (route `meta` export)
- Open Graph + Twitter card tags. Static `og.png` in v1
- JSON-LD `Person` on home: name, jobTitle, url, `sameAs` (LinkedIn, GitHub), address locality Pune
- `sitemap.xml` generated at build from the pre-render list. `robots.txt`
- Canonical URLs once the domain is live

## 10. Quality bar (definition of done for v1)

- Lighthouse (mobile) ≥ 95 for Performance, Accessibility, Best Practices and SEO
- Body text contrast ≥ 4.5:1 (`faint` never used for body text)
- Keyboard: everything reachable, visible 2px `accent` focus ring with 2px offset, skip-to-content link
- `prefers-reduced-motion` respected everywhere
- No horizontal scroll at 360px
- First-load JS ≤ 150 KB gzipped (starter: ~122 KB for all chunks). Fonts self-hosted, display serif preloaded
- `npm run check` passes (typecheck, ESLint, Stylelint, Prettier, Vitest, build)
- No invented content. Missing items appear as visible `TODO(onkar)` placeholders in content files only

---

## 11. Build order (one Claude Code session per step)

### Phase 1 — MVP (target: live on a `*.vercel.app` URL within a week)

- [x] 1. Scaffold: React Router framework + pre-render, TS strict, SCSS token system, fonts, ESLint/Stylelint/Prettier/Vitest/Husky (**done by the starter**)
- [ ] 1b. Push to GitHub and deploy the shell to Vercel; confirm `vercel.json` (output `build/client`, 404 fallback) works
- [x] 2. Layout shell: Navbar, Footer, ScrollProgress, BackToTop, Wordmark, StatusPill. (Already built: Button, ButtonLink, Card, SectionHeading, MonoLabel, Tag, Container, Section, Reveal; dot grid lives in Hero)
- [x] 3. Content layer: extend `types.ts` to §7, add impact/roles/skills/about files, real data where known, `TODO(onkar)` elsewhere
- [x] 4. Hero (starter has a basic version: finish badge, word reveal, bottom strip, `HeroAside` slot)
- [x] 5. 01 What your team gets
- [x] 6. 02 The work
- [x] 7. 03 Why I build
- [x] 8. 04 How I work (accordion + "used in" tooltips)
- [x] 9. 05 Let's talk, footer polish, SideDots scroll-spy
- [x] 10. Projects index + detail pages + first 2 case studies (UTEC, EY Risk.ai)
- [x] 11. Notes index + detail pages + 2 seed notes
- [x] 11b. Motion & polish fixes (CSS only, inside `motion-safe`, tokens only, no animation library; nothing hidden for reduced motion or unsupported browsers)
  - [x] Bug: files saved with wrong encoding (replacement characters in "resume" and "©"). Re-save as UTF-8; add `scripts/check-encoding.mjs` to `npm run check`
  - [x] Bug: Tag, StatusPill and MonoLabel unreadable on `tone="lime"` cards. Tones re-map semantic tokens locally; every pair ≥ 4.5:1
  - [x] Scroll reveals on home sections, `/projects` and `/notes` items (optional `index` stagger on `Reveal`)
  - [x] SectionHeading line draws in left to right on scroll
  - [x] Soft "ping" ring on the hero availability dot and the LIVE StatusPill dot
  - [x] Skills accordion opens/closes smoothly (`interpolate-size`, `::details-content`); +/− icon animates
  - [x] Page transitions: cross-fade with a slight rise via React Router `viewTransition` + `::view-transition` CSS
  - [x] Nav links: colour transition on hover, underline slides to the active link
  - [x] Interactive hero dot grid: dots within ~120px of the cursor brighten (`components/ui/InteractiveDotGrid`, canvas; static grid kept for touch and reduced motion)
- [ ] 11c. Resume, alignment & navbar (CLAUDE.md rules: CSS-first, `motion-safe`, tokens only, reusable components, copy in `app/content`) **Blocked on one file:** `npm run check` stays red until `public/resume/Onkar-Sawant-Senior-Software-Engineer.pdf` exists.
  - [x] Resume: `site.links.resume` points at `public/resume/Onkar-Sawant-Senior-Software-Engineer.pdf`; every resume link reads it; download buttons use `download`, plus a "View" link in a new tab
  - [x] `npm run check` fails if the file in `site.links.resume` is missing from `public/`
  - [x] Roles grid columns follow the number of cards
  - [x] "Right now" rows: pills aligned right on one line, text wraps
  - [x] Notes list: date on one line, read time below, no mid-phrase breaks
  - [x] Project detail metric tiles: fixed ~220px tiles, left-aligned
  - [x] Projects grid: equal-height cards per row
  - [x] Let's talk: Resume card in the right column; booking card stacks below it
  - [x] Below md: Back-to-top bottom-right, with bottom padding so it never covers content
  - [x] Hit targets: every link/button ≥ 24px tall; primary nav ≥ 44px on touch
  - [x] Navbar: hides on scroll down / returns on scroll up (visible at top and while the menu is open)
  - [x] Navbar: hover pill; one active indicator slides between links
  - [x] Navbar: "Work" dropdown (aria-expanded, Esc, keyboard) with icon tiles and descriptions from content
  - [x] Navbar: pulsing "Open to work" dot + lime Resume pill with download icon
  - [x] Navbar: below md, a menu button opens a full-width sheet with the same items
  - [x] Navbar: a slot for the search button (step 12 fills it)
- [x] 11d. Resume view, buttons, social icons, side-nav fix (CLAUDE.md rules: tokens only, `motion-safe`, reusable components, copy in `app/content`)
  - [x] Resume is view-only: `site.links.resume` is the Google Drive link; every "Download" is replaced by a "Resume" button with an Eye icon that opens in a new tab; the 11c file check becomes "must be an https URL"
  - [x] One hover system for every button and link, built on theme tokens (`--color-accent-hover`, `--color-accent-glow`); focus-visible matches hover
  - [x] `react-icons` installed (logged in `docs/ARCHITECTURE.md` §6); reusable `SocialLinks` (icon / labeled) in hero, contact, footer and mobile menu
  - [x] Experience is ~5 years everywhere
  - [x] SideDots: click sets the section active at once, smooth-scrolls, uses `replaceState` (no history entries), cancels and redirects on a newer click
  - [x] Scroll spy ignores updates during a dot-initiated scroll (release on `scrollend` / 150ms idle / wheel, touch or key input)
  - [x] One IntersectionObserver with a middle-of-screen band; last section forced at the page bottom; state changes only when the active id changes
  - [x] The navbar hide/show state does not change during a dot-initiated scroll
- [x] 11e. Type scale & layout to match the reference + hero glance card (tokens only, SCSS modules, `motion-safe`, copy in `app/content`)
  - [x] `--font-scale` knob and fluid `--text-*` tokens (390px → 1440px) with the type roles above; documented in `docs/STYLING.md`
  - [x] `--content-width: 84rem`; buttons md 45px / sm 36px; navbar 65px
  - [x] Hero badge as plain 12px sans text with the pulsing dot
  - [x] `features.heroCard` on; reusable `GlanceCard` in the hero (two columns at `lg`, stacked below)
  - [x] Verified against the numbers at 1440px and 390px; `npm run check` passes
- [x] 11f. Navbar layout: identity left, navigation right (tokens only, `motion-safe`, copy in `app/content`)
  - [x] Two groups, space-between, aligned to the content column: LEFT = wordmark + "Open to work" pill; RIGHT = Work ▾ · Projects · Notes · search slot · divider · Resume button
  - [x] Work dropdown opens aligned to its trigger's right edge; keyboard behaviour unchanged
  - [x] "Open to work" pill: link to `#contact` (shared scroll helper on the home page, `/#contact` elsewhere); expands on hover/focus at `lg`+; hidden while the hero badge is on screen (`useInView`), no layout shift
  - [x] md–lg: same layout, search slot icon-only; below md: wordmark + dot, Resume eye button + menu button, full menu sheet
  - [x] Verified at 390, 768, 1024 and 1440px: nothing wraps or overlaps; hide-on-scroll and keyboard order intact
- [x] 11g. Real content from résumé (CLAUDE.md rules: copy in typed `app/content` files, never invent, unknowns → `TODO(onkar)`)
  - [x] Site-wide: "5+ years" everywhere; new SEO title and description; no phone number anywhere
  - [x] Hero: role line, credibility line, story; `GlanceCard` replaced by a reusable `HeroDeck` (5 cards, tilt, counter, dots, prev/next, swipe, ←/→, 6s auto-advance, pause/play button, paused on hover/focus, none under reduced motion, carousel ARIA)
  - [x] 01 What your team gets: five items with metric, label, proof and case-study slug
  - [x] 02 The work: four role cards (company link, dates, summary, project links), education line, featured builds `utec`, `risk-ai`, `olay-migration`
  - [x] Projects: `risk-ai`, `olay-migration`, `asurion`, `utec`, `vkonnect` rewritten from the résumé (Context → Problem → What I built → Results); `search-sync` and `cicd` deleted and every link fixed
  - [x] 04 How I work: skills from the résumé with "Used in" only where project data supports it; Certifications group with "Verify ↗" links
- [x] 11i. Why I build + Always learning (CLAUDE.md rules: typed `app/content`, reusable components, tokens only)
  - [x] 03 Why I build: three-paragraph story draft; "Right now" = Building and Next; the old Learning list is removed
  - [x] New 05 "Always learning" (`#learning`): education card, in-progress list, completed certificates grouped by issuer; Let's talk becomes 06
  - [x] Section numbers 01–06 (a content test checks them); side dots and the Work menu read `site.sections`; the command palette (step 12) must read the same list
  - [x] 04 skills: Certifications group replaced by a "See certifications ↓" link; role-card Education line links to `#learning`
- [x] 11h. Notes series (CLAUDE.md rules; drafts show only in `npm run dev`)
  - [x] `series` in note front matter (`"Node.js internals" | "Architecture decisions" | "Craft" | "Career & life"`); `/notes` filters by series (`?series=`); the control shows once two or more series have published notes
  - [x] `node-event-loop` rewritten as "The Node.js event loop, drawn step by step", checked against the official Node.js and libuv docs (linked), with three SVG diagrams in `public/notes/node-event-loop/`; `draft: true` until Onkar reviews it
  - [x] Seven outline-only drafts (see "Notes backlog"); `acid-isolation-levels` kept and put in "Architecture decisions"
  - [x] Markdown images with a title become `<figure>` + caption (`rehype-figures.server.ts`); prose styles for tables and figures
- [x] 11k. Write the notes (CLAUDE.md rules; every note stays `draft: true` until Onkar reads it in dev)
  - [x] All eight notes in full: TL;DR → sections → Key takeaways → Further reading (official docs only); no visible TODOs
  - [x] Technical claims checked against official docs and linked; personal experience only from résumé facts in `app/content`; gaps marked `<!-- REVIEW(onkar): … -->` (invisible on the page)
  - [x] Diagrams as SVG in `public/notes/<slug>/`, site palette, alt text + caption: event loop (3), slow database (1), serverless (1)
  - [x] Length: technical 1,200–2,000 words; essays 700–1,000 words
- [x] 11k-fix. Draft notes visible in dev (CLAUDE.md rules)
  - [x] One helper (`app/lib/drafts.ts`) decides whether drafts are included: on with the dev server, off in builds; used by the notes list, note page and pre-render list (sitemap and command palette must use it too)
  - [x] `react-router.config.ts` pre-renders published notes always and drafts only in dev, so `/notes/<draft>.data` resolves in dev
  - [x] Draft pages show a "Draft — not published" badge (dev only)
  - [x] `npm run check` runs `scripts/check-drafts.mjs` after the build: no draft slug under `build/client/notes`, none in `sitemap.xml`; draft diagram folders are removed from the build
  - [x] 404 page: top spacing under the navbar, document title "Not found · Onkar Sawant", Home and Projects buttons
- [ ] 12. Command palette
- [ ] 13. SEO (meta, OG, JSON-LD, sitemap), 404, accessibility + performance + mobile pass

### Phase 2 — Polish

- [ ] Buy domain, connect to Vercel, set canonical URLs
- [ ] Remaining case studies and more notes
- [ ] Per-project OG images
- [ ] Optional privacy-friendly analytics

### Phase 3 — Parked (decide later)

- [ ] Hero right-side card + AI projects
- [ ] AI assistant / any backend
- [ ] Contact form

---

## 12. Content checklist (Onkar)

- [x] Hero headline (pick A/B or write your own) + 2–3 line origin story
- [x] One real metric per impact card
- [x] Per client: real name allowed? (UTEC/UltraTech, EY, P&G Olay, Vkonnect)
- [x] Roles: company, title, start/end, location, 3-line summary
- [ ] Case study write-ups: start with UTEC and EY Risk.ai (drafted from the résumé in 11g; the remaining `TODO(onkar)` lines need your numbers)
- [ ] 2 seed notes from Interview-Practice
- [ ] Final backend-only resume → shared Drive link in `site.links.resume`
- [ ] Edit the principles and don'ts drafts
- [ ] Footer tagline
- [ ] Booking link (optional)
- [ ] Domain

## 13. Domain

- Use your full name so it matches the resume and LinkedIn and is easy to search: `onkarsawant.dev` · `onkarsawant.com` · `onkarsawant.in`. Check availability at any registrar
- Ship Phase 1 on the free `*.vercel.app` URL first. Buy the domain before the link goes on your resume and LinkedIn

## 14. Notes backlog

All notes live in `app/content/notes/`. A note with `draft: true` appears only in `npm run dev` and is skipped by the build. Onkar publishes one by setting `draft: false`. Gaps for a personal story are `<!-- REVIEW(onkar): … -->` comments, which never show on the page.

| Slug                                           | Series                 | Status                        |
| ---------------------------------------------- | ---------------------- | ----------------------------- |
| `node-event-loop`                              | Node.js internals      | Written (11k), three diagrams |
| `acid-isolation-levels`                        | Architecture decisions | Published                     |
| `making-a-slow-database-fast`                  | Architecture decisions | Written (11k), one diagram    |
| `serverless-or-servers-how-i-decide`           | Architecture decisions | Written (11k), one diagram    |
| `running-aws-without-surprises`                | Architecture decisions | Written (11k)                 |
| `clean-code-that-survives-code-review`         | Craft                  | Written (11k)                 |
| `one-feature-five-points-of-view`              | Craft                  | Written (11k)                 |
| `work-health-people-and-growth-are-one-system` | Career & life          | Written (11k), essay          |
| `why-problem-solving-still-feels-like-love`    | Career & life          | Written (11k), essay          |
