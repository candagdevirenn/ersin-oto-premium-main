// Conversion tracking helper
// Pushes events to dataLayer (GTM/GA4) and provides hooks for Google Ads & Meta Pixel.
// Plug in real IDs later via env or directly below.

type ConversionType = "call" | "whatsapp";

interface TrackOptions {
  /** Where on the page the click happened, e.g. "hero", "header", "sticky_bar", "final_cta" */
  location: string;
  /** Optional extra metadata */
  meta?: Record<string, unknown>;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Track a conversion (phone call or WhatsApp click).
 * Safe to call without any analytics installed — values are pushed to dataLayer.
 *
 * To enable specific platforms later, set the IDs below or wire them via env.
 */
export function trackConversion(type: ConversionType, opts: TrackOptions) {
  if (typeof window === "undefined") return;

  const eventName = type === "call" ? "call_click" : "whatsapp_click";
  const payload = {
    event: eventName,
    conversion_type: type,
    location: opts.location,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
    ...(opts.meta ?? {}),
  };

  // 1) GTM / generic dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // 2) GA4 (uncomment & set ID once available)
  // window.gtag?.("event", eventName, {
  //   event_category: "engagement",
  //   event_label: opts.location,
  // });

  // 3) Google Ads conversion (uncomment when you have AW-XXXX/Label)
  // window.gtag?.("event", "conversion", {
  //   send_to: "AW-XXXXXXXXX/AbCdEfGhIjK",
  //   event_callback: () => {},
  // });

  // 4) Meta Pixel (uncomment when pixel is installed)
  // window.fbq?.("track", "Contact", { method: type, location: opts.location });

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info("[tracking]", eventName, payload);
  }
}
