# Project Scale: info session landing page

The student page for Project Scale: the offer, what's included, the first 15
days, and the info-session booking form. Everything the page shows is in this
repo. Each booking is posted from the visitor's browser to the CRM, which only
receives it; there is no server.

## What is where

| Path | |
|---|---|
| `site-settings.json` | Slots, year choices, links and keys. Edit and push: live on the next page load, no build |
| `index.html`, `assets/` | The built page, served as-is by GitHub Pages |
| `source/` | The page's source (React + Vite + Tailwind) |
| `HANDOVER.md` | Hosting, Content Security Policy and the booking post |

## Settings: `site-settings.json`

| Setting | |
|---|---|
| `sessions` | The info-session slots offered, in order, exactly as they should read |
| `years` | The year-of-study choices |
| `crmFormUrl` | Where bookings are sent |
| `turnstileSiteKey` | Cloudflare Turnstile site key. Empty shows no check |
| `activateUrl` | Where **Activate now** goes. Empty hides the button |
| `ga4MeasurementId` | Google Analytics 4 measurement ID. Empty loads no analytics |
| `coursesUrl`, `foundationCourseUrl` | The course links on the page |

## Changing the page

Text is in `source/src/content.ts`; layout in `source/src/App.tsx`. Then, with
Node 20 or later:

```
cd source
npm ci
npm run release
```

This builds and replaces `index.html` and `assets/` at the repo root (it does
not touch `site-settings.json`). Commit both `source/` and the root files.

For a local preview, copy `site-settings.json` into `source/` and run
`npm run dev` there.
