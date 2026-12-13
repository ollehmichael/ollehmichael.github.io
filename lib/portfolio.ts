import type { IconName } from '@/lib/icons';
import { caseStudy, PINNED } from '@/lib/caseStudies';
import {
  DOMAINS,
  TECHNOLOGIES,
  type Domain,
  type Technology,
} from '@/lib/constants';
import { plainText } from '@/lib/markup';
import {
  projectKind,
  Projects,
  type Project,
  type ProjectKind,
} from '@/lib/projects';
import type { StaticImageData } from 'next/image';

/*
 * How projects are chosen, ordered and labelled across the site.
 */

/** Short titles where the full one is too long for a row, a link or a tab. */
const SHORT_TITLE: Record<string, string> = {
  'oocl-gen-e2-enablement': 'AI-first delivery at OOCL',
  'oocl-gen-e2-scaling': 'Firm-wide Gen-e2 scaling at OOCL',
  'oocl-duo-harness': 'Duo Harness at OOCL',
  'clp-ai-sdlc-harness-validation': 'AI SDLC harness validation at CLP',
  'luxury-whatsapp-integration-poc': 'WhatsApp for luxury clienteling',
  'digital-signage': 'Travel information system',
  'lnl-ai-powered-delivery': 'Lunch & Learn: a product built only with AI',
  // Cut at the dash, both would read "My Own Portfolio Website".
  'portfolio-website-v1': 'My Own Portfolio Website v1',
  'portfolio-website-v2': 'My Own Portfolio Website v2',
  'portfolio-website-v3': 'My Own Portfolio Website v3',
};

/** One-line summaries for projects that were featured before the cut to three case studies. */
const ARCHIVE_SUMMARY: Record<string, string> = {
  'oocl-gen-e2-scaling':
    'Three waves with three OOCL teams, and an Entry and an Advanced workshop track.',
  'gen-e2-vscode-extension':
    "Puts the method inside the developer's editor, set up on install.",
  'renewable-energy-trading':
    'Onboarding to closing a sale in one place, plus a WeChat app giving 70%+ of customers easier access.',
  'vip-loyalty':
    'Korea and Hong Kong, iOS and Android, 500 to 7,000+ monthly users.',
  'milo-v2': 'I run my own calendar and finances on it.',
  'ai-presales-pipeline':
    'Raw client documents to BRD, user stories, estimates and a deck, in one command.',
  nomsnacks:
    'A custom store replacing Squarespace, its requirements pulled straight from the old site.',
};

/** The filter's keywords, in the order the chips are shown. */
const KEYWORDS = [
  'AI',
  'Web',
  'Mobile',
  'Backend',
  'Data',
  'Cloud',
  'Blockchain',
  'Workshops',
  'TypeScript',
  'React',
  'Next.js',
  'Flutter',
  'Python',
  'Azure',
  'GitHub Copilot',
];

/** Domains that count as a keyword, under the keyword's name. */
const KW_DOMAIN: Partial<Record<Domain, string>> = {
  [DOMAINS.WEB]: 'Web',
  [DOMAINS.MOBILE]: 'Mobile',
  [DOMAINS.BACKEND]: 'Backend',
  [DOMAINS.AI_POWERED]: 'AI',
  [DOMAINS.AI_ML]: 'AI',
  [DOMAINS.DATA]: 'Data',
  [DOMAINS.CLOUD_INFRA]: 'Cloud',
  [DOMAINS.BLOCKCHAIN]: 'Blockchain',
  [DOMAINS.TALKS_WORKSHOPS]: 'Workshops',
  [DOMAINS.DEVSECOPS]: 'DevSecOps',
  [DOMAINS.SUSTAINABILITY]: 'Sustainability',
  [DOMAINS.WECHAT]: 'WeChat',
};

/** Technologies that count as a keyword, keyed by name without its " (Web)"-style suffix. */
const KW_TECH: Record<string, string> = {
  TypeScript: 'TypeScript',
  [TECHNOLOGIES.REACT_JS]: 'React',
  [TECHNOLOGIES.NEXT_JS]: 'Next.js',
  [TECHNOLOGIES.FLUTTER]: 'Flutter',
  [TECHNOLOGIES.PYTHON]: 'Python',
  [TECHNOLOGIES.AZURE_CLOUD]: 'Azure',
  [TECHNOLOGIES.GITHUB_COPILOT]: 'GitHub Copilot',
};

const ICON_OVERRIDE: Record<string, IconName> = {
  'hong-kong-developer-network': 'users',
  'comic-books': 'book',
  'lnl-ai-powered-delivery': 'talk',
  'digital-signage': 'map',
  'oocl-gen-e2-enablement': 'anchor',
  'oocl-gen-e2-scaling': 'anchor',
  'supply-chain-management': 'timer',
};

