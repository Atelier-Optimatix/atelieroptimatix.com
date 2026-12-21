# [Atelier Optimatix](https://atelieroptimatix.com)

Marketing site for Atelier Optimatix, a software studio building for education, hospitality and industry. Built with [Astro](https://astro.build), [Tailwind](https://tailwindcss.com/), [AlpineJS](https://alpinejs.dev/) and [GSAP](https://gsap.com/), and originally forked from the open-source [Mizar](https://github.com/majesticooss/mizar) template.

## 🧪 Development

1. `yarn install` <small>(or `bun install`)</small>
2. `yarn dev` <small>(or `bun run dev`)</small>
3. `yarn build` produces the static site in `dist/`

## ✅ Features

- Three locales: English (default, no URL prefix), Spanish (`/es`) and Malay (`/ms`). Italian from the template was removed.
- Blog, "Selected Work" case studies and legal pages, all as Markdoc content per locale.
- CMS for editing content via Keystatic (dev only, see below)
- PWA via vite-pwa
- RSS feed, sitemap, robots.txt and generated Open Graph images

## 🖥️ Pages and UI

| Page | Notes |
| --- | --- |
| Home | Hero, Services (education / hospitality / industry), Selected Work, latest blog posts |
| About | About section plus the interactive **Team** section (see below) |
| Work | Case studies: EduConnect, Simmering ERP, Dues Automata |
| Blog | Posts on edutech, industrial software and restaurant ERP |
| Contact | Contact form with spam protection (see below) |
| EduConnect | Product landing page (`/educonnect`) and description (`/educonnect-description`) with an animated reel |
| Legal | Privacy policy, Kinder Care privacy policy, terms and conditions, refund, cancellation and payment disclaimer pages, linked from the footer |

Navigation is Home, About, Work, Blog, Contact. Legal pages live in the footer only.

### Team section

`src/components/sections/Team.astro` renders the About-page team as a group illustration with a per-person silhouette reveal and glow on hover. Members are declared in `about.mdoc` through the `Team` Markdoc tag (`title`, `subtitle`, `members`), and their portraits are in `src/assets/pages/about/team/`. The hover geometry for each person is keyed by name at the top of the component, so re-tune it there if the group photo changes.

## 📬 Contact form and spam protection

`src/components/sections/Contact.astro` posts to the Intelligence Atelier public contact endpoint (`https://cia.atelieroptimatix.com/api/v1/public/atelieroptimatix/contact`). The endpoint resolves its API key server-side, so no secret ships with the site.

Each submission carries three anti-spam signals for the server to check:

- **Honeypot**: a hidden `website` field that people never fill. Reject if it is non-empty.
- **Timing**: `elapsedMs`, the time since the form loaded. Reject if implausibly small.
- **Cloudflare Turnstile**: optional. Set `PUBLIC_TURNSTILE_SITE_KEY` (a public site key) in `.env` to render the widget. The token is sent as `turnstileToken` and must be verified with Cloudflare's siteverify call. If the key is unset, only the honeypot and timing checks apply.

## ✍️ Admin dashboard

Edit content at `/keystatic` while running `yarn dev`. Keystatic uses local storage (it writes straight to files), so it is only enabled in dev, and the production build is plain static output. `/admin` redirects to `/keystatic`. Docs: [keystatic.com/docs](https://keystatic.com/docs/introduction)

## 📁 Structure

- `src/content/{pages,posts,works,authors,global}/<locale>/`: content per locale
- `src/components/sections/`: page sections used as Markdoc tags (registered in `markdoc.config.ts`)
- `src/pages/`: routes, with `es/` and `ms/` mirroring the default locale
- `site.config.ts`: site URL, title and locales

## 🚀 Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds on every push to `main` and deploys to GitHub Pages at [atelieroptimatix.com](https://atelieroptimatix.com). Workflows run on Blacksmith runners.

---

<p align="right"><a href="https://majestico.co" target="_blank">Template by majestico.co</a></p>
