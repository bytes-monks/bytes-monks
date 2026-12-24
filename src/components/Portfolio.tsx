import { Link } from 'react-router-dom';
import { Reveal } from './monastic';
import { SectionHead } from './sourcingUi';
import { caseStudies as chronicles } from '../data/caseStudies';
import { services } from '../data/services';

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <SectionHead eyebrow="II. Case Studies · The Chronicles" plain="Three projects," accent="and what changed" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
        {chronicles.map((c, i) => {
          const svc = services.find((s) => s.id === c.disciplines[0])!;
          return (
          <Reveal key={c.slug}>
            <article
              className="folio"
              style={{ background: 'var(--bg)', border: '1px solid var(--ink)', position: 'relative', boxShadow: '6px 6px 0 var(--rule)' }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '10px 10px 0 var(--vermillion)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '6px 6px 0 var(--rule)')}
            >
              {/* Header band */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px 16px', padding: '14px clamp(20px, 3vw, 36px)', borderBottom: '1px solid var(--ink)', background: 'color-mix(in oklch, var(--ink) 5%, var(--bg))' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <span className="serif italic" style={{ fontSize: 24, color: 'var(--vermillion)', fontWeight: 700 }}>{String(i + 1).padStart(2, '0')}.</span>
                  <span className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{c.category}</span>
                </div>
                <span className="serif italic" style={{ fontSize: 16, color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}><span lang="la">Anno {c.anno}</span> · {c.year}</span>
              </div>

              <div className="folio-body" style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 0 }}>
                {/* Left: heraldic panel */}
                <div style={{ padding: 'clamp(24px, 3vw, 36px)', borderRight: '1px solid var(--rule)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'color-mix(in oklch, var(--vermillion) 4%, var(--bg))' }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: 32, lineHeight: 1.08, fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.01em' }}>{c.headline}</h3>
                    <p className="serif italic" style={{ fontSize: 18, color: 'var(--ink-soft)', marginTop: 12 }}>{c.title}</p>
                    {c.client && <p className="sans" style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 12 }}>For <a href={c.clientUrl} target="_blank" rel="noopener noreferrer" className="link-ink">{c.client}<span className="sr-only"> (opens in a new tab)</span></a></p>}
                  </div>

                  <div style={{ marginTop: 32 }}>
                    <div className="serif italic" style={{ fontSize: 72, color: 'var(--vermillion)', lineHeight: 0.9, fontWeight: 500 }}>{c.measure}</div>
                    <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 8 }}>{c.measureUnit}</div>
                  </div>
                </div>

                {/* Right: the result first, then how it came about */}
                <div style={{ padding: 'clamp(28px, 4vw, 44px)' }}>
                  <p className="serif" style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: 1.3, color: 'var(--ink)', paddingBottom: 26, borderBottom: '1px solid var(--rule)' }}>{c.impact}</p>
                  <div className="case-detail" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 26 }}>
                    {[['The problem', c.problem], ['What we did', c.solution]].map(([k, v]) => (
                      <div key={k}>
                        <h4 className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--vermillion)', marginBottom: 10, fontWeight: 400 }}>{k}</h4>
                        <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{v}</p>
                      </div>
                    ))}
                  </div>
                  <Link to={`${svc.path}#${c.slug}`} className="link-ink serif italic" style={{ display: 'inline-block', fontSize: 18, marginTop: 26 }}>More on {svc.subtitle} →</Link>
                </div>
              </div>
            </article>
          </Reveal>
          );
        })}
      </div>

      <Link to="#contact" className="link-ink serif italic" data-cta="portfolio" style={{ display: 'inline-block', marginTop: 40, fontSize: 20 }}>
        Have a similar problem? Tell us about it →
      </Link>
    </section>
  );
}
