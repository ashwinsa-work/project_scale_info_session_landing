// The page's settings, read when the page loads from two files next to
// index.html, so a change to either is live without a new build. All values
// are public.
//
//   site-settings.json  what the page offers: slots, years, links. The same on
//                       every branch; edit on dev and merge to main.
//   environment.json    where this copy of the page sends bookings and
//                       analytics. Different on each branch; never merged.

export interface SiteSettings {
  /** The info sessions offered, as shown and as saved on the lead. */
  sessions: string[];
  /** The year-of-study choices. */
  years: string[];
  /** Where "Activate now" sends the student; empty hides the button. */
  activateUrl: string;
  coursesUrl: string;
  foundationCourseUrl: string;
}

export interface Environment {
  /** The CRM's website form URL; each booking is posted to it. Empty shows
   *  the form as unavailable. */
  crmFormUrl: string;
  /** Cloudflare Turnstile site key; empty shows no check. */
  turnstileSiteKey: string;
  /** Google Analytics 4 measurement ID; empty loads no analytics. */
  ga4MeasurementId: string;
}

type Settings = SiteSettings & Environment;

const TEXT_KEYS = [
  "activateUrl",
  "coursesUrl",
  "foundationCourseUrl",
  "crmFormUrl",
  "turnstileSiteKey",
  "ga4MeasurementId",
] as const;

/** Filled by `loadSettings()` before the page renders. */
export const settings: Settings = {
  sessions: [],
  years: [],
  activateUrl: "",
  coursesUrl: "",
  foundationCourseUrl: "",
  crmFormUrl: "",
  turnstileSiteKey: "",
  ga4MeasurementId: "",
};

function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter(Boolean);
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
  settings.sessions = textList(raw.sessions);
  settings.years = textList(raw.years);
}
