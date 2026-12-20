// ─── Case studies, rendered on the home page and on each service page ───────
// `discipline` is the coreDisciplines id the work belongs to.

export interface CaseStudy {
  anno: string;
  title: string;
  category: string;
  discipline: string;
  verse: string;
  problem: string;
  solution: string;
  impact: string;
  measure: string;
  measureUnit: string;
}

export const caseStudies: CaseStudy[] = [
  {
    anno: 'MMXXIV',
    title: 'The Migration of the Cloud',
    category: 'Ars Sustinendi',
    discipline: 'sustinendi',
    verse: 'A faltering infrastructure, moved stone by stone to a new foundation.',
    problem:
      "Their OVH setup couldn't scale and had no safe way to deploy. Production was one bad night from going down.",
    solution:
      'We moved everything to Azure, with backups and GitHub Actions pipelines per environment. The database went to PostgreSQL and we tuned the slow queries.',
    impact:
      'Queries run up to 80% faster. Deploys happen with no downtime, in every environment.',
    measure: '80%',
    measureUnit: 'faster queries, at best',
  },
  {
    anno: 'MMXXIII',
    title: 'A Platform for Young Readers',
    category: 'Ars Fabricandi',
    discipline: 'fabricandi',
    verse: "A children's learning platform, kept alive and growing for its young pupils.",
    problem:
      "A children's learning app was outgrowing its infrastructure. It also needed an admin panel and a game backend that could keep up.",
    solution:
      "We built and still run the cloud infrastructure, with automated backups. We also built the admin panel and the game's backend.",
    impact:
      'The platform keeps up as the user base grows. The team can see what is happening and fix it from the admin panel.',
    measure: 'MMXXIII',
    measureUnit: 'built by us, still run by us',
  },
  {
    anno: 'MMXXV',
    title: 'The Expert Agent',
    category: 'Ars Intelligentia',
    discipline: 'intelligentia',
    verse: "An artificial scribe, reasoning over its master's own books.",
    problem:
      'Users wanted an AI assistant that actually knew their own documents. It also had to handle payments, transcription and analytics.',
    solution:
      "We built an AI Co-Pilot that answers from each user's own knowledge base. Around it: CI/CD, database backups, transcription, payments and analytics.",
    impact:
      'It shipped to production with the automation in place. Users now ask their own books a question instead of digging through files.',
    measure: 'AI',
    measureUnit: 'full-stack agent',
  },
];
