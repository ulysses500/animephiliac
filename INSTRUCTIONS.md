# ANIMEPHILIAC — Website Build Instructions

Master guide for building and launching the ANIMEPHILIAC website. This is a distilled, actionable version of the source material in `temp_data/`. When in doubt, the source documents govern.

## Sources of truth

| File | Contents |
|---|---|
| `temp_data/ANIMEPHILIAC_NodeJS_Website_Workflow_2026.md` | Full 13-section build workflow: goals, IA, content model, stack, phases 0–10, git rules, launch checklist |
| `temp_data/ANIMEPHILIAC_Aegis_Core_Design_Brief.md` | Visual identity: emblem concept, colour system, typography, component/motion/a11y rules, logo prompts |
| `temp_data/settings.txt` | Repo, deploy command, image format, screen priority, founder |
| `temp_data/*.png` | Logo presentation board + concept artwork (source assets, not production masters) |

Do not replace or delete the source files. Reference them for exhaustive detail (especially the full logo image-generation prompt in design brief §12).

---

## 1. Project snapshot

- **Brand:** ANIMEPHILIAC (spelling exact, always uppercase in the wordmark).
- **Tagline:** *INTELLIGENCE ENGINEERED. SECURITY BUILT IN.*
- **Positioning:** An emerging engineering collective exploring and building intelligent AI agents and secure autonomous systems for real-world industrial challenges.
- **Founder:** Farzana, Pondicherry.
- **Audiences:** employers/recruiters, industrial customers, research partners, technical collaborators, prospective team members.
- **Repository:** `git@github.com:ulysses500/animephiliac.git`
- **Deploy/push:** `GIT_SSH_COMMAND='ssh -i ~/.ssh/anime_ubuntu -o IdentitiesOnly=yes' git push -u origin main`
- **Image policy:** good-quality WebP; responsive; mobile-first ("all screens, focus on mobiles").

### 1.1 Non-negotiable ground rules

- Explain what the collective builds in under 10 seconds; prove it with real evidence.
- Never invent dashboards, client logos, metrics, publications, or results. Omit empty/inflated proof.
- Separate completed work from prototypes, research, experiments, and planned work at all times.
- Credit each contributor's actual contribution; never imply one person built collaborative work.
- Use "exploring / prototyping / developing / evaluating" until evidence justifies "delivering / providing".
- Do not claim the organization is incorporated, certified, has customers, or offers production-grade services unless true.
- No anime/fandom, gamer, cyberpunk, hooded-hacker, glowing-brain, stock-padlock, or generic-AI imagery — the brand name is misleading and must be countered with a restrained engineering identity.
- No secrets, private keys, private datasets, customer data, exploit instructions, or undisclosed vulnerabilities in the site or repo.

---

## 2. Brand & visual system

### 2.1 Colour tokens

| Role | Colour | Hex |
|---|---|---|
| Primary background | Graphite Black | `#101418` |
| Secondary background | Deep Slate | `#182128` |
| Primary text | Soft Platinum | `#E8EEF0` |
| Secondary text | Cool Grey | `#A7B3B8` |
| Main accent | Aegis Emerald | `#20C997` |
| Accent highlight | Pale Mint | `#9AF0D1` |
| Borders / dividers | Steel Grey | `#344149` |

Occasional light surfaces: `#F4F6F5` with graphite text and the same emerald accent. The primary experience stays dark. Emerald is reserved for CTAs, active states, key diagrams, and small highlights — do not make everything green.

### 2.2 Typography

- **Headings:** Sora (geometric, confident, technical) — bold/semibold, generous line height.
- **Body:** Inter (neutral, highly readable) — short paragraphs, 60–75 character line length.
- **Technical labels:** IBM Plex Mono — metadata, code references, small system labels.
- Use fluid `clamp()` sizing. Uppercase sparingly; never long all-caps blocks.

### 2.3 Design tokens (starter)

```css
:root {
  color-scheme: dark;
  --color-bg: #101418;
  --color-surface: #182128;
  --color-text: #E8EEF0;
  --color-muted: #A7B3B8;
  --color-accent: #20C997;
  --color-accent-soft: #9AF0D1;
  --color-border: #344149;

  --font-heading: "Sora", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  --radius-card: 1rem;
  --radius-control: 0.65rem;
  --space-section: clamp(4rem, 8vw, 7.5rem);
  --content-width: 72rem;
}
```

### 2.4 Aegis Core emblem

Custom abstract emblem, **not** a conventional shield or stock cybersecurity icon:

1. Protection — engineered outer enclosure inspired by a faceted shield / hexagonal structure.
2. Intelligence — small central point, aperture, or geometric core.
3. Engineering — precise cuts, alignment, interlocking forms, deliberate negative space.

