# Project Scale: info session landing page

The student page for Project Scale: the offer, what's included, the first 15
days, and the info-session booking form. Everything the page shows is in this
repo. Each booking is posted from the visitor's browser to the CRM, which only
receives it; there is no server.

## What is where

| Path | |
|---|---|
| `site-settings.json` | What the page offers: slots, year choices, links. The same on every branch |
| `environment.json` | Where this branch's page sends bookings: CRM address, Turnstile key, GA4 ID. One per branch |
| `index.html`, `assets/` | The built page, served as-is by GitHub Pages |
| `source/` | The page's source (React + Vite + Tailwind) |
| `HANDOVER.md` | Hosting, Content Security Policy and the booking post |

Both settings files are read when the page loads: edit, push, and the change
is live on the next page load, with no build.

### `site-settings.json`

| Setting | |
|---|---|
| `sessions` | The info-session slots offered, in order, exactly as they should read |
| `years` | The year-of-study choices |
| `activateUrl` | Where **Activate now** goes. Empty hides the button |
| `coursesUrl`, `foundationCourseUrl` | The course links on the page |

### `environment.json`

| Setting | |
|---|---|
| `crmFormUrl` | Where bookings are sent |
| `turnstileSiteKey` | Cloudflare Turnstile site key. Empty shows no check |
| `ga4MeasurementId` | Google Analytics 4 measurement ID. Empty loads no analytics |

## Branches

| Branch | `environment.json` points at |
|---|---|
| `dev` | The CRM test environment |
| `main` | The live CRM. GitHub Pages publishes this branch |

Make changes on `dev`, then merge `dev` into `main`. Each branch keeps its own
`environment.json`: change it only on its own branch, never as part of a
merge. A command-line merge keeps it automatically once a clone has run
`git config merge.ours.driver true` (see `.gitattributes`).

## Changing the page

Text is in `source/src/content.ts`; layout in `source/src/App.tsx`. Then, with
Node 20 or later:

```
cd source
npm ci
npm run release
```

This builds and replaces `index.html` and `assets/` at the repo root (it does
not touch the settings files). Commit both `source/` and the root files.

For a local preview, copy `site-settings.json` and `environment.json` into
`source/` and run `npm run dev` there.
