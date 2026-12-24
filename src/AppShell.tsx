import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import AppRoutes from './routes';
import CookieConsent from './components/CookieConsent';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

function RouteChange() {
  const location = useLocation();
  const { pathname, hash } = location;
  const navigation = useNavigationType();
  const firstRun = useRef(true);
  const lastPath = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  // Runs on every navigation, including a click on the link already in the URL,
  // so a CTA works the second time too.
  useEffect(() => {
    // A full page load already starts at the top with focus on the document,
    // so the skip link is the first Tab stop. Moving focus into <main> here
    // made keyboard users skip the skip link and the whole nav.
    const initial = firstRun.current;
    firstRun.current = false;
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    const entry = pathname + location.key;
    const goBackTo = navigation === 'POP' && !initial ? positions.current.get(entry) : undefined;

    // Remember where the reader is on this history entry. Stop at popstate: the
    // browser moves the old page before React swaps it.
    const save = () => positions.current.set(entry, window.scrollY);
    const stop = () => window.removeEventListener('scroll', save);
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('popstate', stop);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cleanup = () => {
      stop();
      window.removeEventListener('popstate', stop);
      clearTimeout(timer);
    };

    // Within one page the browser handles Back, Forward and plain #anchors.
    if (navigation === 'POP' && !initial && samePage) return cleanup;

    // On a reload or a return from another site the browser restores the scroll
    // position; jumping to the hash again threw the reader back to the form.
    const load = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (initial && (load?.type === 'reload' || load?.type === 'back_forward')) return cleanup;

    if (hash && goBackTo === undefined) {
      const id = hash.slice(1);
      timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        else window.scrollTo(0, 0);
      }, 60);
      return cleanup;
    }

    if (initial) return cleanup;
    // `instant`: the stylesheet's smooth scrolling is for jumps within a page.
    window.scrollTo({ top: goBackTo ?? 0, behavior: 'instant' });
    // A client-side route change replaces the whole page with no announcement
    // and leaves focus where it was. Moving it to <main> restores the reading
    // position a full page load would have given.
    document.getElementById('main')?.focus({ preventScroll: true });
    return cleanup;
    // `location` is a new object on every navigation; the rest derives from it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);
  return null;
}

/**
 * Everything inside the router, shared by src/main.tsx and src/entry-server.tsx.
 * The two entries must render an IDENTICAL component tree — useId derives its
 * values from tree position, so an extra wrapper on one side alone would change
 * every generated SVG id and break hydration.
 */
export default function AppShell() {
  return (
    <>
      <RouteChange />
      <AppRoutes />
      <CookieConsent />
    </>
  );
}
