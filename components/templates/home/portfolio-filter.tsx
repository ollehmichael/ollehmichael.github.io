'use client';

import ProjectRow from '@/components/templates/home/project-row';
import type { PortfolioRow } from '@/lib/portfolio';
import type { ProjectKind } from '@/lib/projects';
import { useState } from 'react';

type KindFilter = 'all' | ProjectKind;

const SEGMENTS: { kind: KindFilter; label: string }[] = [
  { kind: 'all', label: 'All' },
  { kind: 'work', label: 'Client' },
  { kind: 'personal', label: 'Own' },
];

interface PortfolioFilterProps {
  rows: PortfolioRow[];
  keywords: string[];
  counts: Record<KindFilter, number>;
}

/** The heading row, keyword chips and rows. A row shows when it matches the kind and the one keyword. */
export default function PortfolioFilter({
  rows,
  keywords,
  counts,
}: PortfolioFilterProps) {
  const [kind, setKind] = useState<KindFilter>('all');
  const [keyword, setKeyword] = useState<string | null>(null);
  const shown = rows.filter(
    (row) =>
      (kind === 'all' || row.kind === kind) &&
      (keyword === null || row.keywords.includes(keyword))
  );

  return (
    <>
      <div className="mb-3.5 flex items-center justify-between gap-4 max-[961px]:flex-wrap">
        <h2 className="text-ink flex items-baseline gap-2.5 text-[15px] font-semibold max-[961px]:font-mono max-[961px]:text-[12.5px] max-[961px]:leading-none max-[961px]:font-medium max-[961px]:tracking-[0.12em] max-[961px]:uppercase">
          {'Portfolio '}
          <span
            aria-live="polite"
            className="text-faint font-mono text-[12.5px] leading-none font-medium"
          >
            {shown.length}
          </span>
        </h2>
        <div
          role="group"
          aria-label="Whose project"
          className="border-line inline-flex gap-0.5 rounded-full border p-[3px]"
        >
          {SEGMENTS.map((segment) => (
            <button
              key={segment.kind}
              type="button"
              aria-pressed={kind === segment.kind}
              onClick={() => setKind(segment.kind)}
              className="text-muted aria-pressed:bg-ink aria-pressed:text-bg cursor-pointer rounded-full px-3 py-1.5 text-[13.5px] font-medium"
            >
              {segment.kind === 'all'
                ? segment.label
                : `${segment.label} · ${counts[segment.kind]}`}
            </button>
          ))}
        </div>
      </div>
      <div
        role="group"
        aria-label="Keywords"
        className="mb-[22px] flex flex-wrap gap-1.5"
      >
        {keywords.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={keyword === name}
            onClick={() => setKeyword(keyword === name ? null : name)}
            className="border-line text-muted hover:border-faint hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink aria-pressed:hover:border-accent aria-pressed:hover:text-accent-ink cursor-pointer rounded-full border px-[11px] py-[5px] text-[13px] font-medium"
          >
            {name}
          </button>
        ))}
      </div>
      <div>
        {shown.map((row) => (
          <ProjectRow key={row.id} row={row} />
        ))}
      </div>
      {shown.length === 0 && <p className="py-6">{'No projects match.'}</p>}
    </>
  );
}
