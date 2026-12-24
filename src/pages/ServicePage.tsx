import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Contact from '../components/Contact';
import { FaqRow } from '../components/sourcingUi';
import { Steps } from '../components/monastic';
import { processSteps } from '../components/Process';
import { services, serviceFaqs } from '../data/services';
import { caseStudies } from '../data/caseStudies';
import { testimonials } from '../data/testimonials';

const kickerStyle: React.CSSProperties = {
  fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--vermillion)', marginBottom: 12,
};

/** One landing page per in-house service; the router passes the service id. */
export default function ServicePage({ id }: { id: string }) {
  const svc = services.find((s) => s.id === id)!;
  const work = caseStudies.filter((c) => c.disciplines.includes(id));
  const letter = testimonials.find((t) => t.discipline === id);
  const [first] = work;
  const others = services.filter((s) => s.id !== id);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Seo path={svc.path} />
      <Navigation />

      <main id="main" tabIndex={-1}>
        <section className="section page-hero">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36, flexWrap: 'wrap' }}>
            <span className="eyebrow">{svc.num}. <span lang="la">{svc.name}</span> · Tunis</span>
            <span style={{ flex: 1, minWidth: 40, height: 1, background: 'var(--rule-soft)' }} />
            <Link to="/#services" className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-faint)', textTransform: 'uppercase', textDecoration: 'none' }}>← All services</Link>
          </div>
          <div className="service-hero" style={{ display: 'grid', gridTemplateColumns: first ? 'minmax(0, 1fr) 340px' : 'minmax(0, 1fr)', gap: 64, alignItems: 'start' }}>
            <div>
              <h1 className="serif" style={{ fontSize: 'clamp(36px, 5.4vw, 76px)', lineHeight: 1, fontWeight: 500, letterSpacing: '-0.025em' }}>
                {svc.headline}
              </h1>
              <p className="serif italic" style={{ fontSize: 'clamp(22px, 2.4vw, 32px)', color: 'var(--vermillion)', lineHeight: 1.3, marginTop: 20 }}>{svc.oath}</p>
              <p className="serif" style={{ fontSize: 'clamp(19px, 1.6vw, 22px)', color: 'var(--ink-soft)', maxWidth: 640, lineHeight: 1.55, marginTop: 28 }}>
                {svc.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 36 }}>
                <a href="#contact" className="btn" data-cta={`page-${svc.id}`}>Tell us about your project →</a>
                <Link to="/pricing" className="btn btn-ghost" data-cta={`page-${svc.id}-pricing`}>See plans &amp; prices</Link>
              </div>
            </div>
            {first && (
              <a href={`#${first.slug}`} data-cta={`page-${svc.id}-case`} className="folio" style={{ display: 'block', border: '1px solid var(--ink)', padding: 32, background: 'var(--bg)', boxShadow: '6px 6px 0 var(--vermillion)', textDecoration: 'none', color: 'var(--ink)' }}>
                <span className="mono" style={{ display: 'block', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>From the book · {first.year}</span>
                <span className="serif italic" style={{ display: 'block', fontSize: 104, lineHeight: 0.9, fontWeight: 500, color: 'var(--vermillion)', margin: '20px 0 8px' }}>{first.measure}</span>
                <span className="mono" style={{ display: 'block', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', paddingBottom: 20, borderBottom: '1px solid var(--rule)' }}>{first.measureUnit}</span>
                <span className="serif" style={{ display: 'block', fontSize: 20, lineHeight: 1.3, margin: '20px 0 14px' }}>{first.headlineOn?.[id] ?? first.headline}{first.client && `, for ${first.client}`}</span>
                <span className="link-ink serif italic" style={{ fontSize: 18 }}>Read the case ↓</span>
              </a>
            )}
          </div>
        </section>

        <section className="section">
          <span className="eyebrow">What we build</span>
          <h2 className="serif section-title">{svc.subtitle}: what we build</h2>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '0 48px', listStyle: 'none', padding: 0, marginTop: 40, borderTop: '1px solid var(--ink)' }}>
            {svc.works.map((w, j) => (
              <li key={w.t} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', alignItems: 'baseline', padding: '24px 0', borderBottom: '1px solid var(--rule-soft)' }}>
                <span className="mono" aria-hidden style={{ fontSize: 12, color: 'var(--vermillion)' }}>{String(j + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="serif" style={{ fontSize: 24, fontWeight: 500, lineHeight: 1.2, color: 'var(--ink)' }}>{w.t}</h3>
                  <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-soft)', marginTop: 6 }}>{w.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {work.map((c) => (
          <section key={c.slug} id={c.slug} className="section">
            <span className="eyebrow">Case study · {c.client && <><a href={c.clientUrl} target="_blank" rel="noopener noreferrer" className="link-ink">{c.client}<span className="sr-only"> (opens in a new tab)</span></a> · </>}{c.year}</span>
            <h2 className="serif section-title">{c.headlineOn?.[id] ?? c.headline}</h2>
            <p className="serif italic" style={{ fontSize: 19, color: 'var(--ink-soft)', maxWidth: 560, lineHeight: 1.5, marginTop: 16 }}>{c.title}. {c.verse}</p>
            <div className="psi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 32, marginTop: 36, paddingTop: 28, borderTop: '1px solid var(--ink)' }}>
              {[['Problem', c.problem], ['What we did', c.solution], ['Result', c.impact]].map(([k, v]) => (
                <div key={k}>
                  <h3 className="mono" style={{ ...kickerStyle, fontWeight: 400 }}>{k}</h3>
                  <p className="serif" style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink)' }}>{v}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {letter && (
          <section className="section">
            <span className="eyebrow">From a client</span>
            <figure style={{ marginTop: 20, maxWidth: 820 }}>
              <blockquote className="serif italic" style={{ fontSize: 'clamp(24px, 2.6vw, 34px)', lineHeight: 1.35, color: 'var(--ink)' }}>“{letter.quote}”</blockquote>
              <figcaption className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 20 }}>{letter.author} · {letter.role} · {letter.house}</figcaption>
            </figure>
          </section>
        )}

        <section className="section">
          <span className="eyebrow">The Rule</span>
          <h2 className="serif section-title">How a project runs, in four steps</h2>
          <div style={{ marginTop: 36 }}><Steps steps={processSteps} /></div>
        </section>

        <section className="section">
          <span className="eyebrow">Common questions</span>
          <h2 className="serif section-title" style={{ marginBottom: 32 }}>{svc.subtitle}: questions</h2>
          <div style={{ maxWidth: 820 }}>
            {[...svc.faqs, ...serviceFaqs].map((item, i) => <FaqRow key={item.q} item={item} id={`${svc.id}-faq-${i}`} />)}
          </div>
        </section>

        <section className="section">
          <span className="eyebrow">Other services</span>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 36px', listStyle: 'none', padding: 0, marginTop: 20 }}>
            {others.map((o) => (
              <li key={o.id}><Link to={o.path} className="link-ink serif italic" style={{ fontSize: 20 }}>{o.subtitle} →</Link></li>
            ))}
            <li><Link to="/talent-sourcing" className="link-ink serif italic" style={{ fontSize: 20 }}>Tech talent sourcing →</Link></li>
          </ul>
        </section>

        <Contact topic={svc.topic} />
      </main>

      <Footer />
    </div>
  );
}
