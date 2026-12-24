import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, ExternalLink } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Contact from '../components/Contact';
import { FaqRow } from '../components/sourcingUi';

import { platformPlans, retainerPlans, saasProducts } from '../data/pricing';
import { faqs } from '../data/pricingFaqs';

// Pinned locale: toLocaleString() with the visitor's locale printed '1 999' on
// fr/de browsers against the prerendered '1,999' and broke hydration (#418).
const fmt = new Intl.NumberFormat('en-US');

/** Plan CTAs carry the plan into the form at the foot of this page, which
 *  preselects the topic, so choosing a plan never leaves the page. */
function planHref(name: string, billing?: 'annual' | 'monthly') {
  return { search: `?plan=${encodeURIComponent(name.toLowerCase())}${billing ? `&billing=${billing}` : ''}`, hash: '#contact' };
}

const tariff = [
  { num: 'I', name: 'Projects', line: 'Scope, timeline, deliverables in writing', price: 'by quote', href: '#projects' },
  { num: 'II', name: 'Managed hosting', line: platformPlans.map((p) => p.name).join(', '), price: `from $${fmt.format(platformPlans[0].monthlyPrice)}`, href: '#hosting' },
  { num: 'III', name: 'Engineering hours', line: '20 hours a month to full time', price: `from $${fmt.format(retainerPlans[0].price)}`, href: '#retainers' },
];

// Each line restates the Terms of Service or the Refund Policy; change them together.
const projectTerms = [
  { t: 'Agreed on paper', d: 'Scope, timeline and deliverables go in a Statement of Work we both sign.' },
  { t: 'Paid in stages', d: 'A deposit, then milestones you approve.' },
  { t: 'Yours at the end', d: 'Once the final invoice is paid, everything we built for you is yours. We keep our own tools, libraries and methods.' },
];

