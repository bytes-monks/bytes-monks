import { Reveal } from './monastic';
import { SectionHead } from './sourcingUi';
import { patrons, testimonials as epistles } from '../data/testimonials';

/** The quotes and the names together, straight after the offer. */
export default function Testimonials() {
  return (
    <section id="epistles" className="section">
      <SectionHead eyebrow="Client Letters · Epistles" plain="What" accent="clients say" />

      <div className="epistles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
        {epistles.map((e, i) => (
          <Reveal key={e.author} delay={i * 100} style={{ height: '100%' }}>
            <figure style={{ borderTop: '1px solid var(--vermillion)', paddingTop: 24, height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
              <blockquote className="serif" style={{ fontSize: 21, lineHeight: 1.45, color: 'var(--ink)', flex: 1 }}>“{e.quote}”</blockquote>
              <figcaption style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                {e.photo ? (
                  <img src={e.photo} alt="" width={176} height={176} loading="lazy" decoding="async" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                ) : (
                  <span aria-hidden className="serif italic" style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--ink)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600, flexShrink: 0 }}>
                    {e.author.split(' ').map((n) => n[0]).join('')}
                  </span>
                )}
                <span>
                  <span className="serif" style={{ display: 'block', fontSize: 18, fontWeight: 500, color: 'var(--ink)' }}>{e.author}</span>
                  <span className="sans" style={{ display: 'block', fontSize: 14, color: 'var(--ink-soft)' }}>{e.role}, {e.house}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="eyebrow" style={{ marginTop: 56, marginBottom: 18, fontWeight: 400 }}>Our clients · Patrons of the Order</h3>
        <ul className="register">
          {patrons.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}<span className="sr-only"> (opens in a new tab)</span></a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
