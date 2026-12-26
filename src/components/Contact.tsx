import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ornament } from './monastic';
import { FORM_ENDPOINT, FormError, SuccessPanel, WhatsAppLink, clearDrafts, drafts } from './sourcingUi';
import { leadSource, track } from '../lib/track';
import { services } from '../data/services';
import { platformPlans, retainerPlans } from '../data/pricing';
import { WHATSAPP } from '../lib/site';

const projectTypes = [
  'AI / Machine Learning',
  'Web Application',
  'SaaS Platform',
  'Data Engineering',
  'DevOps / Infrastructure',
  'Managed hosting',
  'Ongoing support (retainer)',
  'Hiring engineers (talent sourcing)',
  'Other',
];

/** /pricing links here as /?plan=<name>#contact; preselect the matching topic. */
const PLAN_TOPIC: Record<string, string> = {
  starter: 'Managed hosting',
  growth: 'Managed hosting',
  scale: 'Managed hosting',
  essential: 'Ongoing support (retainer)',
  professional: 'Ongoing support (retainer)',
  dedicated: 'Ongoing support (retainer)',
  ...Object.fromEntries(services.map((s) => [s.id, s.topic])),
};

const labelClass = 'mono';
const labelStyle: React.CSSProperties = {
  fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-soft)', display: 'block', marginBottom: 8,
};

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** What the clicked button was about, shown above the fields so the visitor can
 *  see it arrived. Prices come from the plans, so they cannot drift. */
function planSubject(plan: string, annual: boolean): string {
  if (plan === 'project') return 'a one-off project';
  if (plan === 'unsure') return 'which plan fits';
  const hosting = platformPlans.find((p) => p.name.toLowerCase() === plan);
  if (hosting) {
    const price = annual ? `${usd.format(hosting.annualPrice)} / mo, billed annually` : `${usd.format(hosting.monthlyPrice)} / mo`;
    return `${hosting.name} hosting, ${price}${plan === 'growth' ? '. 14-day trial, no credit card' : ''}`;
  }
  const retainer = retainerPlans.find((p) => p.name.toLowerCase() === plan);
  return retainer ? `${retainer.name} retainer, ${usd.format(retainer.price)} / mo` : '';
}

