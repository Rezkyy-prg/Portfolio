# rez — portfolio

a monochrome, square-cornered portfolio. one page, one smooth-scroll engine,
one sqlite file. brutalist type at display size, editorial margins, and a pixel
language for every seam.

```
next 15 · react 19 · gsap · locomotive scroll 4.1.4 · sqlite + drizzle · sharp
```

## run it

first deployment: follow [`DEPLOY.md`](./DEPLOY.md).


```bash
npm install
npm run db:seed     # writes data/portfolio.db with sample guestbook entries
npm run dev         # http://localhost:3000
```

production:

```bash
npm run build
npm start
```

## env

`.env.local` (already committed for local work, replace before deploying):

```
DATABASE_URL=file:./data/portfolio.db
ADMIN_TOKEN=change-me-before-deploying
# optional: turns on an http basic-auth prompt for /admin and /api/admin/*
ADMIN_PASSWORD=
```

`ADMIN_TOKEN` is the password for `/admin`. `/admin` is not linked from the site and is
kept out of `robots.txt`; set `ADMIN_PASSWORD` on the host to also put a basic-auth
prompt in front of it. guestbook entries land as `pending`
and only render on the words wall after you publish them there.

### remote database (turso / sqld)

The local sqlite file is fine for development but it dies with the machine. For a
deployed site point the app at a libsql database instead:

```bash
# once, with the turso cli (or copy the url + token from the turso dashboard)
turso db create rez-portfolio
turso db show rez-portfolio --url            # libsql://rez-portfolio-<you>.turso.io
turso db tokens create rez-portfolio         # the auth token
```

then put both values in `.env.local` (and in the hosting environment):

```
DATABASE_URL=libsql://rez-portfolio-<you>.turso.io
DATABASE_AUTH_TOKEN=<token>
```

`TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` are accepted as aliases, so a host that
injects those names works without renaming anything. Then:

```bash
npm run db:push:remote   # create the table + index remotely
npm run db:copy          # copy the rows you already have up (keeps ids + status)
npm run db:status        # local vs remote counts
```

`npm run db:pull` brings remote rows back down into `./data` for offline work.
The table is also created automatically on first request (`ensureSchema`), so
`db:push:remote` is only needed for a brand-new empty database.

## what lives where

| path | what it is |
| --- | --- |
| `lib/content.ts` | the english copy: hero, projects (each with `categories`), experience, skills, certificates, stats |
| `lib/i18n.ts` | interface strings + indonesian copy, both languages in one file |
| `lib/settings.tsx` | theme + language state, persisted in localStorage, applied to `<html>` |
| `app/certificates` | the certificate wall: six scans, each opening a sheet with issuer, date and coverage |
| `app/works` | the project index: search by name, stack or year, filter by web / game / mobile / ui/ux |
| `app/works/[slug]` | four case studies (background, process, features, demo or links), one per project |
| `lib/cases.ts` | the long-form copy for those four pages |
| `lib/github.ts` | profile + repo fetch with a cached fallback so the hero card never empties |
| `lib/scroll.tsx` | the only scroll engine (locomotive), plus the frame subscription every scroll effect uses |
| `components/` | one file per surface: hero, drawers, skills rail, words, footer, dino, settings |
| `lib/schema.ts`, `lib/db.ts` | drizzle schema, libsql client, idempotent table bootstrap |
| `app/api/testimonials` | public read (approved only) + submit with honeypot and a per-ip limit |
| `app/api/admin/testimonials` | token-gated list and status changes |
| `app/admin` | the moderation screen (unlinked, `noindex`, optional basic-auth gate) |
| `styles/*.css` | design tokens, nav, hero, sections, panels, footer — imported by `app/globals.css` |
| `scripts/build-nerd-font.mjs` | subsets Symbols Nerd Font (2.4 mb) down to 46 glyphs (4 kb) |
| `scripts/optimize.mjs` | converts any jpg/jpeg/png in `public/img` to webp (max 1400 px) and moves the original to `images/` |
| `scripts/shot.mjs`, `scripts/check.mjs` | local chrome checks: screenshots, console errors, push state, no-js |

