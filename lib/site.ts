/** Who the site is about: the identity column, the About section and the page metadata. */
export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'Email';
  href: string;
}

export interface Site {
  name: string;
  title: string;
  line: string;
  location: string;
  bio: string[];
  socials: SocialLink[];
}

export const SITE: Site = {
  name: 'Michael Han',
  title: 'Software Engineer / IT Consultant',
  line: 'I build products end to end, and help teams ship faster with AI.',
  location: 'Hong Kong',
  /** The about paragraphs; the first is the lead. {kr}, {my} and {hk} draw a flag. */
  bio: [
    'Born in Korea {kr}, raised in Kuala Lumpur {my}, and building software in Hong Kong {hk} since university.',
    "I'm a full-stack engineer who builds products end to end, from the database to the screen in someone's hand. After Electronic Engineering at HKUST I joined PALO IT, a global AI-first technology consultancy, in August 2022, and I work inside client teams rather than beside them.",
    'Right now my focus is AI-first delivery: building the harnesses that let a team ship with AI agents, testing them on real work, and teaching teams to use them. Outside client work I build Knowbi, a stretching app on the App Store, and MILO, the AI chief of staff that runs my own day. What I keep relearning is that the model is rarely the bottleneck; how precisely we say what we want is.',
    "Discipline and structure are how I work, and have been since I was a drill sergeant in the Korean Army. I research until I have the full context, plan before I build, and review the change along with everything it touches. Guardrails are part of the build: tests that fail it below 100% coverage, security by default, and a mistake that repeats gets made impossible, not written down again. Load, adapt, repeat, and don't skip the boring parts.",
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
