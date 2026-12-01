// Google Analytics 4, loaded only when site-settings.json has a measurement
// ID. The host site's cookie consent decides whether the page may load it.
import { settings } from "./config";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let started = false;

export function startAnalytics(): void {
  const id = settings.ga4MeasurementId;
  if (started || !id) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function track(event: string, params: Record<string, string | undefined> = {}): void {
  if (!started || !window.gtag) return;
  window.gtag("event", event, params);
}
