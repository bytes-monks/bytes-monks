import { Link } from 'react-router-dom';
import { Reveal } from './monastic';
import { disciplines } from '../data/talentSourcing';

/**
 * Home-page bridge to talent sourcing.
 *
 * The eyebrow is un-numbered on purpose: sourcing is not one of the disciplines.
 */
export default function ServiceLines() {
  return (
    <section id="service-lines" className="section">
      <Reveal>
        <div style={{ marginBottom: 36 }}>
          <span className="eyebrow">Also of the Order · Talent sourcing</span>
          <h2 className="serif section-title">
            We also find <span className="italic" style={{ color: 'var(--vermillion)' }}>engineers for your team</span>.
          </h2>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="lines-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
          <div className="lines-cell" style={{ padding: 'clamp(28px, 3.4vw, 44px)', borderRight: '1px solid var(--rule)', display: 'flex', flexDirection: 'column' }}>
            <div lang="la" className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--vermillion)' }}>Ars Vocandi</div>
            <p className="serif italic" style={{ fontSize: 22, color: 'var(--ink-soft)', margin: '14px 0 26px', lineHeight: 1.5, maxWidth: 440 }}>
              An engineer vets every one of them. Hire permanent, on contract, or as a squad.
            </p>
            <Link to="/talent-sourcing" data-cta="line-talent-sourcing" className="link-ink serif italic" style={{ marginTop: 'auto', alignSelf: 'flex-start', fontSize: 19 }}>
              Tech talent sourcing →
            </Link>
          </div>

          <div className="lines-cell" style={{ padding: 'clamp(28px, 3.4vw, 44px)' }}>
            <h3 className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 400 }}>Roles we source</h3>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '18px 0 0' }}>
              {disciplines.map((d) => (
                <li key={d.subtitle} className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)', border: '1px solid var(--rule)', padding: '5px 9px' }}>
                  {d.subtitle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
