// The page's settings, read when the page loads from two files next to
// index.html, so a change to either is live without a new build. All values
// are public.
//
//   site-settings.json  what the page offers: years, links. The same on
//                       every branch; edit on dev and merge to main.
//   environment.json    where this copy of the page sends bookings and
//                       analytics. Different on each branch; never merged.

/** When info sessions run, in India time: the page offers the next `show`
 *  of them with a seat, each listed until it starts. Fixed in schedule.json,
 *  which the calendar web app is built from too. */
import schedule from "./schedule.json";

export interface Schedule {
  /** "Mon" … "Sun". */
  weekdays: string[];
  /** "5:00 PM". */
  time: string;
  /** The first day sessions run, "2026-12-04". */
  from: string;
  /** How many coming sessions the page lists. */
  show: number;
}

export interface SiteSettings {
  /** The coming info sessions, as shown and as saved on the lead, worked
   *  out from SCHEDULE when the page loads. */
  sessions: string[];
  /** The year-of-study choices. */
  years: string[];
  /** Email domains students use; an address one or two letters off one of
   *  them is offered corrected before it is sent (src/email.ts). */
  emailDomains: string[];
  /** Where "Activate now" sends the student; empty hides the button. */
  activateUrl: string;
  coursesUrl: string;
  foundationCourseUrl: string;
  /** Month 2's live projects page; empty hides its link. */
  liveProjectsUrl: string;
  /** The student community on Discord, in the Student engagement card;
   *  empty hides its icon. */
  discordUrl: string;
  /** The student community on WhatsApp; empty hides its icon. */
  whatsappUrl: string;
  /** Adobe logo in the header and footer, a picture next to index.html;
   *  empty shows the logo in the page's own assets. */
  logo: string;
  /** The banner picture, a picture next to index.html; empty shows the
   *  student picture in the page's own assets. */
  heroImage: string;
  /** What the banner picture shows, for screen readers. */
  heroImageAlt: string;
  /** An icon for an app in the Software card, a picture next to index.html;
   *  an app not listed shows its icon from the page's own assets. */
  appIcons: Record<string, string>;
}

export interface Environment {
  /** The CRM's website form URL; each booking is posted to it. Empty shows
   *  the form as unavailable. */
  crmFormUrl: string;
  /** Cloudflare Turnstile site key; empty shows no check. */
  turnstileSiteKey: string;
  /** Google Analytics 4 measurement ID; empty loads no analytics. */
  ga4MeasurementId: string;
  /** The calendar web app's URL, asked which sessions are full; empty lists
   *  sessions without asking. */
  availabilityUrl: string;
}

type Settings = SiteSettings & Environment;

const TEXT_KEYS = [
  "activateUrl",
  "coursesUrl",
  "foundationCourseUrl",
  "liveProjectsUrl",
  "discordUrl",
  "whatsappUrl",
  "logo",
  "heroImage",
  "heroImageAlt",
  "crmFormUrl",
  "turnstileSiteKey",
  "ga4MeasurementId",
  "availabilityUrl",
] as const;

/** Filled by `loadSettings()` before the page renders. */
export const settings: Settings = {
  sessions: [],
  years: [],
  emailDomains: [],
  activateUrl: "",
  coursesUrl: "",
  foundationCourseUrl: "",
  liveProjectsUrl: "",
  discordUrl: "",
  whatsappUrl: "",
  logo: "",
  heroImage: "",
  heroImageAlt: "",
  appIcons: {},
  crmFormUrl: "",
  turnstileSiteKey: "",
  ga4MeasurementId: "",
  availabilityUrl: "",
};

/** Sessions the calendar reported full when the page loaded. */
let fullSessions: string[] = [];

function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean);
}

function textMap(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value)
      .filter((e): e is [string, string] => typeof e[1] === "string" && e[1].trim() !== "")
      .map(([k, v]) => [k, v.trim()]),
  );
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** India time is UTC+5:30 all year. */
const INDIA_OFFSET_MS = 330 * 60000;
const DAY_MS = 86400000;

/** The next `show` sessions of the schedule after `now`, as "Fri 4 Dec, 5:00 PM".
 *  The calendar web app (calendar/src/Code.gs) works out the same list. */
export function upcomingSessions(schedule: Schedule, now: Date): string[] {
  const time = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(schedule.time);
  const from = /^(\d{4})-(\d{2})-(\d{2})$/.exec(schedule.from);
  if (!time || !from) return [];
  const minutes = ((Number(time[1]) % 12) + (time[3].toUpperCase() === "PM" ? 12 : 0)) * 60 + Number(time[2]);
  const indiaNow = new Date(now.getTime() + INDIA_OFFSET_MS);
  let day = Math.max(
    Date.UTC(indiaNow.getUTCFullYear(), indiaNow.getUTCMonth(), indiaNow.getUTCDate()),
    Date.UTC(Number(from[1]), Number(from[2]) - 1, Number(from[3])),
  );
  const sessions: string[] = [];
  for (let i = 0; sessions.length < schedule.show && i < 366; i++, day += DAY_MS) {
    const date = new Date(day);
    if (!schedule.weekdays.includes(DAYS[date.getUTCDay()])) continue;
    if (day + minutes * 60000 - INDIA_OFFSET_MS <= now.getTime()) continue;
    sessions.push(`${DAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}, ${schedule.time}`);
  }
  return sessions;
}

export const SCHEDULE: Schedule = schedule;

/** The next SCHEDULE.show sessions after `now` that are not full. */
export function openSessions(now: Date): string[] {
  return upcomingSessions({ ...SCHEDULE, show: SCHEDULE.show + 20 }, now)
    .filter((s) => !fullSessions.includes(s))
    .slice(0, SCHEDULE.show);
}

/** The full sessions, from the calendar web app. No answer within a few
 *  seconds: none are taken as full. */
async function readFullSessions(url: string): Promise<string[]> {
  if (!url) return [];
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    const body = (await res.json()) as { ok?: boolean; full?: unknown };
    return body.ok ? textList(body.full) : [];
  } catch {
    return [];
  }
}

async function readJson(path: string): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(path, { cache: "no-cache" });
    return res.ok ? ((await res.json()) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/** A missing or unreadable file leaves its settings empty: the booking form
 *  then says it is unavailable and the Activate buttons stay hidden. */
export async function loadSettings(): Promise<void> {
  const [site, env] = await Promise.all([readJson("./site-settings.json"), readJson("./environment.json")]);
  const raw = { ...site, ...env };
  for (const key of TEXT_KEYS) {
    const value = raw[key];
    settings[key] = typeof value === "string" ? value.trim() : "";
  }
  fullSessions = await readFullSessions(settings.availabilityUrl);
  settings.sessions = openSessions(new Date());
  settings.years = textList(raw.years);
  settings.emailDomains = textList(raw.emailDomains).map((d) => d.toLowerCase());
  settings.appIcons = textMap(raw.appIcons);
}
