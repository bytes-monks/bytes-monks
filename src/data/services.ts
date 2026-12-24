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
  /** What we build: the name, and what the client gets. An example only where one exists. */
  works: { t: string; d: string }[];
  /** Questions only this page answers. Facts come from the case studies and plans. */
  faqs: FaqItem[];
}

const [starter, growth, scale] = platformPlans;
const [essential, , dedicated] = retainerPlans;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Built from the plans, so the answer cannot disagree with the pricing page. */
const costFaq = (what: string): FaqItem => ({
  q: `How much does ${what} cost?`,
  a: `A project is quoted in writing before it starts. Monthly retainers run from ${usd(essential.price)} for 20 hours to ${usd(dedicated.price)} for a full-time equivalent.`,
});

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
    works: [
      { t: 'Custom AI systems', d: 'The model and everything around it. For AI Xperts that meant payments, transcription, analytics and backups.' },
      { t: 'LLM integrations', d: 'A language model added to software you already run, so people use it where they already work.' },
      { t: 'Chatbots & agents', d: "Assistants that answer from your own documents, like the Co-Pilot we built for AI Xperts." },
      { t: 'CV-to-role matching', d: 'A pipeline that reads CVs, compares them with the role, and returns a ranked list.' },
      { t: 'Workflow automation', d: 'Repeated manual steps turned into a job that runs on its own.' },
    ],
    faqs: [
      { q: 'Can an AI assistant answer from our own documents?', a: "Yes. For AI Xperts we built an AI Co-Pilot that answers from each user's own knowledge base, and it runs in production." },
      { q: 'What does an AI product need besides the model?', a: 'Whatever lets it run as a product. On the AI Xperts Co-Pilot we built payments, transcription, analytics, CI/CD and database backups.' },
      costFaq('AI development'),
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
    works: [
      { t: 'Web applications', d: 'An app your customers or your team open in the browser, from the first screen to the server behind it.' },
      { t: 'SaaS platforms', d: 'A product with accounts, payments and an admin panel, ready to sell by subscription.' },
      { t: 'Backend architecture', d: "The server, database and jobs behind your product. For Khotoua we built the game's backend." },
      { t: 'API development', d: 'Endpoints that your app, your partners and your other systems can call.' },
      { t: 'Mobile apps', d: 'Phone apps and the backend they talk to. Our own game, Cosmo Eats Stars, is on Google Play.' },
    ],
    faqs: [
      { q: 'Can you build custom software in stages?', a: "Yes. We start with the smallest version that's actually useful, and add to it from there." },
      { q: 'Who maintains the software after launch?', a: `We can, if you want. You can keep us on a retainer. ${essential.name} is ${essential.hours} for ${usd(essential.price)}, and covers bug fixes, small features and security updates.` },
      costFaq('custom software development'),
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
    works: [
      { t: 'Data pipelines', d: 'Scheduled jobs that collect data from your systems, clean it, and put it where you need it.' },
      { t: 'Vector search', d: 'Search by meaning instead of exact words, so an AI assistant finds the right passage in your documents.' },
      { t: 'Analytics systems', d: 'What happens in your product, recorded and shown as numbers your team can read.' },
      { t: 'AI-driven insights', d: 'Models that sort, summarise or flag your data, so nobody has to read every row.' },
      { t: 'Data warehousing', d: 'One database that holds the figures from all your tools, ready to query.' },
    ],
    faqs: [
      { q: 'Can you speed up a slow database?', a: 'Yes. On one migration we moved the database to PostgreSQL and tuned the slow queries, and queries ran up to 80% faster.' },
      costFaq('data engineering'),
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
    works: [
      { t: 'Cloud deployment', d: 'Your product set up on a cloud provider, or moved to another one. We took one client from OVH to Azure.' },
      { t: 'Docker & Kubernetes', d: 'Your services packed in containers, so they run the same way on a laptop and in production.' },
      { t: 'CI/CD pipelines', d: 'Every change tested and deployed by a script, with a separate pipeline for each environment.' },
      { t: 'Performance tuning', d: 'Slow queries found and fixed. On one migration they ran up to 80% faster.' },
      { t: 'Monitoring & logging', d: 'Uptime checks, logs and alerts, so you know when something breaks.' },
    ],
    faqs: [
      { q: 'Can you move us to another cloud provider?', a: 'Yes. We moved one client from OVH to Azure, with backups and GitHub Actions pipelines for each environment.' },
      { q: 'How much does managed cloud hosting cost?', a: `From ${usd(starter.monthlyPrice)} a month for up to two services, with CI/CD, SSL and uptime checks. ${growth.name} is ${usd(growth.monthlyPrice)} and ${scale.name} is ${usd(scale.monthlyPrice)}.` },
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
    q: 'Who owns the code?',
    a: 'You do, once the final invoice is paid. We keep our own tools, libraries and methods.',
  },
  {
    q: 'Who does the work?',
    a: 'Senior engineers. No juniors learning on your budget, and you see every piece of work as it ships.',
  },
];
