interface CaseStudyBadgeProps {
  className?: string;
}

/** Marks one of the three featured case studies, on its portfolio row and its page. */
export default function CaseStudyBadge({
  className = '',
}: CaseStudyBadgeProps) {
  return (
    <span
      className={`border-accent text-accent inline-block rounded-full border px-2 text-[11.5px] leading-[1.6] font-semibold whitespace-nowrap ${className}`.trim()}
    >
      {'Case study'}
    </span>
  );
}
