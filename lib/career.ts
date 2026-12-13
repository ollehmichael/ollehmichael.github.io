import type { IconName } from '@/lib/icons';
import { CareerTimeline, type CareerItem } from '@/lib/careerTimeline';
import { getProject, shortTitle } from '@/lib/portfolio';
import type { StaticImageData } from 'next/image';

/*
 * The career timeline's content. Built from lib/careerTimeline.ts, following
 * the approved v3 prototype. HK Developer Network is excluded; roles sort newest start first, then by company.
 */

export type TimelineMode = 'compact' | 'full';

export interface TimelineRole {
  company: string;
  /** The short company name shown on the card, e.g. "PALO IT". */
  short: string;
  position: string;
  /** "Aug 2022 – Now", "Aug 2016 – Jun 2018", or a single date when start and end match. */
  dates: string;
  /** The first and last month as written, "Aug 2022"; end is null while the role runs. */
  start: string;
  end: string | null;
  /** The company's own site, when it has one. */
  link: string | null;
  now: boolean;
  description: string;
  /** The company logo when the site has one (PALO IT), else null and `icon` is drawn. */
  logo: StaticImageData | null;
  icon: IconName;
  /** The role's shown projects, linked from its card. */
  projects: { id: string; title: string }[];
}

export interface TimelineEvent {
  role: TimelineRole;
  /** Cards alternate sides, starting on the left. */
  side: 'left' | 'right';
  /** The start year, only when it differs from the previous card's; null draws a plain dot. */
  yearBadge: string | null;
}

/** The short company name for each card. */
const CAREER_SHORT: Partial<Record<string, string>> = {
  'PALO IT Hong Kong Limited': 'PALO IT',
  'Knowbi (Self-Employed)': 'Knowbi',
  'HK Developer Network (Self-Organized)': 'HK Developer Network',
  'Ecomportal (Self-Employed)': 'Ecomportal',
  'Cover Finance (Self-Employed)': 'Cover Finance',
  'Project Humankind NFT (Self-Employed)': 'Project Humankind',
  'Sketch Basketball Limited': 'Sketch Basketball',
  'Freelance (Self-Employed)': 'Freelance',
  'Fairy Tales Retold (Self-Employed)': 'Fairy Tales Retold',
  'Dayta AI Limited': 'Dayta AI',
  'Korean Army Training Center': 'Korean Army',
};

/** Companies not listed draw the 'work' icon. */
const ICON: Partial<Record<string, IconName>> = {
  'Korean Army Training Center': 'shield',
  'Dayta AI Limited': 'data',
  'Project Humankind NFT (Self-Employed)': 'chain',
  'Sketch Basketball Limited': 'web',
  'Fairy Tales Retold (Self-Employed)': 'book',
  'Cover Finance (Self-Employed)': 'chain',
  'Ecomportal (Self-Employed)': 'web',
  'Knowbi (Self-Employed)': 'mobile',
};

/** Left out of the timeline altogether. */
const EXCLUDED = 'HK Developer Network (Self-Organized)';

/** The roles the compact timeline shows; a null position means any role at that company. */
const NOTABLE: { company: string; position: string | null }[] = [
  { company: 'PALO IT Hong Kong Limited', position: null },
  { company: 'Knowbi (Self-Employed)', position: null },
  { company: 'Freelance (Self-Employed)', position: null },
  { company: 'Dayta AI Limited', position: 'Junior Software Developer' },
  { company: 'Korean Army Training Center', position: null },
];

function isNotable(item: CareerItem): boolean {
  return NOTABLE.some(
    ({ company, position }) =>
      company === item.company &&
      (position === null || position === item.position)
  );
}

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

/** "Aug 2022" as a count of months, for ordering. */
function startTime(item: CareerItem): number {
  const [month, year] = item.startDate.split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
}

function startYear(item: CareerItem): string {
  return item.startDate.slice(-4);
}

function toRole(item: CareerItem): TimelineRole {
  const { company, position, startDate, endDate, description, logo } = item;
  const end = endDate ?? 'Now';
  return {
    company,
    short: CAREER_SHORT[company] ?? company,
    position,
    dates: startDate === end ? startDate : `${startDate} – ${end}`,
    start: startDate,
    end: endDate,
    link: item.companyLink,
    now: endDate === null,
    description,
    logo,
    icon: ICON[company] ?? 'work',
    projects: (item.projectIds ?? []).flatMap((id) => {
      const project = getProject(id);
      return project ? [{ id, title: shortTitle(project) }] : [];
    }),
  };
}

/** Compact shows the five notable roles; full shows every role. */
export function timelineEvents(mode: TimelineMode): TimelineEvent[] {
  const items = CareerTimeline.filter(
    (item) => item.company !== EXCLUDED && (mode === 'full' || isNotable(item))
  ).sort(
    (a, b) =>
      startTime(b) - startTime(a) ||
      (a.company < b.company ? -1 : a.company > b.company ? 1 : 0)
  );

  return items.map((item, index) => ({
    role: toRole(item),
    side: index % 2 === 0 ? 'left' : 'right',
    yearBadge:
      index > 0 && startYear(items[index - 1]) === startYear(item)
        ? null
        : startYear(item),
  }));
}
