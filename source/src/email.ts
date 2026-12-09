// Checks a booking's email before it is sent, so a mistyped address still
// gets the calendar invite: a domain one or two letters off a known one
// (settings.emailDomains) is offered corrected, and a domain that takes no
// mail is refused.

/** The address as it is stored: trimmed and lower-cased. */
export function cleanEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/** The address with its domain corrected to the closest of `known`, or null
 *  when the domain is one of them or none is within two edits. */
export function suggestEmail(email: string, known: string[]): string | null {
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const domain = email.slice(at + 1);
  if (known.includes(domain)) return null;
  let best: string | null = null;
  let bestDistance = 3;
  for (const candidate of known) {
    const d = distance(domain, candidate);
    if (d < bestDistance) {
      best = candidate;
      bestDistance = d;
    }
  }
  return best ? `${email.slice(0, at)}@${best}` : null;
}

/** False only when DNS says the domain does not exist or has no mail
 *  server; any failure to ask counts as deliverable. */
export async function takesMail(email: string): Promise<boolean> {
  const domain = email.slice(email.lastIndexOf("@") + 1);
  try {
    const ask = async (type: string) => {
      const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`, {
        headers: { accept: "application/dns-json" },
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) throw new Error(String(res.status));
      return (await res.json()) as { Status: number; Answer?: unknown[] };
    };
    const mx = await ask("MX");
    if (mx.Status === 3) return false;
    if (mx.Status !== 0 || mx.Answer?.length) return true;
    // No MX record: mail falls back to the domain's own address, if it has one.
    const a = await ask("A");
    return a.Status !== 0 || Boolean(a.Answer?.length);
  } catch {
    return true;
  }
}

/** Optimal string alignment distance: insertions, deletions, substitutions
 *  and swaps of neighbours ("gamil" → "gmail") each count one. */
function distance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
