# Project Scale: info session landing page

The student page for Project Scale: the offer, what's included, the first 15
days, and the info-session booking form. Everything the page shows is in this
repo. Each booking is posted from the visitor's browser to the CRM, which only
receives it; there is no server.

## What is where

| Path | |
|---|---|
| `site-settings.json` | What the page offers: year choices, links, pictures. The same on every branch |
| `environment.json` | Where this branch's page sends bookings and asks for session availability: CRM address, Turnstile key, GA4 ID, availability URL. One per branch |
| `index.html`, `assets/` | The built page, served as-is by GitHub Pages |
| `source/` | The page's source (React + Vite + Tailwind), refreshed with each release |
| `HANDOVER.md` | Hosting, Content Security Policy and the booking post |

Sessions run Monday to Friday at 5:00 PM India time; the schedule is `source/src/schedule.json`, built into the page. Both settings files are read when the page loads: edit, push, and the change
is live on the next page load, with no build.

### `site-settings.json`

| Setting | |
|---|---|
| `years` | The year-of-study choices |
| `activateUrl` | Where **Activate now** goes. Empty hides the button |
| `coursesUrl`, `foundationCourseUrl` | The course links on the page |
| `liveProjectsUrl` | Month 2's live projects link. Empty shows "Project link: Coming Soon" |
| `logo`, `heroImage`, `heroImageAlt`, `appIcons` | Replace the built-in logo, banner picture and app icons with files next to `index.html`. Empty uses the built-in ones |

### `environment.json`

| Setting | |
|---|---|
| `crmFormUrl` | Where bookings are sent |
| `turnstileSiteKey` | Cloudflare Turnstile site key. Empty shows no check |
| `ga4MeasurementId` | Google Analytics 4 measurement ID. Empty loads no analytics |
| `availabilityUrl` | The calendar web app the page asks which sessions are full; the form lists the next three with a seat. Empty lists the next three without asking |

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
