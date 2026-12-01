// College tracking. A college's link carries ?ref=<code> and UTM tags; the
// first set seen on this device is kept, so a student who comes back later
// through a forwarded or bare link still counts for the college that sent them.

const KEYS = ["ref", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORE = "ps_attribution";

export type Attribution = Partial<Record<(typeof KEYS)[number], string>>;

export function fromSearch(search: string): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const k of KEYS) {
    const v = params.get(k)?.trim();
    if (v) out[k] = v.slice(0, 100);
  }
  return out;
}

function load(): Attribution {
  const current = fromSearch(window.location.search);
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null") as Attribution | null;
    if (saved && Object.keys(saved).length) return saved;
    if (Object.keys(current).length) localStorage.setItem(STORE, JSON.stringify(current));
  } catch {
    // Storage blocked (private mode): this visit's link is all there is.
  }
  return current;
}

const kept = load();

export function attribution(): Attribution {
  return kept;
}