Construction: compact near-symmetric enclosure; open or cut one or two edges; small diamond/square/circle core; let negative space subtly suggest "A" only if it emerges naturally; few elements, consistent geometry; legible at favicon size and in one colour.

Required lockups: **primary horizontal** (emblem left, wordmark right), **stacked** (emblem above), **symbol only** (favicon, app icon, social avatar), **monochrome** (solid white and solid near-black). Wordmark: geometric/neo-grotesk sans, uppercase, tuned tracking, clean letterforms.

Approval gates: custom not generic; conveys protection/intelligence/engineering without literal illustration; recognisable at 16–24 px and monochrome; works on dark and light; does not suggest anime entertainment; similarity checked before commercial use. Treat generated PNGs as concept artwork — redraw the chosen mark as a clean production SVG.

### 2.5 Visual language

- Faceted outlines, clipped corners, fine technical rules, alignment marks, layered enclosures, sparse node diagrams, small emerald indicators for active/verified states.
- Prefer crisp geometry over pill-shaped UI everywhere.
- Use authentic visuals only: real project screenshots, original architecture diagrams, permitted industrial photography, simulator captures, research figures.
- Strong grid, consistent spacing, generous negative space, large composed typography, restrained panels and borders.
- Motion: subtle emblem reveal on load, gentle opacity/position transitions on scroll, small emerald state changes, restrained line/node animation — never constant background motion, glitch, heavy parallax, or content-delaying animation. Respect `prefers-reduced-motion`.

### 2.6 Component rules

- **Primary button:** solid emerald, dark text. **Secondary:** transparent/outlined.
- **Cards:** deep-slate surface, subtle border, clear hierarchy.
- **Navigation:** simple, stable, mobile-friendly. **Forms:** visible labels, clear validation, accessible errors.
- **Icons:** consistent stroke weight and geometry. **Focus:** high contrast; never colour alone.

---

## 3. Information architecture

### 3.1 Main navigation

Home · Capabilities · Projects · Research · Team · About · Contact. Keep it short — CVs, GitHub, LinkedIn, and detailed filters live inside relevant pages.

### 3.2 Sitemap

```text
/
├── /capabilities
│   ├── /capabilities/ai-agents
│   ├── /capabilities/ai-security
│   └── /capabilities/industrial-ai
├── /projects
│   └── /projects/[slug]
├── /research
│   └── /research/[slug]
├── /team
│   └── /team/[slug]
├── /about
├── /contact
├── /privacy
└── /404
```

Create a detail page only when there is enough real content; avoid empty category pages.

### 3.3 Homepage section order

1. **Hero** — positioning statement, supporting sentence, two CTAs.
2. **Proof strip** — verifiable counts only (projects, publications, demos); omit empty metrics.
3. **Featured work** — three strong projects with status labels.
4. **Capabilities** — Build / Secure / Apply.
5. **Selected demonstration** — short video, safe interactive demo, or architecture walkthrough.
6. **Research & insights** — selected papers, articles, experiments.
7. **People** — contributors and their actual roles.
8. **Collaboration CTA** — customer, research, and contributor routes.
9. **Footer** — contact, social links, repositories, legal pages, copyright.

Hero headline: **"Intelligence engineered. Security built in."**
Hero copy: "ANIMEPHILIAC is an emerging engineering collective exploring and building intelligent AI agents and secure autonomous systems for real-world industrial challenges."
CTAs: **Explore Our Work** (primary), **Collaborate With Us** (secondary). Place text in a clear column with the emblem as a subtle large-scale anchor opposite; on mobile stack and reduce decoration.

### 3.4 Capability pillars

- **BUILD:** AI agents and tool-using systems; multi-agent workflows; RAG; workflow automation; industrial software prototypes.
- **SECURE:** AI/agent threat modelling; secure tool and API permissions; prompt-injection resilience testing; data protection and secrets handling; logging, monitoring, human approval; defensive cybersecurity experiments.
- **APPLY:** industrial monitoring and decision support; anomaly detection prototypes; predictive maintenance research; security operations assistance; simulation and digital experimentation.

Do not present a studied topic as a service; show evidence and maturity level.

---

## 4. Content model & governance

### 4.1 Status labels (use consistently)

`completed` (finished, demonstrable) · `prototype` (working PoC, not production-ready) · `in-progress` (active) · `research` (investigation/experiment) · `planned` (intention only).

### 4.2 Project record (typed, validated at build time)

```ts
export type ProjectStatus =
  | "completed" | "prototype" | "in-progress" | "research" | "planned";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "ai-agents" | "cybersecurity" | "industrial-ai" | "engineering";
  status: ProjectStatus;
  featured: boolean;
  date: string;
  contributors: {
    name: string;
    role: string;
    contribution: string;
    profileSlug?: string;
  }[];
  technologies: string[];
  problem: string;
  approach: string;
  results?: string;
  limitations: string[];
  demoUrl?: string;
  repositoryUrl?: string;
  coverImage: string;
};
```