/** `topic` preselects the subject on pages about one service. */
export default function Contact({ topic = '' }: { topic?: string }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  // Starts from what they typed on another page or before a Back.
  const [formData, setFormData] = useState({ name: drafts.name ?? '', email: drafts.email ?? '', projectType: topic, message: drafts.letter ?? '' });
  const [plan, setPlan] = useState('');
  const [annual, setAnnual] = useState(false);
  /** The topic the plan filled in; empty once they choose their own. */
  const planTopic = useRef('');
  const { pathname, search, hash, key } = useLocation();
  const successRef = useRef<HTMLDivElement>(null);
  const subject = planSubject(plan, annual);

  // Read the plan after mount: the prerendered HTML has no query string, so
  // using it for the first render would break hydration. `key` re-applies it
  // when the same plan is clicked again. A contact link without a plan clears
  // the last one, and a topic that only that plan had set.
  useEffect(() => {
    if (hash !== '#contact') return;
    const params = new URLSearchParams(search);
    const p = params.get('plan')?.toLowerCase() ?? '';
    const next = PLAN_TOPIC[p] ?? '';
    const last = planTopic.current;
    planTopic.current = next;
    setPlan(p);
    setAnnual(params.get('billing') === 'annual');
    if (next || last) setFormData((prev) => ({ ...prev, projectType: next || topic }));
    setStatus((s) => (s === 'loading' ? s : 'idle'));
  }, [search, hash, key, topic]);

  useEffect(() => {
    if (status !== 'success') return;
    successRef.current?.scrollIntoView({ block: 'center' });
    successRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const billing = platformPlans.some((p) => p.name.toLowerCase() === plan) ? (annual ? 'annual' : 'monthly') : undefined;
    // A form collector on a sleeping host can hang for good; fall through to
    // the error state (which offers the email address) after 15 s.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, plan: plan || undefined, billing, formType: 'contact', page: window.location.pathname, ...leadSource() }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error('Request failed');
      clearDrafts();
      setFormData((prev) => ({ ...prev, message: '' }));
      setStatus('success');
      track('generate_lead', { form_type: 'contact', project_type: formData.projectType, plan: plan || undefined });
    } catch {
      setStatus('error');
      track('form_error', { form_type: 'contact' });
    } finally {
      clearTimeout(timeout);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    // A new topic means the lead is no longer about the plan they clicked. A
    // project or "which plan" enquiry has no topic of its own, so it stays.
    if (e.target.name === 'projectType') { planTopic.current = ''; if (PLAN_TOPIC[plan]) setPlan(''); }
    // Its own key, so a note from a sourcing form does not turn up here.
    else drafts[e.target.name === 'message' ? 'letter' : e.target.name] = e.target.value;
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="section">
      <div style={{ border: '1px solid var(--ink)', padding: 'clamp(28px, 5vw, 72px)', position: 'relative', background: 'color-mix(in oklch, var(--bg-deep) 30%, var(--bg))' }}>
        <div className="benediction-grid" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Contact · Benediction</span>
            <h2 className="serif section-title">
              Tell us what you need <span className="italic" style={{ color: 'var(--vermillion)' }}>built, or fixed</span>
            </h2>
            <p className="serif italic" style={{ fontSize: 22, color: 'var(--ink-soft)', marginTop: 24, maxWidth: 480, lineHeight: 1.5 }}>
              Before we write any code, we write down what we heard, so you can correct it.
            </p>

            <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a href="mailto:contact@bytesmonks.com" className="link-ink serif italic" style={{ fontSize: 18, alignSelf: 'flex-start' }}>
                or write directly → contact@bytesmonks.com
              </a>
              <WhatsAppLink cta="contact" className="link-ink serif italic" style={{ fontSize: 18, alignSelf: 'flex-start' }}>
                or on WhatsApp → {WHATSAPP.label}
              </WhatsAppLink>
              <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
                Reply within 24 hours
              </div>
              {pathname !== '/pricing' && (
                <Link to="/pricing" className="link-ink serif italic" data-cta="contact-pricing" style={{ fontSize: 18, alignSelf: 'flex-start' }}>
                  See plans &amp; prices →
                </Link>
              )}
            </div>
          </div>

          {/* The anchor is on the form, so on a phone a CTA lands on its fields. */}
          <div id="contact">
            {status === 'success' ? (
              <SuccessPanel
                panelRef={successRef}
                heading="Your letter is sealed"
                body={`Thanks for writing. We'll reply to ${formData.email || 'your email'} within 24 hours, from contact@bytesmonks.com.`}
                onReset={() => { setStatus('idle'); setPlan(''); }}
              />
            ) : (
              <form method="post" action={FORM_ENDPOINT} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {subject && (
                  <p role="status" className="serif" style={{ fontSize: 18, lineHeight: 1.45, color: 'var(--ink)', borderLeft: '2px solid var(--vermillion)', paddingLeft: 16 }}>
                    Asking about: {subject}
                  </p>
                )}
                <div>
                  <label htmlFor="name" className={labelClass} style={labelStyle}>Your name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} disabled={status === 'loading'} placeholder="First and last name" className="ms-input" />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass} style={labelStyle}>Your email</label>
                  <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required value={formData.email} onChange={handleChange} disabled={status === 'loading'} placeholder="you@company.com" className="ms-input" />
                </div>
                <div>
                  <label htmlFor="projectType" className={labelClass} style={labelStyle}>What do you need?</label>
                  <select id="projectType" name="projectType" required value={formData.projectType} onChange={handleChange} disabled={status === 'loading'} className="ms-input">
                    <option value="" disabled>Choose one</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className={labelClass} style={labelStyle}>Your message</label>
                  <textarea id="message" name="message" required rows={4} value={formData.message} onChange={handleChange} disabled={status === 'loading'} placeholder="What you're building, and by when…" className="ms-input" style={{ resize: 'vertical', fontStyle: 'normal', fontSize: 18, lineHeight: 1.6 }} />
                </div>

                <button type="submit" disabled={status === 'loading'} className="btn" style={{ justifyContent: 'center' }}>
                  {status === 'loading' ? 'Sealing…' : 'Seal & Send →'}
                </button>

                {status === 'error' && <FormError />}

                <p className="sans" style={{ fontSize: 13, color: 'var(--ink-soft)', textAlign: 'center', lineHeight: 1.5 }}>
                  No spam. No commitment. We use your details to reply. See the{' '}
                  {/* New tab: leaving this page would lose what they typed. */}
                  <Link to="/privacy" target="_blank" rel="noopener" className="link-ink">privacy policy<span className="sr-only"> (opens in a new tab)</span></Link>.
                </p>
              </form>
            )}
          </div>
        </div>

        <div style={{ marginTop: 56 }}>
          <Ornament muted />
        </div>
      </div>
    </section>
  );
}
