# ANIMEPHILIAC --- Website Build Workflow

## Node.js implementation plan \| 2026

**Project type:** Collaborative AI engineering collective / emerging
technology venture\
**Brand:** ANIMEPHILIAC\
**Initial positioning:** An emerging engineering collective building
intelligent AI agents and secure autonomous systems for real-world
industrial applications.\
**Primary audiences:** Employers, industrial customers, research
partners, technical collaborators and prospective team members.

> **Brand note:** "ANIMEPHILIAC" may initially be read as an
> anime/fandom brand rather than an industrial AI and cybersecurity
> organization. Keep the name as requested, but validate it with target
> customers before investing heavily in identity work. Check domain,
> company-name and trademark availability in relevant markets. Do not
> imply that the organization is incorporated, certified, has customers,
> or offers production-grade services unless those claims are true.

------------------------------------------------------------------------

# 1. Product goals and success criteria

## 1.1 What the website must achieve

1.  Explain in under 10 seconds what ANIMEPHILIAC builds and for whom.
2.  Prove capability through projects, technical case studies, research
    and working demonstrations.
3.  Separate completed work from prototypes, experiments, research and
    proposed services.
4.  Make it easy for employers, customers and research partners to take
    the next step.
5.  Allow new contributors to join without changing the brand or
    rebuilding the site.
6.  Be fast, accessible, secure, mobile-first and maintainable.

## 1.2 Primary conversion paths

  -----------------------------------------------------------------------
  Audience                Evidence they need      Main action
  ----------------------- ----------------------- -----------------------
  Recruiters              People, individual      Contact a contributor
                          contributions, skills,  
                          CVs, project evidence   

  Industrial customers    Problem understanding,  Discuss an application
                          demos, scope,           
                          limitations, outcomes   

  Research partners       Papers, methods,        Propose collaboration
                          experiments,            
                          reproducibility         

  Technical collaborators Roadmap, code           Join the collective
                          repositories, team      
                          culture, contribution   
                          process                 
  -----------------------------------------------------------------------

## 1.3 Non-goals for the first release

-   Do not build a complex SaaS platform or customer portal.
-   Do not add an AI chatbot merely for visual novelty.
-   Do not expose internal tools, credentials, private datasets or
    customer information.
-   Do not claim autonomous security response or guaranteed threat
    prevention without validated evidence.
-   Do not build a CMS, authentication system or database until there is
    a real editorial or product requirement.

------------------------------------------------------------------------

# 2. Recommended information architecture

## 2.1 Main navigation

-   **Home**
-   **Capabilities**
-   **Projects**
-   **Research**
-   **Team**
-   **About**
-   **Contact**

Keep the main navigation short. Put the CVs, GitHub organization,
LinkedIn and detailed project filters in relevant pages rather than
overcrowding the menu.

## 2.2 Sitemap

