// ─── Client quotes, rendered on the home page and on the matching service page ──

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  house: string;
  photo: string | null;
  /** coreDisciplines id, only where the quote is plainly about that service. */
  discipline?: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Bytes Monks handles all of our infrastructure. The technical depth and business understanding they bring is exceptional.',
    author: 'Iheb Lourimi',
    role: 'Chief Executive',
    house: 'DM Nova',
    photo: '/clients/iheb_lourimi.webp',
    discipline: 'sustinendi',
  },
  {
    quote:
      'Working with them felt like having a true technical partner. They delivered our platform on time and exceeded every expectation.',
    author: 'Seif Esslam Bensib',
    role: 'Lead Game Developer',
    house: 'Khotoua',
    photo: null,
    discipline: 'fabricandi',
  },
  {
    quote:
      'The quality of code and architecture they produced set a new standard for our engineering team. Highly recommended.',
    author: 'Mootaz Zemmel',
    role: 'Software Engineer',
    house: 'elBaladiya.tn',
    photo: '/clients/mootaz_zemmel.webp',
  },
];

/** Clients, confirmed by the owner on 2026-12-24. */
export const patrons = [
  { name: 'Rakam AI', url: 'https://rakam.ai/' },
  { name: 'DM Nova', url: 'https://dmnova.tech/' },
  { name: 'Khotoua', url: 'https://khotoua.com/' },
  { name: 'Jetfi Systems', url: 'https://jetfisystems.de/' },
  { name: 'NLKit', url: 'https://www.nlkit.com/' },
  { name: 'elBaladiya.tn', url: 'https://elbaladiya.tn/home' },
  { name: 'AI Xperts', url: 'https://www.ai-xperts.io/' },
];
