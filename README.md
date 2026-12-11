# ANIMEPHILIAC

Website for ANIMEPHILIAC — an emerging engineering collective exploring and
building intelligent AI agents and secure autonomous systems for real-world
industrial challenges.

**Tagline:** Intelligence engineered. Security built in.

## Stack

- Next.js (App Router) + React
- TypeScript (strict)
- Tailwind CSS with design tokens
- Zod for content and form validation
- Lucide icons
- CSS-first motion with `prefers-reduced-motion` support

## Local development

Requires the Node.js LTS version in `.nvmrc` (currently Node 24).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # start the dev server
npm run build      # production build
npm run start      # run the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Environment

Copy `.env.example` to `.env.local` and set the values you need:

- `NEXT_PUBLIC_SITE_URL` — public URL used for metadata, sitemap and robots.
- `RESEND_API_KEY` — optional transactional email key.
- `CONTACT_TO`, `CONTACT_FROM` — contact delivery addresses.

Without a provider key, the contact endpoint validates and accepts the
request but does not send email. Never expose server keys in `NEXT_PUBLIC_*`.

## Content

Content lives in `src/content/` and is validated with Zod at build time via
`src/lib/content.ts`. Design tokens and the content model are described in
[`INSTRUCTIONS.md`](./INSTRUCTIONS.md).

The shipped project, research and team entries are **provisional seed
content** written at the maturity level they claim. Replace or extend them
only with verified evidence, agreed contributor credit and publication
permission before promoting the site publicly.

## Project structure

```text
src/app/          routes, metadata, sitemap, robots, contact API
src/components/   layout, navigation, cards, form and UI primitives
src/content/      projects, research, team and capability records
src/lib/          validation, content loading, metadata and utilities
src/types/        shared content types
```

## Run as a service

`run_service.sh` installs dependencies if needed, rebuilds when the source is
newer than the last build, and starts the production server:

```bash
./run_service.sh                 # production on 0.0.0.0:3000
./run_service.sh --port 8080     # custom port
./run_service.sh --host 127.0.0.1
./run_service.sh --dev           # development server
./run_service.sh --build         # force a production rebuild
```

Environment overrides: `PORT`, `HOST`, `SKIP_INSTALL=1`. It uses whichever
`node`/`npm` is on `PATH` (Node 24 per `.nvmrc`). Next.js loads `.env.local`
itself. The script `exec`s the server, so it works well under systemd or a
process manager.

## Deployment

1. Set the environment variables from `.env.example` in the host.
2. Run `npm run build` and deploy with your Next.js-compatible host.
3. Verify the contact form reaches the correct inbox.
4. Confirm `sitemap.xml`, `robots.txt` and social metadata use the production URL.

## Source material

The original brand and build briefs are in `temp_data/`. This repository
follows [`INSTRUCTIONS.md`](./INSTRUCTIONS.md), which distils them.