``` text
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

Only create a detail page when there is enough real content to make it
useful. Avoid empty category pages.

## 2.3 Homepage section order

1.  **Hero:** one clear positioning statement, supporting sentence and
    two calls to action.
2.  **Proof strip:** selected project count, published research, working
    demos or other verifiable indicators. Omit empty or inflated
    metrics.
3.  **Featured work:** three strong projects with status labels.
4.  **Capabilities:** Build / Secure / Apply.
5.  **Selected demonstration:** a short video, safe interactive demo or
    architecture walkthrough.
6.  **Research and insights:** selected papers, articles and
    experiments.
7.  **People:** contributors and their actual roles.
8.  **Collaboration CTA:** customer, research and contributor routes.
9.  **Footer:** contact, social links, repositories, legal pages and
    copyright.

The homepage should summarize. Detailed technical evidence belongs on
individual project pages.

------------------------------------------------------------------------

# 3. Brand and content principles

## 3.1 Positioning draft

**Headline:**\
**Intelligence engineered. Security built in.**

**Supporting copy:**\
ANIMEPHILIAC is an emerging engineering collective exploring and
building intelligent AI agents and secure autonomous systems for
real-world industrial challenges.

**Primary CTA:** Explore our work\
**Secondary CTA:** Start a conversation

Use "exploring," "prototyping," "developing" and "evaluating" where
those words accurately describe the current stage. Upgrade to
"delivering" or "providing" only when there is evidence and operational
capability.

## 3.2 Three capability pillars

### BUILD

-   AI agents and tool-using systems
-   Multi-agent workflows
-   Retrieval-augmented generation (RAG)
-   Workflow automation
-   Industrial software prototypes

### SECURE

-   AI application and agent threat modelling
-   Secure tool and API permissions
-   Prompt-injection resilience testing
-   Data protection and secrets handling
-   Logging, monitoring and human approval
-   Defensive cybersecurity experiments

### APPLY

-   Industrial monitoring and decision support
-   Anomaly detection prototypes
-   Predictive maintenance research
-   Security operations assistance
-   Simulation and digital experimentation

Do not present a topic as a service merely because a team member has
studied it. Show the evidence and maturity level.

## 3.3 Project maturity labels

Use consistent labels across the site:

-   **Completed** --- work is finished and the stated result can be
    demonstrated.
-   **Prototype** --- a working proof of concept; not necessarily
    production-ready.
-   **In progress** --- active development.
-   **Research** --- investigation or experimental work.
-   **Planned** --- an intention, not a completed capability.

Every project should also state whether it is an individual or team
project and identify each contributor's actual contribution.

## 3.4 Project case-study template

Every featured project should include:

1.  Title, short summary, category and status.
2.  Problem and intended users.
3.  Objectives and constraints.
4.  What was built and what was not built.
5.  Architecture diagram and data flow.
6.  Individual and team contributions.
7.  Technology stack and versions where relevant.
8.  Demo, screenshots or short walkthrough.
9.  Evaluation method, test conditions and measured results.
10. Security, privacy and safety considerations.
11. Limitations and known failure modes.
12. What was learned and next steps.
13. Repository, paper or contact link, where public and safe.

For AI-agent projects, additionally document: - Agent roles and
boundaries. - Tools available to the agent. - Permission model and
least-privilege controls. - Human approval points. - Data sources and
retention. - Evaluation dataset and test methodology. - Prompt-injection
and tool-abuse testing. - Logging and audit approach. - Failure handling
and rollback strategy.

Never publish secrets, exploit instructions that enable harm, private
data, undisclosed vulnerabilities or sensitive customer architecture.

------------------------------------------------------------------------

# 4. Recommended 2026 technology stack

Use a modern, TypeScript-first Node.js stack. Choose boring,
well-supported tools over a complicated stack.

  -----------------------------------------------------------------------
  Layer                   Recommendation          Reason
  ----------------------- ----------------------- -----------------------
  Runtime                 Current Node.js LTS,    Stability and security
                          pinned in `.nvmrc` or   updates
                          equivalent              

  Language                TypeScript with strict  Safer refactoring and
                          mode                    clearer data contracts

  Web framework           Next.js App Router      React framework with
                                                  routing, server
                                                  rendering and static
                                                  generation

  UI                      React                   Component-based
                                                  interface

  Styling                 Tailwind CSS plus       Consistent responsive
                          design tokens           styling

  Components              Accessible primitives   Avoid rebuilding
                          such as Radix UI,       complex interaction
                          selectively             patterns

  Icons                   Lucide                  Consistent icon set

  Animation               CSS transitions first;  Reduced bundle and
                          Motion only where       motion restraint
                          useful                  

  Content                 MDX or typed local      Version-controlled,
                          content files for v1    reviewable content

  Validation              Zod                     Validate content and
                                                  form input

  Forms                   Server-side             Avoid exposing secrets
                          route/action with       in the browser
                          schema validation and   
                          spam protection         

  Email                   A transactional email   Reliable enquiry
                          provider via            delivery
                          server-side integration 

  Tests                   Vitest, React Testing   Unit, component and
                          Library, Playwright     end-to-end coverage

  Quality                 ESLint, Prettier,       Consistent code and
                          TypeScript checks       early error detection

  Hosting                 A platform supporting   Preview and production
                          Next.js deployments     deployment

  Monitoring              Error monitoring and    Diagnose issues and
                          privacy-conscious       measure useful outcomes
                          analytics               

  CI/CD                   GitHub Actions or       Repeatable quality
                          host-native checks      gates
  -----------------------------------------------------------------------

**Version policy:** At project kickoff, select the current supported
Node.js LTS and compatible stable framework/package versions. Pin
versions in the lockfile; do not blindly use `latest` in production.
Review framework release notes and security advisories before upgrades.

**Avoid by default:** a separate Express API, a database, Redis,
Kubernetes, microservices, elaborate state management and a headless
CMS. Add them only when a real requirement justifies the operational
cost.

------------------------------------------------------------------------

# 5. Repository setup

## 5.1 Create the project

``` bash
# Install and activate the current Node.js LTS using your preferred version manager.
node --version
npm --version

