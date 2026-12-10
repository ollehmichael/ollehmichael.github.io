import type { Figure } from '@/lib/caseStudies';

interface FigureStackProps {
  figures: Figure[];
}

/** A case study's headline figures, one per row: the number in accent, its word, and a line under it. */
export default function FigureStack({ figures }: FigureStackProps) {
  return (
    <ul className="mt-[22px] flex flex-col">
      {figures.map((figure) => (
        <li
          key={figure.line}
          className="border-line flex flex-col gap-[3px] border-t pt-2.5 pb-[11px]"
        >
          <b className="text-ink text-[20px] leading-[1.25] font-semibold tracking-[-0.02em]">
            <em className="text-accent font-bold not-italic tabular-nums">
              {figure.value}
            </em>
            {` ${figure.word}`}
          </b>
          <span className="text-[13.5px] leading-[1.45]">{figure.line}</span>
        </li>
      ))}
    </ul>
  );
}
