// Sends each booking to the CRM's website form URL. The CRM only receives:
// everything the page shows comes from this repo.
import { settings } from "./config";
import type { Attribution } from "./tracking";

export interface Booking {
  full_name: string;
  email: string;
  consent: boolean;
  attributes: Record<string, string>;
  website: string;
  captcha: string | null;
}

export function bookingBody(booking: Booking, attribution: Attribution, pageUrl: string) {
  return { ...booking, ...attribution, page_url: pageUrl };
}

/** True once the CRM has queued the booking. */
export async function submitBooking(body: ReturnType<typeof bookingBody>): Promise<boolean> {
  const res = await fetch(settings.crmFormUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.ok;
}