npx create-next-app@latest animephiliac \
  --typescript \
  --eslint \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd animephiliac
```

Review the generated project and confirm the selected Next.js, React,
TypeScript and Tailwind versions. Commit the package lockfile.

## 5.2 Suggested repository structure

``` text
animephiliac/
├── public/
│   ├── images/
│   ├── projects/
│   ├── team/
│   ├── icons/
│   └── og/
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── capabilities/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── projects/[slug]/page.tsx
│   │   │   ├── research/page.tsx
│   │   │   ├── research/[slug]/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── team/[slug]/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── api/
│   │   │   └── contact/route.ts
│   │   ├── privacy/page.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── home/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── team/
│   │   ├── forms/
│   │   └── ui/
│   ├── content/
│   │   ├── projects/
│   │   ├── research/
│   │   └── team/
│   ├── lib/
│   │   ├── content.ts
│   │   ├── schemas.ts
│   │   ├── metadata.ts
│   │   ├── email.ts
│   │   └── utils.ts
│   └── types/
├── tests/
│   ├── unit/
│   ├── component/
│   └── e2e/
├── .env.example
├── .gitignore
├── .nvmrc
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── README.md
```

Keep components small and reusable. Keep content separate from layout.
Use Server Components by default; add Client Components only for
interactivity that needs browser state or event handlers.

## 5.3 Useful scripts

Configure scripts in `package.json` for:

``` json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

Install and configure the corresponding tools before relying on these
scripts. If the framework's current lint integration changes, use its
documented supported workflow.

------------------------------------------------------------------------

# 6. Design system and visual direction

## 6.1 Recommended art direction

Aim for **premium industrial intelligence**, not a generic "AI neon"
template.

Suggested direction: - Deep ink/navy foundation or a restrained light
theme. - One strong accent color, such as electric cyan or teal. -
Neutral surfaces for readable technical content. - Clear typographic
hierarchy. - Real project screenshots and architecture diagrams. -
Restrained motion and purposeful transitions. - Consistent spacing and a
strong grid.

Because the name ANIMEPHILIAC has a strong anime association, do not
automatically use anime characters, manga graphics or Japanese visual
motifs. First decide whether that association is intentional. For an
industrial B2B audience, a restrained engineering identity will usually
communicate the offer more clearly.

## 6.2 Design tokens

Create tokens for: - Brand and semantic colors. - Text and surface
colors. - Spacing scale. - Typography scale. - Content widths. - Border
radii. - Shadows and focus rings. - Motion duration and easing.

Do not scatter arbitrary hex values, spacing values and font sizes
through components.

## 6.3 Typography

-   Use a highly legible sans-serif for body copy.
-   Use a display face only if it remains readable.
-   Keep paragraphs short.
-   Use readable line lengths (roughly 60--75 characters for long-form
    copy).
-   Use fluid type sizing with `clamp()` where appropriate.
-   Avoid tiny text for metadata and project labels.

## 6.4 Responsive behavior

Design and test at: - Small mobile: 320--375 px - Typical mobile:
390--430 px - Tablet: 768 px - Laptop: 1024--1440 px - Large desktop:
1600 px and above

Do not merely shrink the desktop design. Reorder content, simplify
navigation and preserve touch-friendly controls.

## 6.5 Motion and interaction

-   Prefer CSS for simple hover and reveal effects.
-   Avoid scroll hijacking, autoplay audio and excessive parallax.
-   Respect `prefers-reduced-motion`.
-   Ensure animations never block reading or navigation.
-   Keep focus indicators visible.
-   Provide a non-animated fallback.

------------------------------------------------------------------------

# 7. Build workflow: phases and deliverables

## Phase 0 --- Validate the brand and project scope