/** The first domain in this list that a project has picks its icon. */
const DOMAIN_ICONS: [Domain, IconName][] = [
  [DOMAINS.AI_POWERED, 'ai'],
  [DOMAINS.AI_ML, 'ai'],
  [DOMAINS.MOBILE, 'mobile'],
  [DOMAINS.BLOCKCHAIN, 'chain'],
  [DOMAINS.TALKS_WORKSHOPS, 'talk'],
  [DOMAINS.SUSTAINABILITY, 'leaf'],
  [DOMAINS.DATA, 'data'],
  [DOMAINS.WEB, 'web'],
];

/** Projects whose images are diagrams or text-heavy captures: their row keeps its icon, since text turns to mush at thumbnail size. */
/** Projects whose client stays unnamed under NDA: their row shows an NDA sign in the thumbnail slot. */
const NDA_PROJECTS = [
  'digital-signage',
  'luxury-whatsapp-integration-poc',
  'vip-loyalty',
];

const ICON_ROWS = [
  'ai-gile',
  'gen-e2-vscode-extension',
  'milo-v1',
  'milo-v2',
  'ai-presales-pipeline',
  'bcorp-certification',
  'data-visualization-dashboard',
  'luxury-whatsapp-integration-poc',
  'vip-loyalty',
  'clp-ai-sdlc-harness-validation',
  'ecommerce-platform',
  'oocl-duo-harness',
  'oocl-gen-e2-scaling',
  'portfolio-website-v2',
  'portfolio-website-v3',
];

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

const SUMMARY_LIMIT = 200;

/** Projects kept off the site although they have a write-up (NomSnacks: its owners take it on themselves first). */
export const HIDDEN_PROJECTS: readonly string[] = [
  'nomsnacks',
  'influencer-marketplace',
  'sketch-basketball-website',
  'cover-finance',
];

/** Products people can use today: pinned above the case studies, marked "Live product". */
export const LIVE_PRODUCTS: readonly string[] = ['pocket-chiro'];

/** A project ships only when it has a write-up: a story, lessons or results. */
export function hasWriteUp(project: Project): boolean {
  return (
    project.fullDescription.length +
      project.lessons.length +
      project.achievements.length >
    0
  );
}

/** Every project the site shows, in the data's own order. */
export function visibleProjects(): Project[] {
  return Projects.filter(
    (project) => hasWriteUp(project) && !HIDDEN_PROJECTS.includes(project.id)
  );
}

/** A shown project by id, or undefined for an unknown or hidden one. */
export function getProject(id: string): Project | undefined {
  return visibleProjects().find((project) => project.id === id);
}

/** The title for rows, links, the pager and the browser tab: an override, else the part before a dash. */
export function shortTitle(project: Project): string {
  return SHORT_TITLE[project.id] ?? project.title.split(/\s+[—–-]\s+/)[0];
}

function keywordsOf(project: Project): string[] {
  const found = new Set<string>();
  for (const domain of project.domains) {
    const keyword = KW_DOMAIN[domain];
    if (keyword) found.add(keyword);
  }
  for (const technology of project.technologies) {
    const keyword = KW_TECH[stripSuffix(technology)];
    if (keyword) found.add(keyword);
  }
  return [...found].sort();
}

function stripSuffix(technology: Technology): string {
  return technology.replace(/\s*\([^)]*\)$/, '');
}

function orgOf(project: Project): string {
  if (projectKind(project) === 'personal') return 'Own project';
  const role = project.careerExperience ?? '';
  const employer = [
    ['PALO IT', 'PALO IT'],
    ['Dayta', 'Dayta AI'],
    ['Sketch Basketball', 'Sketch Basketball'],
  ].find(([key]) => role.includes(key));
  if (employer) return employer[1];
  return role.includes('Self-Employed') ? 'Freelance' : role;
}

function iconOf(project: Project): IconName {
  const override = ICON_OVERRIDE[project.id];
  if (override) return override;
  const match = DOMAIN_ICONS.find(([domain]) =>
    project.domains.includes(domain)
  );
  return match ? match[1] : 'work';
}

/** The story's first sentence, cut at a word boundary when long. A retired "Champion" line never prints. */
function firstSentence(lines: string[]): string {
  if (lines.length === 0 || lines[0].includes('Champion')) return '';
  const text = plainText(lines[0]);
  const match = /^(.+?[.!?])(\s|$)/.exec(text);
  const sentence = match ? match[1] : text;
  if (sentence.length <= SUMMARY_LIMIT) return sentence;
  const cut = sentence.slice(0, SUMMARY_LIMIT);
  const space = cut.lastIndexOf(' ');
  const words = space === -1 ? cut : cut.slice(0, space);
  return words.replace(/[,;:—–\- ]+$/, '') + '…';
}

function lineOf(project: Project): string {
  return (
    ARCHIVE_SUMMARY[project.id] ??
    caseStudy(project.id)?.claim ??
    (plainText(project.description) || firstSentence(project.fullDescription))
  );
}

