import CaseStudyBadge from '@/components/atoms/case-study-badge';
import Icon from '@/components/atoms/icon';
import type { PortfolioRow } from '@/lib/portfolio';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectRowProps {
  row: PortfolioRow;
}

/** One portfolio row: a single link to the project's page. */
export default function ProjectRow({ row }: ProjectRowProps) {
  return (
    <Link
      id={`project-${row.id}`}
      href={`/projects/${row.id}`}
      className="group hover:bg-hover target:bg-hover -mx-3.5 grid scroll-mt-28 grid-cols-[120px_minmax(0,1fr)_auto] gap-5 rounded-xl px-3.5 py-[18px] transition-colors duration-200 max-[961px]:grid-cols-[72px_minmax(0,1fr)] max-[961px]:gap-x-3.5 max-[961px]:gap-y-2"
    >
      <span className="border-line bg-track group-hover:border-faint mt-[3px] grid aspect-[16/10] w-[120px] place-items-center self-start overflow-hidden rounded-[10px] border transition-colors duration-200 max-[961px]:w-[72px]">
        {row.nda ? (
          <span
            className="flex flex-col items-center gap-1"
            title="Client name withheld under NDA"
          >
            <Icon
              name="shield"
              className="text-nda h-[22px] w-[22px] max-[961px]:h-[18px] max-[961px]:w-[18px]"
            />
            <span className="text-nda font-mono text-[11px] leading-none font-semibold tracking-[0.12em] max-[961px]:text-[9.5px]">
              NDA
            </span>
          </span>
        ) : row.image ? (
          <Image
            src={row.image}
            alt=""
            sizes="120px"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <Icon name={row.icon} className="text-accent h-[26px] w-[26px]" />
        )}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-ink group-hover:text-accent text-[16px] leading-[1.35] font-semibold tracking-[-0.01em]">
          {row.title}
          <span
            aria-hidden="true"
            className="text-faint group-hover:text-accent ml-1.5 inline-block text-[13px] transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            {'↗'}
          </span>
          {row.liveProduct && (
            <CaseStudyBadge
              label="Live product"
              tone="live"
              className="ml-2 align-[2px]"
            />
          )}
          {row.caseStudy && <CaseStudyBadge className="ml-2 align-[2px]" />}
        </span>
        <span className="line-clamp-2 text-[14.5px]">{row.line}</span>
        <span className="mt-1.5 flex flex-wrap gap-1.5">
          {row.tags.map((tag) => (
            <span
              key={tag}
              className="bg-track text-muted rounded-md px-2 py-[5px] font-mono text-[11.5px] leading-none font-medium"
            >
              {tag}
            </span>
          ))}
        </span>
      </span>
      <span className="text-faint flex flex-col text-right font-mono text-[12.5px] leading-normal whitespace-nowrap max-[961px]:col-start-2 max-[961px]:flex-row max-[961px]:gap-2 max-[961px]:text-left">
        <span>{row.org}</span>
        {row.year && (
          <span className="max-[961px]:before:mr-2 max-[961px]:before:content-['·']">
            {row.year}
          </span>
        )}
      </span>
    </Link>
  );
}
