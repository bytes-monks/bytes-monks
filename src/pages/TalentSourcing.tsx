import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, Layers, Globe, ShieldCheck } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import { NumberedRows, Ornament, Reveal, Steps } from '../components/monastic';
import { Field, FaqRow, SectionHead, SuccessPanel, useFormSubmit, FormError, FORM_ENDPOINT, MoreDetails, WhatsAppLink } from '../components/sourcingUi';
import {
  ALSO_SOURCED, bench, disciplines, engagements, faqs, rite, vetting,
} from '../data/talentSourcing';
import { WHATSAPP } from '../lib/site';
import { services } from '../data/services';

type Side = 'brief' | 'bench';

function SourcingForms({ side, setSide }: { side: Side; setSide: (s: Side) => void }) {
  const { status, submit, reset, successRef, disabled } = useFormSubmit(
    side === 'brief' ? 'sourcing-brief' : 'bench-folio'
  );

  const tab = (key: Side, label: string) => (
    <button
      key={key}
      onClick={() => setSide(key)}
      disabled={disabled}
      aria-pressed={side === key}
      className="mono"
      style={{
        flex: 1, padding: '14px 18px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase',
        cursor: 'pointer', border: '1px solid var(--ink)', borderWidth: '0 0 0 1px',
        background: side === key ? 'var(--ink)' : 'transparent',
        color: side === key ? 'var(--bg)' : 'var(--ink-soft)', transition: 'all 0.25s ease',
      }}
    >
      {label}
    </button>
  );

  if (status === 'success') {
    return (
      <SuccessPanel
        panelRef={successRef}
        onReset={reset}
        heading={side === 'brief' ? 'Your brief is sealed.' : 'Your folio is entered.'}
        body={
          side === 'brief'
            ? 'We read every brief and reply within a day, with a plan or an honest no.'
            : 'We will write when a seat fits. Nothing leaves our hands without your word.'
        }
      />
    );
  }

  return (
    <div style={{ border: '1px solid var(--ink)', background: 'var(--bg)' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--ink)' }}>
        {tab('brief', 'I am hiring')}
        {tab('bench', 'I am looking')}
      </div>

      <form method="post" action={FORM_ENDPOINT} onSubmit={submit} key={side} style={{ padding: 'clamp(24px, 4vw, 40px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="form-grid">
        {side === 'brief' ? (
          <>
            <Field id="name" label="Your name" placeholder="First and last name" required disabled={disabled} />
            <Field id="email" label="Your email" type="email" placeholder="you@company.com" required disabled={disabled} />
            <Field id="company" label="Company" placeholder="Company or project" disabled={disabled} />
            <Field id="role" label="Role you are hiring for" placeholder="Senior backend engineer" required disabled={disabled} />
            <Field id="discipline" label="Discipline" disabled={disabled} options={[...disciplines.map((d) => d.subtitle), 'Not sure yet']} />
            <MoreDetails>
            <Field id="seniority" label="Seniority" disabled={disabled} options={['Mid', 'Senior', 'Staff or Lead', 'Head or Director', 'Not sure yet']} />
            <Field id="engagement" label="Engagement type" disabled={disabled} options={['Direct placement', 'Staff augmentation', 'Embedded squad', 'Undecided']} />
            <Field id="count" label="How many people" placeholder="1" disabled={disabled} />
            <Field id="start" label="Start date" placeholder="Immediately, or a date" disabled={disabled} />
            <Field id="band" label="Salary or rate band" placeholder="Band, or “tell us the market”" disabled={disabled} />
            </MoreDetails>
            <div style={{ gridColumn: '1 / -1' }}>
              <Field id="message" label="Anything else" placeholder="Anything else we should know before we start looking…" textarea disabled={disabled} />
            </div>
          </>
        ) : (
          <>
            <Field id="name" label="Your name" placeholder="As you'd like it written" required disabled={disabled} />
            <Field id="email" label="Your email" type="email" placeholder="you@company.com" required disabled={disabled} />
            <Field id="craft" label="Your role" placeholder="Backend engineer, designer…" required disabled={disabled} />
            <Field id="discipline" label="Discipline" disabled={disabled} options={disciplines.map((d) => d.subtitle)} />
            <Field id="years" label="Years of experience" placeholder="7" disabled={disabled} />
            <Field id="stack" label="Your stack" placeholder="Go, Postgres, Kubernetes…" disabled={disabled} />
            <Field id="location" label="Location" placeholder="City and time zone" disabled={disabled} />
            <Field id="availability" label="Availability" disabled={disabled} options={['Available now', 'Available in weeks', 'Open to the right seat', 'Just watching']} />
            <div style={{ gridColumn: '1 / -1' }}>
              <Field id="link" label="Link to your work" placeholder="GitHub, portfolio, or LinkedIn" disabled={disabled} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Field id="note" label="A short word" placeholder="What you want next, in a line or two" textarea disabled={disabled} />
            </div>
          </>
        )}

        <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="submit" disabled={disabled} className="btn" style={{ justifyContent: 'center' }}>
            {disabled ? 'Sealing…' : side === 'brief' ? 'Seal & Send →' : 'Enter my name in the book →'}
          </button>
          {status === 'error' && <FormError />}
          <WhatsAppLink cta="talent" className="link-ink serif italic" style={{ fontSize: 18, alignSelf: 'center' }}>
            or ask on WhatsApp → {WHATSAPP.label}
          </WhatsAppLink>
          <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', textAlign: 'center' }}>
            {side === 'brief' ? 'No spam. No obligation.' : 'No fee, ever. We ask before sending your CV anywhere. Kept for 2 years at most, deleted sooner if you ask.'}
          </p>
        </div>
      </form>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TalentSourcing() {
  const [side, setSide] = useState<Side>('brief');

  const { hash, key } = useLocation();

  // The hash picks the form: #join is the candidate entrance, #brief the client
  // one. `key` re-applies it when the same link is clicked again.
  useEffect(() => {
    if (hash === '#join') setSide('bench');
    if (hash === '#brief') setSide('brief');
  }, [hash, key]);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Seo path="/talent-sourcing" />
      <Navigation />

      <main id="main" tabIndex={-1}>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="section page-hero">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40, flexWrap: 'wrap' }}>
            <span className="eyebrow">Ars Vocandi · Tech Talent Sourcing</span>
            <span style={{ flex: 1, minWidth: 40, height: 1, background: 'var(--rule-soft)' }} />
            <Link to="/" className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-faint)', textTransform: 'uppercase', textDecoration: 'none' }}>
              ← Return to the scriptorium
            </Link>
          </div>

          <div className="sourcing-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 56, alignItems: 'center' }}>
            <div>
              <h1 className="serif" style={{ fontSize: 'clamp(44px, 6.6vw, 92px)', lineHeight: 0.98, fontWeight: 500, letterSpacing: '-0.02em' }}>
                <span className="h1-kicker">Tech talent sourcing · hire vetted engineers</span>{' '}
                We know where the <span className="italic" style={{ color: 'var(--vermillion)' }}>good hands</span> are.
              </h1>
              <p className="serif italic" style={{ fontSize: 23, color: 'var(--ink-soft)', maxWidth: 620, lineHeight: 1.5, margin: '26px 0 10px' }}>
                Tech talent sourcing for AI, software, data, and cloud teams.
              </p>
              <p className="hand" style={{ fontSize: 26, color: 'var(--ink-faint)', marginBottom: 32 }}>
                Vetted by engineers who would have to work with them.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="#brief" data-cta="talent-hero-brief" className="btn">Send a Sourcing Brief →</Link>
                <Link to="#join" data-cta="talent-hero-join" className="btn btn-ghost">Join the Bench</Link>
              </div>
              <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 18 }}>
                Reply within 24 hours · no fee to candidates
              </p>
            </div>

            <div style={{ border: '1px solid var(--ink)', padding: 32, background: 'color-mix(in oklch, var(--bg-deep) 30%, var(--bg))' }}>
              {[
                { icon: Layers, label: 'Disciplines sourced', value: 'Six crafts' },
                { icon: Users, label: 'Ways to hire', value: 'Permanent · contract · squad' },
                { icon: Globe, label: 'Where they sit', value: 'Remote-first, EU hours' },
                { icon: ShieldCheck, label: 'Cost to candidates', value: 'None, ever' },
              ].map(({ icon: Icon, label, value }, i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: i < 3 ? '1px solid var(--rule-soft)' : 'none' }}>
                  <div style={{ width: 36, height: 36, border: '1px solid var(--rule)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon className="w-4 h-4" aria-hidden style={{ color: 'var(--vermillion)' }} />
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{label}</div>
                    <div className="serif italic" style={{ fontSize: 18, color: 'var(--ink)' }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── I. The Bench ─────────────────────────────────────────────────── */}
        <section id="bench" className="section">
          <SectionHead
            eyebrow="I. The Bench · Index Manuum"
            plain="Six kinds of role"
            accent="we source"
            sub="We practise the first four ourselves. The other two steer them."
          />
          <div style={{ borderTop: '1px solid var(--ink)' }}>
            {disciplines.map((d) => {
              const svc = services.find((s) => s.id === d.id);
              const { role, stack } = bench[d.id];
              return (
                <div key={d.id} className="role-row">
                  <div>
                    <h3 className="serif" style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.1, color: 'var(--ink)' }}>{d.subtitle}</h3>
                    <p className="sans" style={{ fontSize: 15, color: 'var(--ink-soft)', marginTop: 8 }}>{d.gloss}</p>
                  </div>
                  <div>
                    <p className="serif" style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--ink)' }}>
                      For example, <span className="italic">{role}</span>: {stack.join(', ')}.
                    </p>
                    {svc && <Link to={svc.path} className="link-ink serif italic" style={{ display: 'inline-block', fontSize: 17, marginTop: 10 }}>Or have us build it →<span className="sr-only"> {d.subtitle}</span></Link>}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="serif" style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--ink-soft)', marginTop: 28, maxWidth: 760 }}>
            We also source {ALSO_SOURCED}. Once a brief is open, we share anonymised CVs,
            availability and rates under NDA.
          </p>
          <p className="hand" style={{ fontSize: 25, color: 'var(--ink-faint)', marginTop: 16 }}>
            We don't source sales, finance, or admin. Only these.
          </p>
        </section>

        {/* ── III. The Rite ────────────────────────────────────────────────── */}
        <section id="rite" className="section">
          <SectionHead
            eyebrow="II. The Rite"
            plain="From brief to first months,"
            accent="in five steps"
          />
          <Reveal><Steps steps={rite} min={200} /></Reveal>
        </section>

        {/* ── IV. The Vetting ──────────────────────────────────────────────── */}
        <section id="vetting" className="section full-bleed night">
          <div>
            <div className="vows-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 80, alignItems: 'start' }}>
              {/* Sticky on the grid item itself, so it has the whole row to travel. */}
              <Reveal style={{ position: 'sticky', top: 120 }}>
                <div>
                  <span className="eyebrow">III. The Vetting</span>
                  <h2 className="serif section-title">
                    How we <span className="italic" style={{ color: 'var(--vermillion)' }}>vet engineers</span>
                  </h2>
                  <p className="hand" style={{ fontSize: 25, color: 'var(--ink-faint)', marginTop: 20, maxWidth: 340 }}>
                    Anyone we wouldn't hire ourselves never reaches your inbox.
                  </p>
                  <Link to="#brief" data-cta="talent-brief" className="btn" style={{ marginTop: 28 }}>Send a Sourcing Brief →</Link>
                </div>
              </Reveal>
              <Reveal delay={120}><NumberedRows items={vetting} /></Reveal>
            </div>
          </div>
        </section>

        {/* ── V. Terms of Engagement ───────────────────────────────────────── */}
        <section id="terms" className="section">
          <SectionHead
            eyebrow="IV. Terms of Engagement"
            plain="Three ways"
            accent="to hire"
            sub="Choose by how long you need the person."
          />
          <div className="terms-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
            {engagements.map((m, i) => (
              <div
                key={m.name}
                style={{
                  padding: '36px 30px', display: 'flex', flexDirection: 'column',
                  borderRight: i < engagements.length - 1 ? '1px solid var(--rule)' : 'none',
                  background: m.highlight ? 'color-mix(in oklch, var(--vermillion) 5%, var(--bg))' : 'transparent',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                  <span className="serif italic" style={{ fontSize: 32, color: 'var(--vermillion)', lineHeight: 1 }}>{m.num}</span>
                  <div>
                    <h3 className="serif" style={{ fontSize: 28, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.1 }}>{m.subtitle}</h3>
                    <div lang="la" className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 7 }}>{m.name}</div>
                  </div>
                </div>

                <p className="serif italic" style={{ fontSize: 19, color: 'var(--ink-soft)', lineHeight: 1.45, margin: '22px 0 24px' }}>{m.line}</p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--rule-soft)', paddingTop: 20 }}>
                  {m.includes.map((inc) => (
                    <li key={inc} className="sans" style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
                      <span aria-hidden style={{ color: 'var(--vermillion)', flexShrink: 0 }}>⁜</span> {inc}
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--rule-soft)', paddingTop: 18 }}>
                  <div className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 6 }}>How it is priced</div>
                  <div className="serif italic" style={{ fontSize: 17, color: 'var(--ink)' }}>{m.price}</div>
                  <div className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-faint)', margin: '16px 0 6px' }}>Best for</div>
                  <div className="sans" style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.5 }}>{m.bestFor}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="serif italic" style={{ fontSize: 19, color: 'var(--ink-soft)', textAlign: 'center', marginTop: 28 }}>
            Not sure which? Send the brief and we'll tell you the one we'd choose.
          </p>
        </section>

        {/* ── The Guarantee ────────────────────────────────────────────────── */}
        <section className="section">
          <Reveal>
            <div style={{ border: '1px solid var(--ink)', background: 'color-mix(in oklch, var(--bg-deep) 30%, var(--bg))', position: 'relative', padding: 'clamp(36px, 6vw, 72px)', textAlign: 'center' }}>
              {[{ top: 12, left: 12 }, { top: 12, right: 12 }, { bottom: 12, left: 12 }, { bottom: 12, right: 12 }].map((p, i) => (
                <span key={i} aria-hidden style={{
                  position: 'absolute', ...p, width: 20, height: 20,
                  borderTop: 'top' in p ? '1px solid var(--vermillion)' : 'none',
                  borderBottom: 'bottom' in p ? '1px solid var(--vermillion)' : 'none',
                  borderLeft: 'left' in p ? '1px solid var(--vermillion)' : 'none',
                  borderRight: 'right' in p ? '1px solid var(--vermillion)' : 'none',
                }} />
              ))}
              <span className="eyebrow" style={{ justifyContent: 'center' }}>The Guarantee</span>
              <h2 className="serif section-title">
                Every direct placement carries a <span className="italic" style={{ color: 'var(--vermillion)' }}>replacement guarantee</span>
              </h2>
              <p className="serif" style={{ fontSize: 19, color: 'var(--ink-soft)', lineHeight: 1.6, maxWidth: 720, margin: '22px auto 0' }}>
                If they leave, or you let them go inside the agreed window, we search again at no
                further fee.
              </p>
              <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 22 }}>
                Written into the engagement letter. Not a handshake.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ── VI. FAQ ──────────────────────────────────────────────────────── */}
        <section id="faq" className="section">
          <SectionHead
            eyebrow="V. Questions answered"
            plain="Hiring through us:"
            accent="common questions"
          />
          <div style={{ borderTop: '1px solid var(--ink)', maxWidth: 1000 }}>
            {faqs.map((f, i) => <FaqRow key={f.q} item={f} id={`faq-a-${i}`} />)}
          </div>
        </section>

        {/* ── VII. Dual CTA + forms ────────────────────────────────────────── */}
        <section className="section">
          <SectionHead
            eyebrow="VI. Benediction"
            plain="Hiring, or"
            accent="looking for work?"
            sub="One page is enough. We reply within a day."
          />
          {/* The anchors sit on the form itself, so a CTA lands on its fields. */}
          <div id="brief">
            <div id="join">
              <SourcingForms side={side} setSide={setSide} />
            </div>
          </div>

          <div style={{ marginTop: 72 }}>
            <Ornament />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