Rules: stable slugs; Zod validation at build time; no arbitrary raw HTML from untrusted content; validate external link protocols; alt text on meaningful images; status visible on cards and detail pages.

### 4.3 Case-study template

Every featured project: title/summary/category/status; problem and intended users; objectives and constraints; what was built and not built; architecture diagram and data flow; individual and team contributions; tech stack and versions; demo/screenshots/walkthrough; evaluation method, test conditions, measured results; security/privacy/safety; limitations and failure modes; learnings and next steps; repository/paper/contact link.

For AI-agent projects also document: agent roles and boundaries; available tools; permission model and least privilege; human approval points; data sources and retention; evaluation dataset and method; prompt-injection and tool-abuse testing; logging/audit; failure handling and rollback.

### 4.4 Publish checklist

Work exists and is substantiated; status accurate; contributors agree with roles; consent for profiles/photos; permission to publish screenshots/diagrams/code; no confidential/personal/customer data; publication status correct; performance claims include test conditions; demo limitations stated.

---

## 5. Tech stack & repository setup

TypeScript-first Node.js; boring, well-supported tools. Pin current supported Node LTS in `.nvmrc` and versions in the lockfile — never blindly use `latest` in production.

| Layer | Choice |
|---|---|
| Runtime | Current Node.js LTS (pinned) |
| Language | TypeScript, strict mode |
| Framework | Next.js App Router |
| UI | React |
| Styling | Tailwind CSS + design tokens |
| Components | Accessible primitives (Radix UI) selectively |
| Icons | Lucide |
| Animation | CSS transitions first; Motion only where useful |
| Content | MDX or typed local files for v1 |
| Validation | Zod |
| Forms | Server-side route/action, schema validation, spam protection |
| Email | Transactional provider via server-side integration |
| Tests | Vitest, React Testing Library, Playwright |
| Quality | ESLint, Prettier, TypeScript checks |
| Hosting | Platform supporting Next.js (preview + production) |
| Monitoring | Error monitoring + privacy-conscious analytics |
| CI/CD | GitHub Actions or host-native checks |

Avoid by default: separate Express API, database, Redis, Kubernetes, microservices, elaborate state management, headless CMS.

### 5.1 Initialize

```bash
node --version
npm --version
npx create-next-app@latest animephiliac \
  --typescript --eslint --tailwind --app --src-dir --import-alias "@/*"
cd animephiliac
```

Review generated versions, commit the lockfile.

### 5.2 Structure

```text
public/            images/ projects/ team/ icons/ og/
src/app/
  (site)/          page.tsx, about/, capabilities/, projects/, projects/[slug]/,
                   research/, research/[slug]/, team/, team/[slug]/, contact/
  api/contact/     route.ts
  privacy/         page.tsx
  robots.ts  sitemap.ts  layout.tsx  not-found.tsx  globals.css
src/components/    layout/ navigation/ home/ projects/ research/ team/ forms/ ui/
src/content/       projects/ research/ team/
src/lib/           content.ts schemas.ts metadata.ts email.ts utils.ts
src/types/
tests/             unit/ component/ e2e/
.env.example  .gitignore  .nvmrc  eslint.config.mjs  next.config.ts
package.json  package-lock.json  README.md
```

Server Components by default; Client Components only where browser state/events are needed.

### 5.3 Scripts

`dev`, `build`, `start`, `lint` (eslint .), `typecheck` (tsc --noEmit), `test` (vitest run), `test:e2e` (playwright test), `format` / `format:check` (prettier). Install and configure each tool before relying on it.

---

## 6. Build phases (in order)

