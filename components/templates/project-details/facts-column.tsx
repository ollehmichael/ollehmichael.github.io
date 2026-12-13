import CaseStudyBadge from '@/components/atoms/case-study-badge';
import Icon from '@/components/atoms/icon';
import RichText from '@/components/molecules/rich-text';
import { caseStudy, partOfCaseStudy } from '@/lib/caseStudies';
import type { IconName } from '@/lib/icons';
import { resultLines } from '@/lib/markup';
import { getProject, projectFacts, shortTitle } from '@/lib/portfolio';
import type { Project } from '@/lib/projects';
import Link from 'next/link';
import FigureStack from './figure-stack';
import StickyColumn from './sticky-column';
import TechStack from './tech-stack';

interface FactsColumnProps {
  project: Project;
}

interface MetaRow {
  icon: IconName;
  text: string | null;
}

/** The link between a case study and its related project, from whichever side the visitor is on. */
function relatedLink(id: string): { href: string; label: string } | null {
  const related = getProject(caseStudy(id)?.related ?? '');
  if (related) {
    return {
      href: `/projects/${related.id}`,
      label: `Related: ${shortTitle(related)} →`,
    };
  }
  const study = partOfCaseStudy(id);
  return study
    ? {
        href: `/projects/${study.id}`,
        label: `Part of the case study: ${study.short} →`,
      }
    : null;
}

/** The project page's left column: the project at a glance. */
export default function FactsColumn({ project }: FactsColumnProps) {
  const facts = projectFacts(project);
  const study = caseStudy(project.id);
  const related = relatedLink(project.id);
  const results = resultLines(project.achievements);
  const meta: MetaRow[] = [
    { icon: 'org', text: facts.org },
    { icon: 'work', text: facts.role },
    { icon: 'when', text: facts.date },
    { icon: 'area', text: facts.areas.join(', ') },
  ];
  const links = [
    { href: facts.live, label: 'Live site' },
    { href: facts.source, label: 'Source' },
  ].flatMap(({ href, label }) => (href ? [{ href, label }] : []));

  return (
    <StickyColumn>
      <Link
        href="/#portfolio"
        className="text-faint hover:text-ink hover:before:bg-accent inline-flex items-center gap-3 font-mono text-[12px] leading-none font-medium tracking-[0.1em] uppercase transition-colors duration-200 before:h-px before:w-6 before:bg-current before:transition-[width] before:duration-[250ms] before:ease-[cubic-bezier(.2,.7,.2,1)] before:content-[''] hover:before:w-10"
      >
        {'Michael Han · Portfolio'}
      </Link>
      <h1 className="text-ink mt-[26px] text-[clamp(26px,2.3vw,31px)] leading-[1.14] font-bold tracking-[-0.03em]">
        {facts.title}
      </h1>
      {facts.liveProduct && (
        <CaseStudyBadge
          label="Live product"
          tone="live"
          className="mt-3 py-px"
        />
      )}
      {study && <CaseStudyBadge className="mt-3 py-px" />}
      <p className="mt-3 text-[15px] leading-[1.55]">{facts.line}</p>
      {related && (
        <Link
          href={related.href}
          className="text-accent mt-2.5 inline-block text-[14px] font-medium hover:underline"
        >
          {related.label}
        </Link>
      )}
      <ul
        aria-label="At a glance"
        className="mt-[18px] flex flex-col gap-[7px] text-[14px] leading-[1.45]"
      >
        {meta.map(
          ({ icon, text }) =>
            text && (
              <li key={icon} className="flex items-start gap-2.5">
                <Icon
                  name={icon}
                  className="text-faint mt-0.5 size-4 shrink-0"
                />
                <span className={icon === 'org' ? 'text-ink font-medium' : ''}>
                  {text}
                </span>
              </li>
            )
        )}
      </ul>
      {links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-line text-ink hover:border-accent hover:text-accent inline-flex items-center gap-1.5 rounded-full border px-[13px] py-[7px] text-[13.5px] font-semibold transition-colors duration-200"
            >
              {label}
              <span aria-hidden="true">{'↗'}</span>
            </a>
          ))}
        </div>
      )}
      {study ? (
        <FigureStack figures={study.figures} />
      ) : (
        results.length > 0 && (
          <ul aria-label="Results" className="border-line mt-[22px] border-t">
            {results.map((line, index) => (
              <li
                key={index}
                className="border-line before:bg-accent relative border-b py-[9px] pl-[18px] text-[14.5px] leading-[1.5] before:absolute before:top-[17px] before:left-0.5 before:size-1.5 before:rounded-full before:content-['']"
              >
                <RichText content={line} />
              </li>
            ))}
          </ul>
        )
      )}
      <TechStack project={project} />
    </StickyColumn>
  );
}
