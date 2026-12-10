import {
  DOMAIN_TECH_MAP,
  DOMAINS,
  TECHNOLOGIES,
  type Technology,
} from '@/lib/constants';
import type { Project } from '@/lib/projects';
import type { StaticImageData } from 'next/image';

/*
 * A project's technologies grouped by area for its page.
 * Areas follow DOMAIN_TECH_MAP's order, then "Other" for keys in no area (today only AI_ML).
 * Names are de-duplicated within an area; the trailing "(Web)"-style suffix never shows.
 * Row labels are short: Cloud / Infra / SaaS -> Cloud, Blockchain / Web3 -> Web3, AI/ML and
 * AI-Powered -> AI, Talks / Workshops -> Talks, Project Management -> Delivery, Others -> Other.
 */

export interface StackTech {
  /** The TECHNOLOGIES key, e.g. "REACT_JS". */
  key: string;
  name: string;
  image: StaticImageData | null;
}

export interface StackGroup {
  /** The area's DOMAINS value, e.g. "Cloud / Infra / SaaS". */
  area: string;
  /** The short row label, e.g. "Cloud". */
  label: string;
  techs: StackTech[];
}

const OTHER = 'Other';

/** Row labels for the areas whose own name is too long; the rest are shown as they are. */
const LABEL: Partial<Record<string, string>> = {
  [DOMAINS.CLOUD_INFRA]: 'Cloud',
  [DOMAINS.BLOCKCHAIN]: 'Web3',
  [DOMAINS.AI_ML]: 'AI',
  [DOMAINS.AI_POWERED]: 'AI',
  [DOMAINS.TALKS_WORKSHOPS]: 'Talks',
  [DOMAINS.PROJECT_MANAGEMENT]: 'Delivery',
  [DOMAINS.OTHERS]: OTHER,
};

/** A project lists TECHNOLOGIES values; this gives back each one's key. */
const KEY_BY_VALUE = Object.fromEntries(
  Object.entries(TECHNOLOGIES).map(([key, value]) => [value, key])
) as Record<Technology, string>;

const MAPPED = new Map(
  DOMAIN_TECH_MAP.flatMap((domain) =>
    domain.technologies.map(
      (tech) =>
        [
          tech.key,
          { area: domain.title, name: tech.name, image: tech.imagePath },
        ] as const
    )
  )
);

export function techStack(project: Project): StackGroup[] {
  const groups = new Map<string, StackTech[]>();
  for (const technology of project.technologies) {
    const known = MAPPED.get(technology);
    const area = known?.area ?? OTHER;
    const name = known?.name ?? technology.replace(/\s*\([^)]*\)$/, '');
    const techs = groups.get(area) ?? [];
    if (techs.some((tech) => tech.name === name)) continue;
    const key = KEY_BY_VALUE[technology];
    groups.set(area, [...techs, { key, name, image: known?.image ?? null }]);
  }

  return [...DOMAIN_TECH_MAP.map((domain) => domain.title), OTHER].flatMap(
    (area) => {
      const techs = groups.get(area);
      return techs ? [{ area, label: LABEL[area] ?? area, techs }] : [];
    }
  );
}
