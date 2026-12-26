import LegalLayout from '../components/LegalLayout';

const P = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{children}</span>
);

const sections = [
  {
    title: 'Introduction',
    content:
      'This privacy policy explains what Bytes Monks ("we", "us") collects, uses and shares, and what you can ask us to do with it. It covers our websites, our web apps, and every mobile app we publish on Google Play under the Bytes Monks name.',
  },
  {
    title: 'What This Covers',
    content: [
      <><P>Our websites</P> — bytesmonks.com and its contact forms.</>,
      <><P>Our web apps</P> — the online products we run, with or without an account.</>,
      <><P>Our mobile apps</P> — the apps and games we publish on Google Play.</>,
      'Some apps have their own privacy policy, linked from their store page. Where one exists, it applies to that app and takes precedence over this page.',
    ],
  },
  {
    title: 'Our Apps',
    content: [
      'This policy applies to every app published by Bytes Monks, including:',
      <><P>InkKnow: HSK Chinese Cards</P> — Android app on <a href="https://play.google.com/store/apps/details?id=com.bytesmonks.inkknow" className="link-ink">Google Play</a> (com.bytesmonks.inkknow).</>,
      <><P>Cosmo Eats Stars</P> — Android game on <a href="https://play.google.com/store/apps/details?id=com.bytesmonks.CosmoEatStar" className="link-ink">Google Play</a> (com.bytesmonks.CosmoEatStar). It also has <a href="/cosmo-eat-stars/privacy" className="link-ink">its own privacy policy</a>.</>,
      <><P>Genify</P> — genify.bytesmonks.com.</>,
      <><P>Form Temple</P> — formtemple.bytesmonks.com.</>,
    ],
  },
  {
    title: 'What We Collect',
    content: [
      'What we collect depends on which product you use.',
      <><P>Contact and account data</P> — your name, email, and whatever you write in a form or when you open an account. A website form also sends the page you started on, the site that linked you there, and any campaign tags in the link, so we know how you found us.</>,
      <><P>Content you give us</P> — files you upload and data you submit to a product, used to provide the feature you asked for. When a customer uses our product to collect data from other people, we process it on that customer's behalf.</>,
      <><P>Website analytics</P> — pages visited, time on site, rough location, device type and referrer, through Google Analytics and only after you accept cookies.</>,
      <><P>App activity and diagnostics</P> — session length, progress and crash reports, device model and OS version.</>,
      <><P>Device and advertising data</P> — in apps that show ads, the ad provider reads your IP address, country, device model and OS version, and may read the Android Advertising ID. It does not use the Advertising ID for children or users of unknown age (see "Children's Privacy").</>,
      <><P>Payment data</P> — we never see your card number. A PCI-DSS Level 1 payment provider handles it and sends us a confirmation and invoice details.</>,
      <><P>Candidate data</P> — if you join our talent bench: your role, experience, stack, location, availability and links, and any CV or references you give us while we vet you.</>,
      <><P>Project data</P> — emails and documents exchanged during a client project.</>,
    ],
  },
  {
    title: 'Mobile App Permissions',
    content: [
      'Each app asks only for the permissions its features need. The full list is on its Google Play page.',
      'Network permissions are used to load content and ads and to send crash reports.',
      'If a feature needs a sensitive permission, such as camera, microphone, location, contacts or storage, the app asks you first and uses it only for that feature. You can refuse, or withdraw it later in your device settings.',
    ],
  },
  {
    title: 'How We Use It',
    content: [
      'To answer you and do the work you asked for.',
      'To run and fix our apps.',
      "To show ads in the apps that carry them, within your device's ad settings.",
      'To send invoices, project updates and account emails.',
      'To see how the site and apps perform overall, with consent where the law requires it.',
      'To meet legal obligations.',
    ],
  },
  {
    title: 'Advertising',
    content: [
      'Some of our mobile apps show ads from Google AdMob (Google LLC). AdMob uses device data to serve them, measure them and detect fraud. Google explains its side at policies.google.com/technologies/partner-sites.',
      <>To reset or delete your Advertising ID, or opt out of personalised ads, open <P>Settings → Privacy → Ads</P> on your device.</>,
      'Children and users of unknown age only get non-personalised ads, with no interest-based advertising or remarketing.',
    ],
  },
  {
    title: 'Cookies',
    content:
      'Our sites use Google Analytics, which sets cookies to measure anonymised usage. They are only set after you click accept on the cookie banner. To withdraw, open Cookie settings in the footer and choose Decline. We set no advertising cookies on our sites. We also store your cookie choice in your browser, and how you reached us, which clears when you close the tab.',
  },
  {
    title: 'Who We Share It With',
    content: [
      'We don\'t sell, rent or trade your personal data.',
      'Google Analytics — aggregated site usage, only with your consent.',
      "Google AdMob — device data needed to serve ads in apps that carry them, under Google's privacy policy.",
      'Crash reporting providers — crash logs and device details from our apps.',
      'Hiring companies — a candidate\'s profile, only with that candidate\'s agreement.',
      'Payment processors — only what is needed to take the payment.',
      'WhatsApp (Meta) — your number and messages, only if you write to us there.',
      'Form delivery provider — receives what you send through our website forms and passes it to us.',
      'Cloud hosting providers — under data-processing agreements.',
      'Authorities — when the law, a court order, or someone\'s safety requires it.',
      'Every processor acting for us is bound by contract to handle your data securely and only on our instructions.',
    ],
  },
  {
    title: 'How Long We Keep It',
    content: [
      'Contact form submissions: up to 2 years.',
      'Client project data: 5 years after the project ends, for accounting and legal reasons.',
      'Accounts and their data: while the account is open, then deleted as described in "Deleting Your Account and Data".',
      'App diagnostics and analytics: up to 12 months.',
      'Uploaded files: not kept after processing unless you save them to your account.',
      'You can ask us to delete your data at any time. See "Your Rights".',
    ],
  },
  {
    title: 'Your Rights',
    content: [
      'Access — a copy of what we hold about you.',
      'Correction — fix anything wrong or incomplete.',
      'Deletion — unless the law requires us to keep it.',
      'Restriction — limit how we process it.',
      'Portability — your data in a common machine-readable format.',
      'Objection — to processing based on our legitimate interests.',
      'Withdraw consent — at any time, without affecting what was lawfully done before.',
      'Email contact@bytesmonks.com. We answer within 30 days.',
    ],
  },
  {
    title: 'Deleting Your Account and Data',
    content: [
      <>To delete an account with any Bytes Monks app, and the data tied to it, email <a href="mailto:contact@bytesmonks.com?subject=Account%20Deletion%20Request" className="link-ink">contact@bytesmonks.com</a> with the subject <P>"Account Deletion Request"</P>. Write from the address on the account and name the app.</>,
      'We delete the account and its data within 14 business days and confirm by email. Deactivating or freezing an account does not count as deletion.',
      'We keep only what the law requires, such as invoices, or what we need for security and fraud prevention, and only for as long as that reason lasts.',
      'You can also ask us to delete some or all of your data without closing your account, or if you never had one. Use the same address with the subject "Data Deletion Request".',
    ],
  },
  {
    title: "Children's Privacy",
    content: [
      'Our websites and web apps are not for children under 13 (under 16 in the EEA). We do not knowingly collect their data.',
      'Some of our mobile apps are open to all ages. In those apps we give the protections below to every child and to anyone whose age we do not know.',
      <><P>No tracking.</P> For those users we do not collect names, contact details, precise location or photos, and the Advertising ID and other persistent identifiers are not used to track or profile them.</>,
      <><P>Safe ads.</P> They only see non-personalised, family-safe ads, served through ad SDKs certified under the Google Play Families programme.</>,
      <><P>The law.</P> We follow the Google Play Families policy, COPPA in the US, and GDPR Article 8 in the EEA. We do not knowingly collect personal information from a child without the parental consent the law requires.</>,
      <><P>Parents and guardians</P> can ask what we hold about their child, or have it deleted. Email contact@bytesmonks.com with the subject "Child Data Deletion". We investigate and delete anything we find within 14 business days.</>,
    ],
  },
  {
    title: 'Security',
    content:
      'Everything between you and our sites and apps travels over HTTPS/TLS. Stored personal data is only reachable by the people who need it for their work.',
  },
  {
    title: 'International Transfers',
    content:
      'Your data may be processed outside your country, including in the United States where some of our providers run. For transfers out of the EEA we rely on Standard Contractual Clauses.',
  },
  {
    title: 'Links to Other Sites',
    content:
      'Our sites link to other services, including Google Play. Their privacy practices are their own.',
  },
  {
    title: 'Changes to This Policy',
    content:
      'When we change this policy we update the date at the top. For material changes we also email you or show a notice in the app. Using our services after that date means you accept the change.',
  },
  {
    title: 'Contact',
    content:
      'Privacy questions or requests: contact@bytesmonks.com. You can also complain to your local data protection authority.',
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="Legal"
      lastUpdated="December 26, 2026"
      sections={sections}
    />
  );
}