**Tasks** - Confirm the intended meaning and pronunciation of
ANIMEPHILIAC. - Ask a small number of target recruiters, engineers and
industrial contacts what they infer from the name. - Check domain,
social handle, company-name and trademark availability. - Confirm the
organization is accurately described as a collective, initiative, lab or
company. - Agree on the first-release audience and conversion goals.

**Deliverables** - One-sentence positioning. - Audience and conversion
map. - Brand direction. - Approved sitemap.

**Exit criteria:** The team can explain the organization in one sentence
without overclaiming its current maturity.

## Phase 1 --- Content inventory and evidence collection

Create a spreadsheet or structured content folder with one record per
project, paper, simulator, article and contributor.

For each project, collect: - Title and summary. - Problem addressed. -
Status and date. - Individual/team classification. - Contributors and
precise contributions. - Technologies used. - Screenshots, diagrams and
demo link. - Evidence and test results. - Limitations. - Publication or
repository link. - Permission to publish and any confidentiality
constraints.

Rank work by: 1. Relevance to AI agents, cybersecurity and industrial
applications. 2. Strength of evidence. 3. Demonstrability. 4.
Originality and learning value. 5. Readiness for public release.

Feature the strongest three to five items first. Do not pad the
portfolio with weak or unrelated work.

**Deliverable:** Reviewed content inventory and prioritized launch list.

## Phase 2 --- UX and visual design

**Tasks** - Draw low-fidelity wireframes for mobile and desktop. -
Design the homepage and one project detail page first. - Establish
design tokens and typography. - Design navigation, cards, badges,
filters, buttons, forms and footer. - Create empty, loading, error and
success states. - Review the design with at least one person from each
important audience.

**Deliverables** - Sitemap. - Wireframes. - Responsive design system. -
High-fidelity homepage and project template.

**Exit criteria:** A first-time visitor can identify the organization,
its work and the correct contact path without assistance.

## Phase 3 --- Foundation and shared components

**Tasks** - Initialize Next.js, TypeScript and lint/format tooling. -
Set up global metadata, fonts and CSS tokens. - Build header, mobile
navigation and footer. - Build accessible buttons, cards, badges,
containers and section layouts. - Add a consistent page title and
breadcrumb pattern where useful. - Configure image handling and local
fonts where appropriate.

**Deliverable:** Functional responsive shell with placeholder content.

## Phase 4 --- Content model and project library

Use typed, validated content. For a small v1 site, MDX or local
TypeScript/JSON content is sufficient.

Example project record:

