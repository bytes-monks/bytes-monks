// ─── The four in-house services, one landing page each ──────────────────────
// Rendered as tabs on the home page (src/components/Services.tsx) and as a page
// per service (src/pages/ServicePage.tsx). ROUTES in src/lib/site.ts and the
// router in src/routes.tsx are both built from this list.

import { coreDisciplines, type Discipline } from './disciplines';
import type { FaqItem } from './pricingFaqs';
import { platformPlans, retainerPlans } from './pricing';

interface ServiceCopy {
  /** Discipline id from coreDisciplines. */
  id: string;
  path: string;
  /** Matching option in the contact form's "What do you need?" select. */
  topic: string;
  /** The search phrase the page is built around; used as the H1. */
  headline: string;
  title: string;
  description: string;
  keywords: string;
  oath: string;
  gloss: string;
  works: string[];
  /** Questions only this page answers. Facts come from the case studies and plans. */
  faqs: FaqItem[];
}

const [starter, growth, scale] = platformPlans;
const [essential] = retainerPlans;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export type Service = Discipline & ServiceCopy;

const copy: ServiceCopy[] = [
  {
    id: 'intelligentia',
    path: '/services/ai-development',
    topic: 'AI / Machine Learning',
    headline: 'AI development: LLM agents, chatbots & automation',
    title: 'AI Development Company: LLM Agents & Automation | Bytes Monks',
    description:
      'We build AI agents, LLM integrations, chatbots, CV-matching pipelines and workflow automation, and run them in production. From engineers in Tunis.',
    keywords:
      'AI development company, LLM agent development, AI chatbot development, RAG development, workflow automation, machine learning engineers, AI development Tunisia',
    oath: 'To make machines think, and keep them honest.',
    gloss:
      'We build LLM agents, CV-matching pipelines, and automation that runs without a babysitter.',
    works: ['Custom AI systems', 'LLM integrations', 'Chatbots & agents', 'CV-to-role matching', 'Workflow automation'],
    faqs: [
      { q: 'Can it answer from our own documents?', a: "Yes. We built an AI Co-Pilot that answers from each user's own knowledge base, and it runs in production." },
      { q: 'What do you build around the model?', a: 'Whatever it needs to run as a product. On that project: payments, transcription, analytics, CI/CD and database backups.' },
    ],
  },
  {
    id: 'fabricandi',
    path: '/services/custom-software-development',
    topic: 'Web Application',
    headline: 'Custom software development: web apps, SaaS & APIs',
    title: 'Custom Software Development: Web Apps, SaaS & APIs | Bytes Monks',
    description:
      'Custom web applications, SaaS platforms, APIs, backends and mobile apps. We start with the smallest useful version, then build and run it with you.',
    keywords:
      'custom software development, web application development, SaaS development company, API development, backend development, mobile app development, software development company Tunis',
    oath: 'To make things that work, and keep working.',
    gloss:
      "Web apps, SaaS platforms, APIs, and mobile apps. We start with the smallest version that's actually useful.",
    works: ['Web applications', 'SaaS platforms', 'Backend architecture', 'API development', 'Mobile apps'],
    faqs: [
      { q: 'Do we have to build it all at once?', a: "No. We start with the smallest version that's actually useful, and add to it from there." },
      { q: 'Who fixes it afterwards?', a: `You can keep us on a retainer. ${essential.name} is ${essential.hours} for ${usd(essential.price)}, and covers bug fixes, small features and security updates.` },
    ],
  },
  {
    id: 'datarum',
    path: '/services/data-engineering',
    topic: 'Data Engineering',
    headline: 'Data engineering: pipelines, warehouses & vector search',
    title: 'Data Engineering Services: Pipelines & Vector Search | Bytes Monks',
    description:
      'Data pipelines, data warehousing, vector search and analytics systems. Raw data goes in, numbers your team can read come out.',
    keywords:
      'data engineering services, data pipeline development, data warehousing, vector database, vector search, analytics engineering, ETL development',
    oath: 'To render the unseen legible.',
    gloss:
      'Pipelines, warehouses, and vector stores. Raw data goes in, numbers your team can actually read come out.',
    works: ['Data pipelines', 'Vector search', 'Analytics systems', 'AI-driven insights', 'Data warehousing'],
    faqs: [
      { q: 'Our database is slow. Can you fix that?', a: 'We have done it before. On one migration we moved the database to PostgreSQL and tuned the slow queries, and queries ran up to 80% faster.' },
    ],
  },
  {
    id: 'sustinendi',
    path: '/services/devops-cloud',
    topic: 'DevOps / Infrastructure',
    headline: 'DevOps & cloud: CI/CD, Kubernetes & managed hosting',
    title: 'DevOps & Managed Cloud Services: CI/CD & Kubernetes | Bytes Monks',
    description:
      'Cloud migration, Docker and Kubernetes, CI/CD pipelines, monitoring and managed hosting. Deploys with no maintenance window.',
    keywords:
      'DevOps services, managed cloud hosting, cloud migration, CI/CD pipeline setup, Kubernetes consulting, Azure migration, infrastructure monitoring',
    oath: 'To keep the vigil, and keep it well.',
    gloss:
      "Deploys that need no maintenance window, and CI/CD that actually runs. Production doesn't care what time it is.",
    works: ['Cloud deployment', 'Docker & Kubernetes', 'CI/CD pipelines', 'Performance tuning', 'Monitoring & logging'],
    faqs: [
      { q: 'Can you move us to another cloud?', a: 'Yes. We moved one client from OVH to Azure, with backups and GitHub Actions pipelines for each environment.' },
      { q: 'What does managed hosting cost?', a: `From ${usd(starter.monthlyPrice)} a month for up to two services, with CI/CD, SSL and uptime checks. ${growth.name} is ${usd(growth.monthlyPrice)} and ${scale.name} is ${usd(scale.monthlyPrice)}.` },
    ],
  },
];

export const services: Service[] = coreDisciplines.map((d) => {
  const c = copy.find((x) => x.id === d.id);
  if (!c) throw new Error(`services.ts: no copy for discipline ${d.id}`);
  return { ...d, ...c };
});

/** Questions every service page answers; each claim is one the site already makes. */
export const serviceFaqs: FaqItem[] = [
  {
    q: 'How does a project start?',
    a: "You tell us what you're building or what broke, through the form or by email. We reply within a day. Before we write any code, we write down what we heard, so you can tell us where we got it wrong.",
  },
  {
    q: 'Who runs it after launch?',
    a: 'We can. We host and run products on managed platform plans, and sell engineering hours by the month on a retainer with a stated response time. Both are priced on the pricing page.',
  },
  {
    q: 'Who does the work?',
    a: 'Senior engineers. No juniors learning on your budget, and you see every piece of work as it ships.',
  },
];