const productsForSale = saasProducts.filter((p) => p.status !== 'paused' && p.model !== 'Free to Play');

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: React.ReactNode }) {
  return (
    <div
      style={{ marginBottom: 48, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}
    >
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="serif section-title">{title}</h2>
      </div>
      {subtitle && <p className="serif italic" style={{ fontSize: 17, color: 'var(--ink-soft)', maxWidth: 360 }}>{subtitle}</p>}
    </div>
  );
}

function planCardStyle(highlight: boolean): React.CSSProperties {
  return {
    border: `1px solid ${highlight ? 'var(--ink)' : 'var(--rule)'}`,
    background: highlight ? 'color-mix(in oklch, var(--vermillion) 4%, var(--bg))' : 'var(--bg)',
    boxShadow: highlight ? '6px 6px 0 var(--vermillion)' : 'none',
    padding: '32px 30px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Seo path="/pricing" />
      <Navigation />

      <main id="main" tabIndex={-1}>
      {/* Hero */}
      <section className="section page-hero">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36, flexWrap: 'wrap' }}>
          <span className="eyebrow">The Tariff of the Order</span>
          <span style={{ flex: 1, minWidth: 40, height: 1, background: 'var(--rule-soft)' }} />
          <Link to="/" className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-faint)', textTransform: 'uppercase', textDecoration: 'none' }}>← Return to the scriptorium</Link>
        </div>
        <div className="service-hero" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: 64, alignItems: 'end' }}>
          <div>
            <h1 className="serif" style={{ fontSize: 'clamp(42px, 5.6vw, 80px)', lineHeight: 0.95, fontWeight: 500, letterSpacing: '-0.025em' }}>
              Projects by quote, hosting and hours <span className="italic" style={{ color: 'var(--vermillion)' }}>by the month</span>.
            </h1>
            <p className="serif italic" style={{ fontSize: 22, color: 'var(--ink-soft)', maxWidth: 600, lineHeight: 1.5, marginTop: 24 }}>
              Three ways to buy: we build it, we host and run it, or you take our
              engineering hours each month.
            </p>
            <p className="serif" style={{ fontSize: 17, color: 'var(--ink-soft)', maxWidth: 600, lineHeight: 1.5, marginTop: 14 }}>
              Sourcing is quoted per brief: see <Link to="/talent-sourcing" className="link-ink">talent sourcing</Link> and <Link to="/product-sourcing" className="link-ink">product sourcing</Link>.
            </p>
          </div>

          {/* The tariff at a glance, so a price is on the first screen */}
          <nav aria-label="Prices on this page" style={{ borderBottom: '1px solid var(--ink)' }}>
            {tariff.map((t) => (
              <a key={t.href} href={t.href} className="tariff-row">
                <span className="serif italic" aria-hidden style={{ fontSize: 26, color: 'var(--vermillion)' }}>{t.num}</span>
                <span>
                  <span className="serif" style={{ display: 'block', fontSize: 24, lineHeight: 1.15 }}>{t.name}</span>
                  <span className="sans" style={{ display: 'block', fontSize: 13, color: 'var(--ink-soft)', marginTop: 4 }}>{t.line}</span>
                </span>
                <span className="serif italic" style={{ fontSize: 24, whiteSpace: 'nowrap' }}>{t.price}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Projects: what the home page sells */}
      <section id="projects" className="section">
        <SectionHeader
          eyebrow="I. Projects"
          title={<>A build, quoted <span className="italic" style={{ color: 'var(--vermillion)' }}>before it starts</span></>}
        />
        <ol className="pricing-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, listStyle: 'none', padding: '28px 0 0', borderTop: '1px solid var(--ink)' }}>
          {projectTerms.map((t, i) => (
            <li key={t.t}>
              <span className="mono" aria-hidden style={{ fontSize: 12, color: 'var(--vermillion)' }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="serif" style={{ fontSize: 26, fontWeight: 500, lineHeight: 1.15, margin: '8px 0' }}>{t.t}</h3>
              <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{t.d}</p>
            </li>
          ))}
        </ol>
        <Link to={planHref('project')} data-cta="pricing-project" className="btn" style={{ marginTop: 36 }}>Get a project quote →</Link>
      </section>

      {/* Platform plans */}
      <section id="hosting" className="section">
        <SectionHeader
          eyebrow="II. Managed Hosting"
          title={<>Managed infrastructure <span className="italic" style={{ color: 'var(--vermillion)' }}>plans</span></>}
          subtitle={<>We run your infrastructure. You build the product. <Link to="/services/devops-cloud" className="link-ink">What the work covers</Link></>}
        />

        <div style={{ marginBottom: 36 }}>
          <div style={{ flexShrink: 0 }}>
            <p className="mono" style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 10 }}>Billing cycle</p>
            <div role="group" aria-label="Billing cycle" style={{ display: 'inline-flex', border: '1px solid var(--ink)' }}>
              <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} className="mono" style={{ padding: '12px 20px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', background: !annual ? 'var(--ink)' : 'transparent', color: !annual ? 'var(--bg)' : 'var(--ink-soft)', border: 'none', cursor: 'pointer' }}>Monthly</button>
              <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} className="mono" style={{ padding: '12px 20px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', background: annual ? 'var(--ink)' : 'transparent', color: annual ? 'var(--bg)' : 'var(--ink-soft)', border: 'none', borderLeft: '1px solid var(--ink)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                Annual <span style={{ color: annual ? 'var(--gilt)' : 'var(--sage)' }}>−17%</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pricing-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 32 }}>
          {platformPlans.map((plan) => (
            <div key={plan.name} style={{ position: 'relative' }}>
              <div style={planCardStyle(plan.highlight)}>
                {plan.badge && (
                  <span className="mono" style={{ position: 'absolute', top: -11, left: 24, background: 'var(--vermillion)', color: 'var(--bg)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 12px' }}>{plan.badge}</span>
                )}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6 }}>
                  <span className="serif italic" style={{ fontSize: 30, color: 'var(--vermillion)', lineHeight: 1 }}>{plan.numeral}</span>
                  <p className="serif" style={{ fontSize: 26, fontWeight: 500, color: 'var(--ink)' }}>{plan.name}</p>
                </div>
                <p className="sans" style={{ fontSize: 13, color: 'var(--ink-faint)', lineHeight: 1.5, marginBottom: 24, minHeight: '3em' }}>{plan.description}</p>

                <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--rule-soft)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                    <span className="serif" style={{ fontSize: 22, color: 'var(--ink-faint)' }}>$</span>
                    <span className="serif italic" style={{ fontSize: 56, fontWeight: 500, lineHeight: 0.9, color: 'var(--ink)' }}>{fmt.format(annual ? plan.annualPrice : plan.monthlyPrice)}</span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-faint)', marginBottom: 8 }}>/ mo</span>
                  </div>
                  {annual && <p className="mono" style={{ fontSize: 12, color: 'var(--sage)', marginTop: 6, letterSpacing: '0.06em' }}>Billed annually — ${fmt.format(plan.annualPrice * 12)} / yr</p>}
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {plan.features.map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14 }}>
                      {f.included ? <Check className="w-4 h-4" aria-hidden style={{ color: 'var(--sage)', flexShrink: 0, marginTop: 2 }} /> : <Minus className="w-4 h-4" aria-hidden style={{ color: 'var(--ink-faint)', flexShrink: 0, marginTop: 2 }} />}
                      <span className="sans" style={{ color: f.included ? 'var(--ink)' : 'var(--ink-faint)', textDecoration: f.included ? 'none' : 'line-through' }}>
                        {!f.included && <span className="sr-only">Not included: </span>}
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link to={planHref(plan.name, annual ? 'annual' : 'monthly')} data-cta={`plan-${plan.name.toLowerCase()}`} className={plan.highlight ? 'btn' : 'btn btn-ghost'} style={{ justifyContent: 'center' }}>{plan.cta}</Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <span>⁜ Each button opens the form below; we reply within a day</span>
          <span>⁜ 14-day trial on Growth, no credit card</span>
          <span>⁜ No setup fees</span>
          <span>⁜ Cancel any time</span>
          <span>⁜ Secure payments — VAT invoices included</span>
        </p>
      </section>

      {/* Retainers */}
      <section id="retainers" className="section full-bleed" style={{ background: 'color-mix(in oklch, var(--bg-deep) 40%, var(--bg))' }}>
        <div>
          <SectionHeader
            eyebrow="III. Engineering Hours"
            title={<>Engineering <span className="italic" style={{ color: 'var(--vermillion)' }}>retainers</span></>}
            subtitle={<>Hours for <Link to="/services/custom-software-development" className="link-ink">software</Link>, <Link to="/services/ai-development" className="link-ink">AI</Link> or <Link to="/services/data-engineering" className="link-ink">data</Link> work, billed monthly. Pause or cancel with 14 days' notice.</>}
          />

          <div className="pricing-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {retainerPlans.map((plan) => (
              <div key={plan.name}>
                <div style={planCardStyle(plan.highlight)}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6 }}>
                    <span className="serif italic" style={{ fontSize: 30, color: 'var(--vermillion)', lineHeight: 1 }}>{plan.numeral}</span>
                    <div>
                      <p className="serif" style={{ fontSize: 26, fontWeight: 500, color: 'var(--ink)' }}>{plan.name}</p>
                      <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 4 }}>{plan.hours}</p>
                    </div>
                  </div>
                  <p className="sans" style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.55, margin: '14px 0 20px', minHeight: '3.1em' }}>{plan.description}</p>

                  <div style={{ marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--rule-soft)' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                      <span className="serif" style={{ fontSize: 22, color: 'var(--ink-faint)' }}>$</span>
                      <span className="serif italic" style={{ fontSize: 56, fontWeight: 500, lineHeight: 0.9, color: 'var(--ink)' }}>{fmt.format(plan.price)}</span>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--ink-faint)', marginBottom: 8 }}>/ mo</span>
                    </div>
                    <p className="mono" style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 6, letterSpacing: '0.04em' }}>Billed monthly · cancel with 14 days' notice</p>
                  </div>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                    {plan.services.map((s, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14 }}>
                        <Check className="w-4 h-4" aria-hidden style={{ color: 'var(--sage)', flexShrink: 0, marginTop: 2 }} />
                        <span className="sans" style={{ color: 'var(--ink)' }}>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginBottom: 24, padding: '12px 16px', borderLeft: '2px solid var(--vermillion)', background: 'color-mix(in oklch, var(--bg-deep) 40%, transparent)' }}>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--ink-soft)', letterSpacing: '0.04em' }}>Response SLA: <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{plan.sla}</span></span>
                  </div>

                  <Link to={planHref(plan.name)} data-cta={`retainer-${plan.name.toLowerCase()}`} className={plan.highlight ? 'btn' : 'btn btn-ghost'} style={{ justifyContent: 'center' }}>Get Started</Link>
                </div>
              </div>
            ))}
          </div>

          <p className="serif italic" style={{ marginTop: 28, fontSize: 17, color: 'var(--ink-soft)' }}>
            Not sure which plan fits? <Link to={planHref('unsure')} data-cta="pricing-unsure" className="link-ink">Tell us what you're running</Link> and we'll name one.
          </p>
        </div>
      </section>

      {/* Our own products, once one is live and has a price */}
      {productsForSale.length > 0 && <section className="section">
        <SectionHeader
          eyebrow="IV. Our Own Products"
          title={<>Built for <span className="italic" style={{ color: 'var(--vermillion)' }}>ourselves</span></>}
          subtitle="We ship and run our own work too."
        />

        <div className="pricing-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          {productsForSale.map((product) => (
            <div key={product.name}>
              <div style={{ border: '1px solid var(--rule)', background: 'var(--bg)', padding: '30px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 44, height: 44, border: '1px solid var(--rule)', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-deep)' }}>
                      {product.logoImg ? <img src={product.logoImg} alt={`${product.name} logo`} width={240} height={240} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span className="serif italic" style={{ color: 'var(--vermillion)', fontSize: 18 }}>{product.name[0]}</span>}
                    </div>
                    <div>
                      <p className="serif" style={{ fontSize: 22, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.1 }}>{product.name}</p>
                      <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginTop: 4 }}>{product.tagline}</p>
                    </div>
                  </div>
                  <span className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--vermillion)', border: '1px solid var(--vermillion)', padding: '4px 8px', flexShrink: 0 }}>{product.model}</span>
                </div>

                <p className="sans" style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-soft)', marginBottom: 24 }}>{product.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${product.tiers.length}, 1fr)`, gap: 10, marginBottom: 20 }}>
                  {product.tiers.map((tier) => (
                    <div key={tier.name} style={{ border: `1px solid ${tier.highlight ? 'var(--vermillion)' : 'var(--rule)'}`, background: tier.highlight ? 'color-mix(in oklch, var(--vermillion) 5%, var(--bg))' : 'var(--bg)', padding: '12px', textAlign: 'center' }}>
                      <p className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: tier.highlight ? 'var(--vermillion)' : 'var(--ink-faint)', marginBottom: 6 }}>{tier.name}</p>
                      <p className="serif italic" style={{ fontSize: 22, fontWeight: 500, color: 'var(--ink)', lineHeight: 1, marginBottom: 6 }}>{tier.price}</p>
                      <p className="sans" style={{ fontSize: 12, color: 'var(--ink-faint)', lineHeight: 1.3 }}>{tier.unit}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 'auto', paddingTop: 8 }}>
                  {product.freeTrial ? <span className="mono" style={{ fontSize: 12, letterSpacing: '0.04em', color: 'var(--sage)' }}>⁜ {product.freeTrial}</span> : <span />}
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="link-ink serif italic" style={{ fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    {product.cta ?? 'Visit'} <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>}

      {/* FAQ */}
      <section className="section">
        <div style={{ marginBottom: 40 }}>
          <span className="eyebrow">Common Questions</span>
          <h2 className="serif section-title">
            Billing, trials <span className="italic" style={{ color: 'var(--vermillion)' }}>and refunds</span>
          </h2>
        </div>
        <div style={{ maxWidth: 820 }}>
          {faqs.map((item, i) => <FaqRow key={i} item={item} id={`pricing-faq-${i}`} />)}
        </div>
      </section>

      <Contact />
      </main>

      <Footer />
    </div>
  );
}