``` ts
export type ProjectStatus =
  | "completed"
  | "prototype"
  | "in-progress"
  | "research"
  | "planned";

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

**Rules** - Validate content at build time with Zod. - Use stable
slugs. - Do not render arbitrary raw HTML from untrusted content. -
Validate external links and allow only expected URL protocols. - Add alt
text to meaningful images. - Keep project status visible on cards and
detail pages.

**Deliverable:** A maintainable content library that can grow without
redesigning the site.

## Phase 5 --- Build the pages

Recommended implementation order:

1.  Homepage.
2.  Projects index with category filters.
3.  Project detail template.
4.  Capabilities page.
5.  Research index and publication detail.
6.  Team index and contributor profiles.
7.  About page.
8.  Contact page.
9.  Privacy and not-found pages.

Use static generation for content pages where practical. Keep
interactive filtering lightweight and accessible. Avoid client-side
fetching when static content is enough.

## Phase 6 --- Contact and collaboration workflow

**Contact form fields** - Name. - Work email. - Organization
(optional). - Enquiry type: recruitment, industrial project, research,
collaboration or other. - Message. - Consent/privacy acknowledgement
where legally required.

**Implementation** - Validate input on the server with Zod. - Apply rate
limiting and bot/spam protection. - Set message length limits. - Escape
or safely render user-provided content. - Send email using a server-side
provider integration. - Keep API keys in environment variables. - Return
a clear success or error state. - Do not expose internal email addresses
or secrets unnecessarily. - Provide a fallback contact method.

Never trust client-side validation alone. Do not log full message bodies
or sensitive personal information unless necessary and disclosed.

## Phase 7 --- SEO, accessibility and performance

### SEO

-   Unique title and description per route.
-   Canonical URLs.
-   Open Graph and social preview images.
-   `sitemap.xml` and `robots.txt`.
-   Descriptive headings and meaningful link text.
-   Structured data only when accurate (for example, Organization,
    Person, Article or CreativeWork).
-   Useful alt text.
-   No fake reviews, ratings, awards or organization facts.
-   Ensure preview deployments are not indexed.

### Accessibility

Target **WCAG 2.2 AA** as the working standard.

Check: - Keyboard-only navigation. - Visible focus. - Semantic headings
and landmarks. - Form labels and understandable errors. - Contrast. -
Screen-reader names for controls. - Reduced-motion support. -
Captions/transcripts for meaningful video. - Accessible mobile
navigation and dialogs.

### Performance

Use Core Web Vitals as a quality target: - LCP: 2.5 seconds or less. -
INP: 200 milliseconds or less. - CLS: 0.1 or less.

Practices: - Optimize and correctly size images. - Prefer modern image
formats. - Use responsive image sizes. - Avoid unnecessary client-side
JavaScript. - Lazy-load below-the-fold media. - Reserve image/video
dimensions to prevent layout shifts. - Use caching and static rendering
where suitable. - Test on mid-range mobile devices and slower networks.

## Phase 8 --- Security and privacy

Even a portfolio site needs basic security discipline.

-   Keep dependencies updated and review advisories.
-   Commit the lockfile.
-   Store secrets only in deployment environment variables.
-   Never expose private keys or tokens in `NEXT_PUBLIC_*` variables.
-   Validate and rate-limit form endpoints.
-   Use HTTPS.
-   Apply secure response headers and a considered Content Security
    Policy.
-   Restrict external embeds and third-party scripts.
-   Minimize analytics and personal-data collection.
-   Publish a clear privacy notice.
-   Back up content and source control.
-   Review dependencies before adding them.
-   Use least privilege for hosting, repositories and team accounts.

For cybersecurity project demonstrations, use isolated, authorized
environments and synthetic data. Clearly label simulations. Do not
expose real customer systems or live attack surfaces.

## Phase 9 --- Testing and review

### Automated checks

-   TypeScript typecheck.
-   Lint and formatting checks.
-   Unit tests for content parsing and utilities.
-   Component tests for navigation, filters and forms.
-   Playwright tests for key visitor journeys.
-   Production build.
-   Broken-link checks.
-   Accessibility automation (for example, axe-based checks).

### Manual checks

-   Test on iOS and Android-sized viewports.
-   Test keyboard navigation.
-   Test with a screen reader where possible.
-   Test contact form success, validation and failure.
-   Test all project links and media.
-   Check image rights and contributor permissions.
-   Verify every claim, metric and role with the relevant contributor.
-   Review privacy and security before public launch.

### Critical end-to-end journeys

1.  Recruiter → featured project → contributor profile → CV/contact.
2.  Industrial visitor → capability → project evidence → enquiry.
3.  Research partner → publication → research contact.
4.  Prospective contributor → team → collaboration enquiry.

## Phase 10 --- Deployment and launch

**Before launch** - Register and configure the approved domain. -
Configure DNS and HTTPS. - Set production environment variables. -
Configure email sending and verify the sending domain. - Add analytics
only after privacy review. - Configure error monitoring. - Set
production metadata and social preview images. - Verify sitemap and
robots rules. - Run production build and smoke tests. - Confirm forms
reach the correct inbox. - Confirm backups and repository access.

**Launch deliverables** - Public website. - GitHub repository and
README. - Content editing guide. - Deployment notes. - Known limitations
list. - Named owners for content, code and enquiries.

------------------------------------------------------------------------

# 8. Git workflow and collaboration rules

Use a shared GitHub organization or repository with role-based access.

## Branches

-   `main` --- production-ready.
-   `feat/<short-name>` --- feature work.
-   `fix/<short-name>` --- bug fixes.
-   `content/<short-name>` --- content-only changes.

## Pull request checklist

Every pull request should: - Explain the change and why it is needed. -
Include screenshots for visual changes. - Pass lint, typecheck, tests
and build. - Be reviewed by at least one other contributor for important
changes. - Include accessibility and responsive checks for UI changes. -
Confirm that no secrets or private information were added.

Use protected main branch rules, required checks and multi-factor
authentication. Do not share personal account credentials.

## Suggested initial roles

-   **Product/content owner:** approves positioning, claims and public
    content.
-   **Design owner:** maintains visual consistency and accessibility.
-   **Frontend owner:** maintains architecture and UI components.
-   **Technical reviewers:** verify project descriptions, results and
    security claims.

One person may hold multiple roles initially. Make ownership explicit.

------------------------------------------------------------------------

# 9. Content governance and trust

Before publishing any item, confirm:

-   The work exists and can be substantiated.
-   The stated status is accurate.
-   Contributors agree with their listed roles.
-   Team members consent to public profiles and photos.
-   The team has permission to publish screenshots, diagrams and code.
-   No confidential, personal or customer data is included.
-   Research publication status is accurate.
-   Performance claims include test conditions and methodology.
-   Demo limitations are clearly stated.

For team projects, describe contributions precisely. Do not imply that
one contributor built the entire system if the work was collaborative.

------------------------------------------------------------------------

# 10. Launch acceptance checklist

The site is ready to launch when:

-   [ ] The first screen clearly explains ANIMEPHILIAC.
-   [ ] The brand's current maturity is represented honestly.
-   [ ] The homepage highlights the strongest three to five projects.
-   [ ] Each featured project has a useful case-study page.
-   [ ] Completed work, prototypes and research are clearly
    distinguished.
-   [ ] Individual contributions are credited accurately.
-   [ ] Research papers and articles have correct publication labels.
-   [ ] Contact paths exist for recruitment, business and research.
-   [ ] Contact form is validated, protected and tested.
-   [ ] Mobile navigation and layouts work.
-   [ ] Keyboard and screen-reader basics are tested.
-   [ ] SEO metadata, sitemap and social previews are configured.
-   [ ] Images are optimized and have appropriate alt text.
-   [ ] No secrets, private data or unauthorized material are published.
-   [ ] Production build and automated tests pass.
-   [ ] Domain, HTTPS, monitoring and backups are configured.
-   [ ] At least one person outside the build team has reviewed the
    site.

------------------------------------------------------------------------

# 11. Suggested four-week delivery plan

This is a practical initial schedule for a small student team. Adjust it
to the number of contributors and the amount of existing project
material.

  -----------------------------------------------------------------------
  Week                    Focus                   Main outputs
  ----------------------- ----------------------- -----------------------
  1                       Brand, audience,        Approved scope,
                          content inventory and   sitemap, prioritized
                          wireframes              content

  2                       Design system, Next.js  Responsive site shell
                          foundation and shared   and visual system
                          components              

  3                       Projects, research,     Complete core pages and
                          team, capabilities and  content
                          contact                 

  4                       Accessibility, SEO,     Launch-ready public
                          security, testing and   website
                          deployment              
  -----------------------------------------------------------------------

Do not rush content verification to meet the calendar. A smaller
portfolio with credible evidence is better than a large portfolio full
of vague claims.

------------------------------------------------------------------------

# 12. Post-launch roadmap

After the first release, prioritize improvements based on actual visitor
behavior and team capacity.

### Iteration 1 --- Improve credibility

-   Add more detailed case studies.
-   Publish technical articles.
-   Add reproducible demonstrations.
-   Improve contributor profiles.

### Iteration 2 --- Improve collaboration

-   Add a contributor onboarding page.
-   Publish contribution guidelines.
-   Link public repositories and issue trackers.
-   Add research collaboration information.

### Iteration 3 --- Validate commercial demand

-   Interview potential industrial users.
-   Identify one narrow, testable problem.
-   Build a proof of concept with measurable evaluation.
-   Publish a case study only after permission and evidence review.
-   Create a separate product or service page when an offer is
    validated.

### Iteration 4 --- Add infrastructure only when needed

Consider a CMS when non-developers regularly publish content. Add a
database or authenticated portal only when the organization has a real
workflow requiring it. Keep the marketing site simple.

------------------------------------------------------------------------

# 13. Definition of success

The first version is successful if a visitor can:

1.  Understand what ANIMEPHILIAC is and what it is trying to build.
2.  Find concrete evidence of engineering work.
3.  Understand what is experimental versus completed.
4.  Identify who contributed to each project.
5.  See how the work relates to industrial AI and cybersecurity.
6.  Contact the right person in a few clicks.

**Final principle:** Build ANIMEPHILIAC as a credible engineering
collective first. Let the quality of its projects, research,
demonstrations and people earn the right to become a technology company.
