import type { Inline } from '@/lib/markup';
import Link from 'next/link';

interface RichTextProps {
  /** One line of parsed write-up markup. */
  content: Inline[];
}

/**
 * Renders a line of Michael's write-up: plain text, emphasis as strong (ink, semibold), and links in
 * the accent colour. External links open in a new tab; internal ones stay in the site.
 */
export default function RichText({ content }: RichTextProps) {
  return (
    <>
      {content.map((piece, index) => {
        if (piece.kind === 'strong') {
          return (
            <strong key={index} className="text-ink font-semibold">
              {piece.text}
            </strong>
          );
        }
        if (piece.kind === 'link') {
          const className = 'text-accent font-medium hover:underline';
          return piece.external ? (
            <a
              key={index}
              href={piece.href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {piece.text}
            </a>
          ) : (
            <Link key={index} href={piece.href} className={className}>
              {piece.text}
            </Link>
          );
        }
        return <span key={index}>{piece.text}</span>;
      })}
    </>
  );
}