## the design rules this site keeps

- no rounded corners, anywhere (`border-radius: 0` on everything)
- no gradients: depth is a solid offset shadow, texture is ordered dither
- monochrome only
- lowercase copy at every level, including the nav
- one smooth-scroll engine: locomotive. gsap drives everything else and reads
  scroll through `useScrollFrame`, so no two systems fight over the same property
- all scroll-linked reveals are intersection-observer based, so nothing can be
  left invisible if the scroll engine fails to boot
- `prefers-reduced-motion` disables the smooth engine, the hero field animation
  and the reveals; the page renders complete without javascript

## easter eggs

1. hover (or focus) the hero headline
2. the konami code inverts the whole shell
3. the dino in the footer is playable — space or tap to jump, best score in localStorage

## deploy notes

works on any node host (vercel, railway, fly, a vps). before the first deploy:

1. `DATABASE_URL` + `DATABASE_AUTH_TOKEN` point at the turso database
   (a `file:` url only lives on the machine that created it)
2. `ADMIN_TOKEN` set to something long — there is no default password any more,
   so a missing value simply locks `/admin`
3. optionally `ADMIN_PASSWORD` for the basic-auth prompt in front of `/admin`

the build ignores `images/` (originals) and only ships `public/`.

### changing things after it is live

the repo is the source of truth: edit a file, push, the host rebuilds. nothing is
compiled into an opaque bundle you have to unpack first.

| what you want to change | file | needs a redeploy |
| --- | --- | --- |
| hero copy, projects, skills, stats | `lib/content.ts` | yes |
| any interface string, english or indonesian | `lib/i18n.ts`, `lib/i18n.id.ts` | yes |
| the four long case studies | `lib/cases.ts`, `lib/cases.id.ts` | yes |
| project categories on /works | `categories` in `lib/content.ts` | yes |
| certificate records | `certificates` in `lib/content.ts` (+ `idCertificates`) | yes |
| layout, colours, spacing | `styles/*.css` | yes |
| a new page or component | `app/`, `components/` | yes |
| guestbook entries | `/admin` (no code, no deploy) | no |
| theme + language | visitor's own settings, per browser | no |
| secrets, admin password, database url | host dashboard env vars | restart only |

pushing a commit is usually enough: vercel and railway rebuild on push. on a vps
run `git pull && npm ci && npm run build && pm2 restart <name>` (or whatever
supervises the process).

two things that are *not* a code change: publishing or hiding a guest entry
(`/admin`), and changing `ADMIN_TOKEN` / `ADMIN_PASSWORD` / database credentials
(host env). neither touches the build.

## placeholder data to replace

- `experience[]` — school, council, competition entries are written as plausible
  samples, not verified facts
- guestbook entries: the seed is empty on purpose — publish real ones from `/admin`
- `stats[]` in `lib/content.ts` (certificate count and friends)
- project copy describes the four public repos; swap in live links when they ship
- certificate titles/issuers are entered; drop your own scans in `public/img` and run `node scripts/optimize.mjs`
- the about portrait is `public/img/profile.webp` — cropped 9:16 from
  `images/profile.jpeg`, draggable inside the frame. swap the file to change it

## settings

the gear in the nav (and in the bar of every subpage) opens a small panel:

- **theme** — dark or light. the choice is stored in `localStorage` as `rez.theme` and
  applied as `<html data-theme="light">`; `styles/settings.css` holds the light token
  overrides and the handful of surfaces that were pinned to near-black.
- **language** — english or indonesian. stored as `rez.lang`, sets `<html lang>`, and
  swaps every string on the home page, the certificates page and the shared chrome.
  certificate records and the four long-form case studies stay in english; the case
  pages show a note when indonesian is on.

## credits

type: JetBrains Mono (ofl). icons: a 46 glyph subset of Symbols Nerd Font Mono
(mit/ofl), built locally by `scripts/build-nerd-font.mjs`. photography: generated
for this project, stored in `public/img`, converted to webp.
