import type { PagerLink } from '@/lib/portfolio';
import Link from 'next/link';

interface PagerProps {
  prev: PagerLink;
  next: PagerLink;
}

const LINK =
  'text-ink hover:bg-hover -mx-[14px] rounded-[10px] px-[14px] py-3 text-[14.5px] leading-[1.35] font-semibold transition-colors duration-200';
const LABEL =
  'text-faint mb-1.5 block font-mono text-[11.5px] leading-none font-medium tracking-[0.08em] uppercase';

/** The neighbouring projects, in portfolio order. */
export default function Pager({ prev, next }: PagerProps) {
  return (
    <nav
      aria-label="More projects"
      className="border-line grid grid-cols-2 gap-3 border-t pt-[14px]"
    >
      <Link href={`/projects/${prev.id}`} className={LINK}>
        <span className={LABEL}>{'Previous'}</span>
        {prev.title}
      </Link>
      <Link href={`/projects/${next.id}`} className={`${LINK} text-right`}>
        <span className={LABEL}>{'Next'}</span>
        {next.title}
      </Link>
    </nav>
  );
}
