// Safe GA4 event tracking helper. Never throws if gtag is blocked or not yet loaded.
type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
};

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  try {
    (window as GtagWindow).gtag?.("event", eventName, params ?? {});
  } catch {
    // Ignore analytics errors
  }
}
