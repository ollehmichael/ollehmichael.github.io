interface CaseStudyBadgeProps {
  /** The badge's text: "Case study" for a featured case study, "Live product" for a live product. */
  label?: string;
  /** Accent blue for a case study; green, with a dot, for a live product. */
  tone?: 'accent' | 'live';
  className?: string;
}

/** Marks a featured project, a case study or a live product, on its portfolio row and its page. */
export default function CaseStudyBadge({
  label = 'Case study',
  tone = 'accent',
  className = '',
}: CaseStudyBadgeProps) {
  const colour =
    tone === 'live' ? 'border-live text-live' : 'border-accent text-accent';
  return (
    <span
      className={`${colour} inline-flex items-center gap-1.5 rounded-full border px-2 text-[11.5px] leading-[1.6] font-semibold whitespace-nowrap ${className}`.trim()}
    >
      {tone === 'live' && (
        <span
          aria-hidden="true"
          data-dot
          className="bg-live inline-block h-1.5 w-1.5 rounded-full"
        />
      )}
      {label}
    </span>
  );
}