/** A sortable month number for "Mon YYYY" or "YYYY"; -1 when undated. */
function dateKey(date: string): number {
  const monthly = /^(\w{3}) (\d{4})/.exec(date);
  if (monthly)
    return (
      Number(monthly[2]) * 12 + Math.max(MONTHS.indexOf(monthly[1]), 0) + 1
    );
  const yearly = /^\d{4}/.exec(date);
  return yearly ? Number(yearly[0]) * 12 : -1;
}

/** The live products, then the case studies in PINNED order, then everything else newest first. */
function orderedProjects(): Project[] {
  const shown = visibleProjects();
  const top = [...LIVE_PRODUCTS, ...PINNED];
  const pinned = top.flatMap((id) =>
    shown.filter((project) => project.id === id)
  );
  const rest = shown
    .filter((project) => !top.includes(project.id))
    .sort((a, b) => dateKey(b.date) - dateKey(a.date));
  return [...pinned, ...rest];
}

function rowOf(project: Project): PortfolioRow {
  const keywords = keywordsOf(project);
  return {
    id: project.id,
    title: shortTitle(project),
    line: lineOf(project),
    keywords,
    tags: keywords.slice(0, 4),
    org: orgOf(project),
    year: /\d{4}/.exec(project.date)?.[0] ?? null,
    kind: projectKind(project),
    image: ICON_ROWS.includes(project.id)
      ? null
      : (galleryImages(project)[0] ?? null),
    icon: iconOf(project),
    caseStudy: PINNED.includes(project.id),
    liveProduct: LIVE_PRODUCTS.includes(project.id),
    nda: NDA_PROJECTS.includes(project.id),
  };
}

/** One portfolio row on the home page. */
export interface PortfolioRow {
  id: string;
  title: string;
  /** One plain-text line: archive summary, else case-study claim, else description, else the story's first sentence. */
  line: string;
  /** Every keyword the project carries, for the filter. */
  keywords: string[];
  /** The first four keywords, shown on the row. */
  tags: string[];
  org: string;
  /** Four-digit year, or null when undated. */
  year: string | null;
  kind: ProjectKind;
  /** The first screenshot, or null when there is none. */
  image: StaticImageData | null;
  icon: IconName;
  caseStudy: boolean;
  liveProduct: boolean;
  /** The client stays unnamed under NDA. */
  nda: boolean;
}

/** The live products, then the three case studies, then newest first, undated last. */
export function portfolioRows(): PortfolioRow[] {
  return orderedProjects().map(rowOf);
}

/** The filter's keyword chips: the keyword list in its fixed order, only those some shown project carries. */
export function usedKeywords(): string[] {
  const carried = new Set(visibleProjects().flatMap(keywordsOf));
  return KEYWORDS.filter((keyword) => carried.has(keyword));
}

/** How many shown projects there are, in total and per kind. */
export function kindCounts(): Record<'all' | ProjectKind, number> {
  const kinds = visibleProjects().map(projectKind);
  const work = kinds.filter((kind) => kind === 'work').length;
  return { all: kinds.length, work, personal: kinds.length - work };
}

/** The left column of a project page, above the results and the stack. */
export interface ProjectFacts {
  /** The full title from the data. */
  title: string;
  /** Description, else archive summary, else the row line. */
  line: string;
  caseStudy: boolean;
  liveProduct: boolean;
  org: string;
  role: string | null;
  date: string | null;
  areas: string[];
  live: string | null;
  source: string | null;
}

export function projectFacts(project: Project): ProjectFacts {
  const experience = project.careerExperience ?? '';
  const own =
    projectKind(project) === 'personal' &&
    (experience === '' || experience === 'My Project');
  const at = experience.indexOf('@');
  const position = (at === -1 ? experience : experience.slice(0, at)).trim();
  const employer = at === -1 ? '' : experience.slice(at + 1).trim();
  return {
    title: project.title,
    line: plainText(project.description) || lineOf(project),
    caseStudy: PINNED.includes(project.id),
    liveProduct: LIVE_PRODUCTS.includes(project.id),
    org: own ? 'Own project' : employer || orgOf(project),
    role: own ? null : position || null,
    date: project.date || null,
    areas: project.domains,
    live: project.liveUrl || null,
    source: project.githubUrl || null,
  };
}

/** The screenshots a project page shows. */
export function galleryImages(project: Project): StaticImageData[] {
  return project.images;
}

export interface PagerLink {
  id: string;
  title: string;
}

/** Previous and next in portfolio order, wrapping around at both ends. */
export function pager(id: string): { prev: PagerLink; next: PagerLink } {
  const order = orderedProjects();
  const index = order.findIndex((project) => project.id === id);
  if (index === -1) throw new Error(`No shown project with id "${id}".`);
  const link = (offset: number): PagerLink => {
    const project = order[(index + offset + order.length) % order.length];
    return { id: project.id, title: shortTitle(project) };
  };
  return { prev: link(-1), next: link(1) };
}
