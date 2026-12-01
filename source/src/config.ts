// The page's settings, read from site-settings.json next to index.html when
// the page loads, so a change to that file is live without a new build. All
// of them are public.

export interface SiteSettings {
  /** The CRM's website form URL; each booking is posted to it. Empty shows
   *  the form as unavailable. */
  crmFormUrl: string;
  /** Cloudflare Turnstile site key; empty shows no check. */
  turnstileSiteKey: string;
  /** Where "Activate now" sends the student; empty hides the button. */
  activateUrl: string;
  /** Google Analytics 4 measurement ID; empty loads no analytics. */
  ga4MeasurementId: string;
  coursesUrl: string;
  foundationCourseUrl: string;
  /** The info sessions offered, as shown and as saved on the lead. */
  sessions: string[];
  /** The year-of-study choices. */
  years: string[];
}

type TextKey = Exclude<keyof SiteSettings, "sessions" | "years">;
const TEXT_KEYS: TextKey[] = [
  "crmFormUrl",
  "turnstileSiteKey",
  "activateUrl",
  "ga4MeasurementId",
  "coursesUrl",
  "foundationCourseUrl",
];

/** Filled by `loadSettings()` before the page renders. */
export const settings: SiteSettings = {
  crmFormUrl: "",
  turnstileSiteKey: "",
  activateUrl: "",
  ga4MeasurementId: "",
  coursesUrl: "",
  foundationCourseUrl: "",
  sessions: [],
  years: [],
};

function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter(Boolean);
}

export async function loadSettings(): Promise<void> {
  try {
    const res = await fetch("./site-settings.json", { cache: "no-cache" });
    const raw = res.ok ? ((await res.json()) as Record<string, unknown>) : {};
    for (const key of TEXT_KEYS) {
      const value = raw[key];
      settings[key] = typeof value === "string" ? value.trim() : "";
    }
    settings.sessions = textList(raw.sessions);
    settings.years = textList(raw.years);
  } catch {
    // Unreadable settings: the page renders, the booking form says it is
    // unavailable and the Activate buttons stay hidden.
  }
}