- **Phase 0 — Validate scope.** Confirm meaning/pronunciation of the name, test audience inference, check domain/handle/trademark, confirm org description, agree first-release goals. Exit: one-sentence positioning without overclaiming.
- **Phase 1 — Content inventory.** One record per project/paper/simulator/article/contributor; collect summary, problem, status, contributions, tech, screenshots, evidence, limitations, links, permissions. Rank by relevance, evidence, demonstrability, originality, readiness; feature top 3–5.
- **Phase 2 — UX/visual design.** Mobile and desktop wireframes; homepage + one project detail first; tokens/typography; nav, cards, badges, filters, buttons, forms, footer; empty/loading/error/success states; review with one person per audience. Exit: visitor can identify org, work, and contact path unaided.
- **Phase 3 — Foundation.** Init Next.js/TS/lint/format; global metadata, fonts, CSS tokens; header, mobile nav, footer; accessible buttons/cards/badges/containers/sections; page titles/breadcrumbs; image handling and local fonts. Deliver: responsive shell with placeholders.
- **Phase 4 — Content library.** Typed validated content as above; build-time Zod; stable slugs; safe links.
- **Phase 5 — Pages.** Homepage → projects index + filters → project detail → capabilities → research index/detail → team index/profiles → about → contact → privacy/404. Static generation where practical; lightweight accessible filtering; no client fetching for static content.
- **Phase 6 — Contact workflow.** Fields: name, work email, organization (optional), enquiry type (recruitment / industrial / research / collaboration / other), message, consent where required. Server-side Zod validation, rate limiting, bot protection, length limits, safe rendering, server-side email, keys in env vars, clear success/error, fallback contact method. Never rely on client validation alone.
- **Phase 7 — SEO/a11y/performance.** Unique title/description per route, canonical URLs, OG images, sitemap/robots, descriptive headings/links, accurate structured data only, no fake reviews/awards/facts, previews unindexed. WCAG 2.2 AA: keyboard, visible focus, semantic landmarks, form labels/errors, contrast, screen-reader names, reduced motion, captions. Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; optimized/sized WebP images, responsive sizes, minimal client JS, lazy below-fold media, reserved dimensions, caching/static rendering, test on mid-range mobile.
- **Phase 8 — Security/privacy.** Update dependencies, commit lockfile, secrets only in env vars, no secrets in `NEXT_PUBLIC_*`, validate/rate-limit forms, HTTPS, secure headers + considered CSP, restrict embeds/third-party scripts, minimize analytics, publish privacy notice, backups, least privilege. Security demos use isolated authorized environments and synthetic data; label simulations.
- **Phase 9 — Testing/review.** Typecheck, lint/format, unit tests (content/utilities), component tests (nav/filters/forms), Playwright for key journeys, production build, broken links, axe-based a11y. Manual: iOS/Android viewports, keyboard, screen reader, contact success/validation/failure, all links/media, image rights and permissions, verify every claim/metric/role. Journeys: recruiter→project→profile→CV/contact; customer→capability→evidence→enquiry; researcher→publication→contact; contributor→team→enquiry.
- **Phase 10 — Deploy/launch.** Domain, DNS, HTTPS, production env vars, verified email sending, analytics after privacy review, error monitoring, production metadata/social previews, sitemap/robots, build + smoke tests, forms reach inbox, backups/repo access. Deliverables: public site, repo + README, content editing guide, deployment notes, known limitations, named owners.

---

## 7. Asset pipeline

- Source artwork is the PNGs in `temp_data/` (logo board + 5 concept images).
- Convert to **good-quality WebP** for the web; keep originals untouched.
- Generate responsive sizes; reserve dimensions to avoid layout shift; lazy-load below-fold media; meaningful alt text.
- Prioritise real interfaces, architecture diagrams, simulator captures, and research figures over decorative imagery.
- Use the emblem to derive supporting graphics; redraw the selected logo as a production SVG.

---

## 8. Git & collaboration

- Branches: `main` (production-ready), `feat/<short-name>`, `fix/<short-name>`, `content/<short-name>`.
- PRs: explain the change and why; screenshots for visual changes; pass lint/typecheck/tests/build; peer review for important changes; a11y + responsive checks for UI; confirm no secrets/private data.
- Protected `main`, required checks, MFA; no shared personal credentials. Push with the SSH-key command in §1.
- Roles: product/content owner (claims and public content), design owner (consistency/a11y), frontend owner (architecture/components), technical reviewers (project results/security claims). One person may hold several; make ownership explicit.

---

## 9. Launch acceptance checklist

- [ ] First screen clearly explains ANIMEPHILIAC.
- [ ] Maturity represented honestly; completed/prototype/research distinguished.
- [ ] Homepage highlights the strongest 3–5 projects; each has a useful case-study page.
- [ ] Individual contributions credited accurately; publication labels correct.
- [ ] Contact paths exist for recruitment, business, research; form validated, protected, tested.
- [ ] Mobile nav/layouts work; keyboard and screen-reader basics tested.
- [ ] SEO metadata, sitemap, social previews configured.
- [ ] Images optimized (WebP), correctly sized, alt text present.
- [ ] No secrets, private data, or unauthorized material published.
- [ ] Production build and automated tests pass; domain, HTTPS, monitoring, backups configured.
- [ ] At least one person outside the build team reviewed the site.

**Definition of success:** a visitor can understand what ANIMEPHILIAC is building, find concrete engineering evidence, tell experimental from completed work, see who contributed, connect it to industrial AI/security, and contact the right person in a few clicks. Build a credible engineering collective first; let the quality of projects, research, demonstrations, and people earn the right to become a technology company.

**Suggested four-week pace:** Week 1 brand/content inventory/wireframes; Week 2 design system + Next.js foundation; Week 3 projects/research/team/capabilities/contact; Week 4 a11y/SEO/security/testing/deployment. Do not rush content verification — a smaller credible portfolio beats a large one full of vague claims.
