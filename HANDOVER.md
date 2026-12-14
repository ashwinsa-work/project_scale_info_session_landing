# Hosting the page

The page is static files and everything it shows comes from this repo. It
has no server: each booking is posted from the visitor's browser to the CRM,
which only receives it.

## Build

Node 20 or later.

```
npm ci
npm run build
```

Serve `dist/` together with `site-settings.json`, from any folder or
sub-path: asset links are relative. Files under `assets/` are fingerprinted and
can be cached for a year.

To publish into a folder that is served as-is (for example the root of a GitHub
Pages branch), run `npm run release -- <folder>`: it builds, then replaces
`index.html` and `assets/` there and leaves `site-settings.json` and `environment.json` alone.

## Settings

Two files sit next to `index.html`. The page reads both each time it loads,
so a change is live without a rebuild. All values are public.

`site-settings.json`: what the page offers. The same on every branch: edit it
on `dev`, then merge to `main`.

| Setting | Value |
|---|---|
| `years` | The year-of-study choices |
| `activateUrl` | Where **Activate now** goes. Empty hides the button |
| `coursesUrl`, `foundationCourseUrl` | The course links on the page |
| `discordUrl`, `whatsappUrl` | The student community links under **Student engagement**. Empty hides that icon; both empty hide the community block |
| `logo` | Replaces the Adobe logo in the header and footer, e.g. `media/adobe-logo.png`. Empty uses the logo built into the page |
| `heroImage`, `heroImageAlt` | Replaces the banner picture, e.g. `media/banner.jpg`, and says what it shows. Empty uses the student picture built into the page |
| `appIcons` | Replaces an app's icon in the Software card, e.g. `"Acrobat": "media/apps/acrobat.svg"`. Empty uses the icon built into the page |

Info sessions run Monday to Friday at 5:00 PM India time from 4 Dec 2026, and
the form lists the next three with a seat, each until it starts. The schedule
is fixed in the page and the calendar (`src/schedule.json`), not in these
files.

Adobe's supplied logo, banner picture and app icons are built into the page
(`src/assets/`), so a release carries them in `assets/`. A replacement set
here goes in a `media/` folder next to `index.html`; a release never replaces
that folder.

The chosen slot and year are saved on the lead as written here.

`environment.json`: where this copy of the page sends bookings. Each branch
keeps its own; it is never merged (`.gitattributes` marks it `merge=ours`).

| Setting | Value |
|---|---|
| `crmFormUrl` | The CRM website form URL bookings are sent to. Empty shows the form as unavailable |
| `turnstileSiteKey` | Cloudflare Turnstile site key. Empty shows no check |
| `ga4MeasurementId` | Google Analytics 4 measurement ID. Empty loads no analytics |
| `availabilityUrl` | The calendar web app URL the page asks which sessions are full. Empty lists sessions without asking |

On the CRM side, the form must list the page's web address exactly as the
browser sends it (scheme and host, for example `https://www.example.com`), and
the Turnstile widget must list the page's hostname. A booking from any other
address is refused.

## Content Security Policy

If the host site sends a CSP, it needs these sources:

| Directive | Sources | For |
|---|---|---|
| `connect-src` | the CRM host | Sending bookings |
| `connect-src` | `https://script.google.com`, `https://script.googleusercontent.com` | Which sessions are full (`availabilityUrl`) |
| `connect-src` | `https://cloudflare-dns.com` | Checking a booking's email domain takes mail |
| `script-src`, `frame-src` | `https://challenges.cloudflare.com` | Turnstile |
| `script-src` | `https://www.googletagmanager.com` | Analytics |
| `connect-src`, `img-src` | `https://*.google-analytics.com`, `https://*.analytics.google.com`, `https://www.googletagmanager.com` | Analytics |

Analytics loads as soon as the page does. If the site's cookie consent must
come first, leave `ga4MeasurementId` empty and add Google Analytics through the
site's own consent tool.

## The booking post

`POST` to `crmFormUrl` with a JSON body. Cross-site posts are answered for the
allowed addresses only; no cookies are sent.

| Field | |
|---|---|
| `full_name`, `email` | Required |
| `attributes` | `college`, `year_of_study`, `info_session` |
| `captcha` | The Turnstile token |
| `website` | Left empty. Anything in it marks the post as a bot |
| `page_url` | The page address |
| `ref`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` | College tracking, when present |

| Response | Meaning |
|---|---|
| 200 `{"status":"queued"}` | Booking taken |
| 400 `captcha_failed` | Turnstile check failed or missing |
| 403 `origin_not_allowed` | The page's address is not on the allowed list |
| 404 `form_not_found` | Wrong URL, or the form was switched off |
| 413 `too_large` | Body over 16 KB |
| 422 `invalid_fields` | `detail.fields` names each field and the problem |
| 429 | Too many bookings from one visitor: 5 in 10 minutes |
| 503 `form_not_configured` | The form's settings are incomplete in the CRM |
