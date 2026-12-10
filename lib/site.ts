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
  bio: [
    'Born in Korea, raised in Kuala Lumpur, living in Hong Kong since university. A third culture kid: Korean by identity, Malaysia is home, Hong Kong is where life happens.',
    'Before engineering I was a drill sergeant in the Korean Army, from 2016 to 2018. Discipline and structure are genuinely how I work, not a fun fact.',
    'I studied Electronic Engineering at HKUST, and I have been at PALO IT, a global AI-first technology consultancy, since August 2022.',
    "Outside work I lift. I've been bodybuilding since university, a committed progressive overloader, and the same idea runs through how I engineer: load, adapt, repeat, and don't skip the boring parts.",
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
