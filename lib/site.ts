/** Who the site is about: the identity column, the About section and the page metadata. */
export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'Email';
  href: string;
}

/** A paragraph shown as an intro line and a list of named items. */
export interface BioList {
  intro: string;
  items: { name: string; text: string }[];
}

export interface Site {
  name: string;
  title: string;
  line: string;
  location: string;
  /** The lead, then paragraphs; a list paragraph has an intro line and named items. */
  bio: (string | BioList)[];
  socials: SocialLink[];
}

export const SITE: Site = {
  name: 'Michael Han',
  title: 'Software Engineer / IT Consultant',
  line: 'I build products end to end, and help teams ship faster with AI.',
  location: 'Hong Kong',
  /** The about section: the lead, then paragraphs. {kr} {my} {hk} draw a flag, ==text== is the paragraph's topic in ink, **text** is bold, [label](#anchor) links within the page and [label](https://…) opens a new tab. */
  bio: [
    'Born in Korea {kr}, raised in Kuala Lumpur {my}, and building software in Hong Kong {hk} since university.',
    "==I'm a full-stack developer who mainly consults enterprises on AI adoption==, through [PALO IT](https://www.palo-it.com/en/)'s [Gen-e2 methodology](https://www.palo-it.com/en/services/gen-e2). I still build products end to end, from the database to the screen in someone's hand; the consulting is about making people, teams and whole organisations more productive with AI, using industry best practice rather than just switching tools on. I joined PALO IT, a global AI-first technology consultancy, in August 2022 after Electronic Engineering at HKUST, and I work inside client teams rather than beside them.",
    '==Right now my focus is helping enterprises adopt AI well, not just quickly.== That goes well beyond training a team to build and maintain their own custom harness: measuring where each team really stands, setting the standards and guardrails AI-assisted delivery needs, scaling the practice from one team to the whole firm, and turning what we find into a roadmap leadership can act on. I lead those conversations at centre-of-excellence level, and I have trained 50 engineers and business analysts along the way. Outside client work I am working on multiple products, one of which is live on the App Store: [Knowbi](#project-pocket-chiro).',
    {
      intro: 'Four principles guide how I approach a problem.',
      items: [
        {
          name: 'Collaboration first',
          text: "the best answer comes from the people closest to the problem, and I want everyone on the team raising each other's bar.",
        },
        {
          name: 'Align on the why',
          text: 'if a team agrees on why, nothing can stop it.',
        },
        {
          name: 'Do it right the first time',
          text: 'a day spent understanding a problem costs less than a week undoing a guess.',
        },
        {
          name: 'Leave it cleaner than I found it',
          text: 'code, data and documents should be clean, organised and predictable for whoever comes next.',
        },
      ],
    },
    "==My work ethic was shaped in the Korean Army==, where I served as a drill sergeant: discipline means doing the basics right every time, not only when it's convenient. Over my career I have learned that technical excellence matters, but that whatever we build is, in the end, a tool for a business outcome. So I make sure the people it serves understand why it matters: explaining what a system means to someone non-technical is a skill I have deliberately built over the years, and one I put first.",
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/ollehmichael' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/byong-cheol-han-60127b1b7/',
    },
    { label: 'Email', href: 'mailto:byongcheolhan@gmail.com' },
  ],
};
