import { Link } from 'react-router-dom';
import { NumberedRows, Reveal } from './monastic';

const vows = [
  { t: 'Senior hands only', d: 'No juniors learning on your budget. Everyone who touches your code has been burned before.' },
  { t: 'Clear speech at all times', d: 'No black boxes. You always know where the work stands, and we tell you the moment something slips.' },
  { t: 'Code read as prose', d: "If the next engineer can't read it, we rewrite it. Docs are a kindness, not a chore." },
  { t: 'We stay', d: 'If your product grows, we stay and grow with it.' },
];

export default function About() {
  return (
    <section id="about" className="section full-bleed night">
      <div className="vows-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'start' }}>
        <Reveal>
          <span className="eyebrow">IV. About · Our Vows</span>
          <h2 className="serif section-title">
            A small team <span className="italic" style={{ color: 'var(--vermillion)' }}>in Tunis</span>
          </h2>
          <p className="serif" style={{ fontSize: 22, lineHeight: 1.5, marginTop: 28, maxWidth: 480 }}>
            Bytes Monks is a software and AI development company in Tunis, founded in 2021.
            We're a few people, and the engineers who do the work are senior.
          </p>
          <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 18 }}>
            <div className="seal" aria-hidden>BM</div>
            <Link to="#contact" className="btn" data-cta="about">Start a Project →</Link>
          </div>
        </Reveal>
        <Reveal delay={120}><NumberedRows items={vows} /></Reveal>
      </div>
    </section>
  );
}
