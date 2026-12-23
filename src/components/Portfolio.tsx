import { Link } from 'react-router-dom';
import { Reveal } from './monastic';
import { Mark } from './Logo';
import { caseStudies as chronicles } from '../data/caseStudies';
import { services } from '../data/services';

export default function Portfolio() {
  return (
    <section id="portfolio" className="section" style={{ paddingTop: 140 }}>
      <Reveal>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap', marginBottom: 72 }}>
          <div>
            <span className="eyebrow">IV. Case Studies · The Chronicles</span>
            <h2 className="serif" style={{ fontSize: 'clamp(44px, 6vw, 92px)', lineHeight: 0.95, marginTop: 18, fontWeight: 500, letterSpacing: '-0.02em' }}>
              Works already <span className="italic" style={{ color: 'var(--vermillion)' }}>entered into the book</span>.
            </h2>
          </div>
          <p className="serif italic" style={{ fontSize: 18, color: 'var(--ink-soft)', maxWidth: 280 }}>
            Three entries from a longer volume. The problem, the work, and what changed.
          </p>
        </div>
      </Reveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
        {chronicles.map((c, i) => {
          const svc = services.find((s) => s.id === c.disciplines[0])!;
          return (
          <Reveal key={c.title} delay={i * 120}>
            <article
              className="folio"
              style={{ background: 'var(--bg)', border: '1px solid var(--ink)', position: 'relative', boxShadow: '6px 6px 0 var(--rule)' }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '10px 10px 0 var(--vermillion)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '6px 6px 0 var(--rule)')}
            >
              {/* Header band */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 36px', borderBottom: '1px solid var(--ink)', background: 'color-mix(in oklch, var(--ink) 5%, var(--bg))' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <span className="serif italic" style={{ fontSize: 24, color: 'var(--vermillion)', fontWeight: 700 }}>{String(i + 1).padStart(2, '0')}.</span>
                  <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{c.category}</span>
                </div>
                <span className="serif italic" style={{ fontSize: 16, color: 'var(--ink-soft)' }}>Anno {c.anno}</span>
              </div>

              <div className="folio-body" style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 0 }}>
                {/* Left: heraldic panel */}
                <div style={{ padding: '36px', borderRight: '1px solid var(--rule)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 300, background: 'color-mix(in oklch, var(--vermillion) 4%, var(--bg))' }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: 34, lineHeight: 1.05, fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.01em' }}>{c.title}</h3>
                    {c.client && <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', marginTop: 10 }}>For {c.client}</p>}
                    <p className="serif italic" style={{ fontSize: 16, color: 'var(--ink-soft)', marginTop: 14, lineHeight: 1.5 }}>{c.verse}</p>
                    <Link to={svc.path} className="link-ink serif italic" style={{ display: 'inline-block', fontSize: 16, marginTop: 14 }}>{svc.subtitle} →</Link>
                  </div>

                  <div style={{ marginTop: 36, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div>
                      <div className="serif italic" style={{ fontSize: c.measure.length > 4 ? 36 : 72, color: 'var(--vermillion)', lineHeight: 0.9, fontWeight: 500 }}>{c.measure}</div>
                      <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 4 }}>{c.measureUnit}</div>
                    </div>
                    <div aria-hidden style={{ width: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--vermillion)', border: '1px solid var(--vermillion)', borderRadius: '50%' }}>
                      <Mark size={38} variant="mark" />
                    </div>
                  </div>
                </div>

                {/* Right: PSI */}
                <div className="psi-grid" style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32 }}>
                  {[
                    { k: 'Problem', v: c.problem, c: 'var(--ink-faint)' },
                    { k: 'Solution', v: c.solution, c: 'var(--ink-soft)' },
                    { k: 'Impact', v: c.impact, c: 'var(--ink)' },
                  ].map((col, j) => (
                    <div key={col.k}>
                      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--vermillion)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="serif italic" aria-hidden>{['i.', 'ii.', 'iii.'][j]}</span>
                        {col.k}
                      </div>
                      <p className="serif" style={{ fontSize: 15, lineHeight: 1.55, color: col.c }}>{col.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
          );
        })}
      </div>

      <a href="#contact" className="link-ink serif italic" data-cta="portfolio" style={{ display: 'inline-block', marginTop: 48, fontSize: 20 }}>
        Have a similar problem? Tell us about it →
      </a>
    </section>
  );
}
