import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Boxes, ClipboardCheck, Factory, Ship } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import { NumberedRows, Ornament, Reveal, Steps } from '../components/monastic';
import { Field, FaqRow, SectionHead, SuccessPanel, useFormSubmit, FormError, FORM_ENDPOINT, MoreDetails, WhatsAppLink } from '../components/sourcingUi';
import {
  assay, categories, faqs, handled, passage, refusals, theBalance, tradeModels,
} from '../data/productSourcing';
import { WHATSAPP } from '../lib/site';

type Door = 'quote' | 'inspection';

// ─── The two doors ────────────────────────────────────────────────────────────

function BriefForms({ door, setDoor }: { door: Door; setDoor: (d: Door) => void }) {
  const { status, submit, reset, successRef, disabled } = useFormSubmit(
    door === 'quote' ? 'sourcing-quote' : 'inspection-request'
  );

  const tab = (key: Door, label: string) => (
    <button
      key={key}
      onClick={() => setDoor(key)}
      disabled={disabled}
      aria-pressed={door === key}
      className="mono"
      style={{
        flex: 1, padding: '14px 18px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase',
        cursor: 'pointer', border: '1px solid var(--ink)', borderWidth: '0 0 0 1px',
        background: door === key ? 'var(--ink)' : 'transparent',
        color: door === key ? 'var(--bg)' : 'var(--ink-soft)', transition: 'all 0.25s ease',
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
        heading={door === 'quote' ? 'Your brief is sealed.' : 'Your supplier is entered.'}
        body={
          door === 'quote'
            ? 'We read every brief and reply within a day, with a plan or an honest no.'
            : 'We will write with what an inspection covers and what it costs.'
        }
      />
    );
  }

  return (
    <div style={{ border: '1px solid var(--ink)', background: 'var(--bg)' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--ink)' }}>
        {tab('quote', 'I need sourcing')}
        {tab('inspection', 'I need inspection')}
      </div>

      <form method="post" action={FORM_ENDPOINT} onSubmit={submit} key={door} className="form-grid" style={{ padding: 'clamp(24px, 4vw, 40px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Field id="name" label="Your name" placeholder="First and last name" required disabled={disabled} />
        <Field id="email" label="Your email" type="email" placeholder="you@company.com" required disabled={disabled} />
        <Field id="company" label="Company" placeholder="Company or shop" disabled={disabled} />

        {door === 'quote' ? (
          <>
            <Field id="product" label="Product you want sourced" placeholder="A link or a description" required disabled={disabled} />
            <Field id="quantity" label="Quantity" placeholder="500 pieces, or your best guess" disabled={disabled} />
            <MoreDetails>
            <Field id="family" label="Product category" disabled={disabled} options={[...categories.map((c) => c.subtitle), 'Not sure yet']} />
            <Field id="targetPrice" label="Target price per piece, delivered" placeholder="Per piece, or “tell us the market”" disabled={disabled} />
            <Field id="branding" label="Branding" disabled={disabled} options={['Plain, unbranded', 'Our logo on the product', 'Our own packaging', 'Full private label']} />
            <Field id="destination" label="Delivery city and country" placeholder="City and country" disabled={disabled} />
            <Field id="incoterm" label="Shipping terms (Incoterm)" disabled={disabled} options={['EXW', 'FOB', 'CIF', 'DDP', 'Tell me which to use']} />
            <Field id="timing" label="When you need it" placeholder="A date, or “as soon as it’s right”" disabled={disabled} />
            <Field id="spec" label="Spec or drawings" placeholder="Link to a file, if you have one" disabled={disabled} />
            </MoreDetails>
          </>
        ) : (
          <>
            <Field id="supplier" label="Supplier name and city" placeholder="Factory or trading company" required disabled={disabled} />
            <Field id="product" label="What they are making for you" placeholder="Product and quantity" required disabled={disabled} />
            <Field id="orderValue" label="Order value, roughly" placeholder="So we can size the inspection" disabled={disabled} />
            <Field id="shipDate" label="When it ships" placeholder="A date, if you have one" disabled={disabled} />
            <Field id="specOrPo" label="Link to your spec or PO" placeholder="Anything the goods must match" disabled={disabled} />
          </>
        )}

        <div style={{ gridColumn: '1 / -1' }}>
          <Field id="message" label="Anything else" placeholder="Anything else we should know before we start looking…" textarea disabled={disabled} />
        </div>

        <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="submit" disabled={disabled} className="btn" style={{ justifyContent: 'center' }}>
            {disabled ? 'Sealing…' : door === 'quote' ? 'Seal & Send →' : 'Send the supplier to us →'}
          </button>
          {status === 'error' && <FormError />}
          <WhatsAppLink cta="product" className="link-ink serif italic" style={{ fontSize: 18, alignSelf: 'center' }}>
            or ask on WhatsApp → {WHATSAPP.label}
          </WhatsAppLink>
          <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', textAlign: 'center' }}>
            {door === 'quote' ? 'Photos? Email them after · no obligation' : 'Inspection only · no sourcing fee'}
          </p>
        </div>
      </form>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProductSourcing() {
  const [door, setDoor] = useState<Door>('quote');
  const { hash, key } = useLocation();

  // The hash picks the form. `key` re-applies it when the same link is clicked again.
  useEffect(() => {
    if (hash === '#inspect') setDoor('inspection');
    if (hash === '#brief') setDoor('quote');
  }, [hash, key]);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Seo path="/product-sourcing" />
      <Navigation />

      <main id="main" tabIndex={-1}>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="section page-hero">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40, flexWrap: 'wrap' }}>
            <span className="eyebrow">Ars Mercatoria · Product Sourcing from China</span>
            <span style={{ flex: 1, minWidth: 40, height: 1, background: 'var(--rule-soft)' }} />
            <Link to="/" className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-faint)', textTransform: 'uppercase', textDecoration: 'none' }}>
              ← Return to the scriptorium
            </Link>
          </div>

          <div className="sourcing-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 56, alignItems: 'center' }}>
            <div>
              <h1 className="serif" style={{ fontSize: 'clamp(44px, 6.6vw, 92px)', lineHeight: 0.98, fontWeight: 500, letterSpacing: '-0.02em' }}>
                <span className="h1-kicker">China product sourcing &amp; import agent</span>{' '}
                We go and see the <span className="italic" style={{ color: 'var(--vermillion)' }}>factory floor</span>.
              </h1>
              <p className="serif italic" style={{ fontSize: 23, color: 'var(--ink-soft)', maxWidth: 620, lineHeight: 1.5, margin: '26px 0 10px' }}>
                Product sourcing from China, for buyers in the EU and Tunisia.
              </p>
              <p className="hand" style={{ fontSize: 26, color: 'var(--ink-faint)', marginBottom: 32 }}>
                Photos from the floor, not from the brochure.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="#brief" data-cta="product-hero-quote" className="btn">Request a Sourcing Quote →</Link>
                <Link to="#inspect" data-cta="product-hero-inspection" className="btn btn-ghost">Inspect a supplier I found</Link>
              </div>
              <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 18 }}>
                Reply within 24 hours · no obligation
              </p>
            </div>

            <div style={{ border: '1px solid var(--ink)', padding: 32, background: 'color-mix(in oklch, var(--bg-deep) 30%, var(--bg))' }}>
              {[
                { icon: Boxes, label: 'Goods we source', value: 'Six families' },
                { icon: Factory, label: 'Who we buy from', value: 'Factories, not phone numbers' },
                { icon: ClipboardCheck, label: 'Before you pay the balance', value: 'Inspection, with photos' },
                { icon: Ship, label: 'Getting it to you', value: 'Freight and customs handled' },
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

        {/* ── I. What we source ────────────────────────────────────────────── */}
        <section id="categories" className="section">
          <SectionHead
            eyebrow="I. What we source"
            plain="Six kinds of goods"
            accent="we source"
            sub="We buy things that ship in boxes and survive the journey."
          />
          <div className="sourcing-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid var(--ink)', borderLeft: '1px solid var(--rule)' }}>
            {categories.map((c) => (
              <div key={c.id} style={{ padding: '30px 28px', borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
                  <span className="serif italic" style={{ fontSize: 30, color: 'var(--vermillion)', lineHeight: 1 }}>{c.num}</span>
                  <span className="serif" aria-hidden style={{ fontSize: 22, color: 'var(--ink-trace)' }}>{c.sigil}</span>
                </div>
                <h3 className="serif" style={{ fontSize: 25, fontWeight: 500, color: 'var(--ink)', marginTop: 14, lineHeight: 1.15 }}>{c.subtitle}</h3>
                <div lang="la" className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 8 }}>{c.name}</div>
                <p className="sans" style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.6, marginTop: 14 }}>{c.gloss}</p>
              </div>
            ))}
          </div>
          <p className="hand" style={{ fontSize: 25, color: 'var(--ink-faint)', marginTop: 24 }}>
            No food, no medicine, no counterfeits. Ever.
          </p>
        </section>

        {/* ── II. The Passage ──────────────────────────────────────────────── */}
        <section id="passage" className="section">
          <SectionHead
            eyebrow="II. The Passage"
            plain="From spec to delivery,"
            accent="in six steps"
            sub="The same for one carton or one container."
          />
          <Reveal><Steps steps={passage} min={320} /></Reveal>
        </section>

        {/* ── III. The Assay ───────────────────────────────────────────────── */}
        <section id="assay" className="section full-bleed night">
          <div>
            <div className="vows-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 80, alignItems: 'start' }}>
              {/* Sticky on the grid item itself, so it has the whole row to travel. */}
              <Reveal style={{ position: 'sticky', top: 120 }}>
                <div>
                  <span className="eyebrow">III. The Assay</span>
                  <h2 className="serif section-title">
                    How we <span className="italic" style={{ color: 'var(--vermillion)' }}>check quality</span>
                  </h2>
                  <p className="hand" style={{ fontSize: 25, color: 'var(--ink-faint)', marginTop: 20, maxWidth: 340 }}>
                    If we wouldn’t accept the carton, it doesn’t leave China.
                  </p>
                  <Link to="#brief" data-cta="product-quote" className="btn" style={{ marginTop: 28 }}>Request a Sourcing Quote →</Link>
                </div>
              </Reveal>
              <Reveal delay={120}><NumberedRows items={assay} /></Reveal>
            </div>
          </div>
        </section>

        {/* ── IV. The Refusals ─────────────────────────────────────────────── */}
        <section className="section">
          <SectionHead
            eyebrow="IV. The Refusals"
            plain="Four things we"
            accent="turn down"
            sub="What a house will not do says more than what it will."
          />
          <div style={{ maxWidth: 900 }}><NumberedRows items={refusals} /></div>
        </section>

        {/* ── V. What we handle ────────────────────────────────────────────── */}
        <section className="section">
          <SectionHead
            eyebrow="V. What we handle"
            plain="Eight jobs"
            accent="we take off your desk"
          />
          <ul className="handled-grid" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 56px', borderTop: '1px solid var(--ink)' }}>
            {handled.map((h, i) => (
              <li key={h.t} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 14, alignItems: 'baseline', padding: '18px 0', borderBottom: '1px solid var(--rule-soft)' }}>
                <span className="mono" aria-hidden style={{ fontSize: 12, color: 'var(--vermillion)', letterSpacing: '0.1em' }}>{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="serif" style={{ fontSize: 20, color: 'var(--ink)', fontWeight: 500 }}>{h.t}</span>
                  <span className="sans" style={{ display: 'block', fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.55, marginTop: 4 }}>{h.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── VI. Terms of Engagement ──────────────────────────────────────── */}
        <section id="terms" className="section">
          <SectionHead
            eyebrow="VI. Terms of Engagement"
            plain="Three ways"
            accent="to buy"
            sub="Choose by how much of the import you want to carry yourself."
          />
          <div className="terms-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
            {tradeModels.map((m, i) => (
              <div
                key={m.name}
                style={{
                  padding: '36px 30px', display: 'flex', flexDirection: 'column',
                  borderRight: i < tradeModels.length - 1 ? '1px solid var(--rule)' : 'none',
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
            Not sure which? Send the brief and we’ll tell you which one we’d choose.
          </p>
        </section>

        {/* ── The Balance ──────────────────────────────────────────────────── */}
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
              <span className="eyebrow" style={{ justifyContent: 'center' }}>{theBalance.eyebrow}</span>
              <h2 className="serif section-title">
                {theBalance.plain} <span className="italic" style={{ color: 'var(--vermillion)' }}>{theBalance.accent}</span>
              </h2>
              <p className="serif" style={{ fontSize: 19, color: 'var(--ink-soft)', lineHeight: 1.6, maxWidth: 720, margin: '22px auto 0' }}>
                {theBalance.body}
              </p>
              <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 22 }}>
                {theBalance.micro}
              </p>
            </div>
          </Reveal>
        </section>

        {/* ── VII. FAQ ─────────────────────────────────────────────────────── */}
        <section id="faq" className="section">
          <SectionHead
            eyebrow="VII. Questions answered"
            plain="Buying from China:"
            accent="common questions"
          />
          <div style={{ borderTop: '1px solid var(--ink)', maxWidth: 1000 }}>
            {faqs.map((f, i) => <FaqRow key={f.q} item={f} id={`ps-faq-${i}`} />)}
          </div>
        </section>

        {/* ── VIII. Benediction ────────────────────────────────────────────── */}
        <section className="section">
          <SectionHead
            eyebrow="VIII. Benediction"
            plain="Tell us what you want"
            accent="made"
            sub="One page is enough. Product, quantity, and where it ships."
          />
          {/* The anchors sit on the form itself, so a CTA lands on its fields. */}
          <div id="brief">
            <div id="inspect">
              <BriefForms door={door} setDoor={setDoor} />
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
