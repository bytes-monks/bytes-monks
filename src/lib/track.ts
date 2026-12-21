// ─── Analytics events ─────────────────────────────────────────────────────────
// Every call is a no-op until the visitor accepts analytics cookies: gtag only
// exists after CookieConsent loads it.

/** Re-opens the cookie notice; CookieConsent listens for this event. */
export const CONSENT_OPEN_EVENT = 'bm:consent-open';

export function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

const SOURCE_KEY = 'bm:lead-source';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

/**
 * Remember how this visit started: referrer, landing page and any UTM tags.
 * Sent with every lead form, because GA only sees consenting visitors and the
 * lead email is the one record of where a client came from.
 */
export function captureLeadSource(): void {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const source: Record<string, string> = { landing: window.location.pathname };
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) source.referrer = document.referrer;
    UTM_KEYS.forEach((k) => { const v = params.get(k); if (v) source[k] = v.slice(0, 200); });
    sessionStorage.setItem(SOURCE_KEY, JSON.stringify(source));
  } catch {
    /* storage blocked: the lead still goes through, just without its source */
  }
}

export function leadSource(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(SOURCE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

let clickTrackingInstalled = false;

/**
 * One delegated listener for the clicks GA4 enhanced measurement does not
 * record: mailto links, and any element tagged with data-cta="<name>".
 */
export function installClickTracking(): void {
  if (clickTrackingInstalled || typeof document === 'undefined') return;
  clickTrackingInstalled = true;
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest?.('a, button');
    if (!el) return;
    const href = el.getAttribute('href') ?? '';
    if (href.startsWith('mailto:')) {
      track('email_click', { page: window.location.pathname });
    }
    const cta = (el as HTMLElement).dataset?.cta;
    if (cta) track('cta_click', { cta, page: window.location.pathname });
  }, { capture: true });
}
