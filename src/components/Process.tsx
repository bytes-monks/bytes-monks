import { Reveal, Steps } from './monastic';
import { SectionHead } from './sourcingUi';

export const processSteps = [
  {
    num: 'I',
    title: 'Audiamus',
    en: 'We understand',
    body: 'We read the problem before we write anything. Then we write down what we heard, so you can tell us where we got it wrong.',
    practice: 'Discovery · architecture mapping · written RFC',
  },
  {
    num: 'II',
    title: 'Disponamus',
    en: 'We architect',
    body: 'We draw the system before we build it. Every boundary and dependency gets a name and a written reason for being there.',
    practice: 'System design · data modeling · ADRs',
  },
  {
    num: 'III',
    title: 'Scribamus',
    en: 'We build',
    body: 'We write the code with care. Tests before conclusions, reviews before merges — and you see every piece as it ships.',
    practice: 'Iterative builds · rigorous tests · clean code',
  },
  {
    num: 'IV',
    title: 'Custodiamus',
    en: 'We keep vigil',
    body: "Launch isn't the end. We keep watching, and your support plan says how fast we answer.",
    practice: 'Observability · performance · long-term partnership',
  },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <SectionHead eyebrow="III. The Rule" plain="How a project runs," accent="in four steps" />
      <Reveal><Steps steps={processSteps} /></Reveal>
    </section>
  );
}
