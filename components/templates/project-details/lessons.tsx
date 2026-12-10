import RichText from '@/components/molecules/rich-text';
import type { Lesson } from '@/lib/markup';

interface LessonsProps {
  lessons: Lesson[];
}

interface ParagraphsProps {
  lesson: Lesson;
  className: string;
}

/** A takeaway's paragraphs; its lead, when it has one, opens the first in bold. */
function Paragraphs({ lesson, className }: ParagraphsProps) {
  return (
    <>
      {lesson.paragraphs.map((paragraph, index) => (
        <p key={index} className={className}>
          {index === 0 && lesson.lead && (
            <>
              <strong className="text-ink font-semibold">
                {lesson.lead}
              </strong>{' '}
            </>
          )}
          <RichText content={paragraph} />
        </p>
      ))}
    </>
  );
}

/**
 * The takeaways, side by side. A single one with no heading of its own reads as ordinary prose, at
 * the story's size.
 */
export default function Lessons({ lessons }: LessonsProps) {
  if (lessons.length === 1 && !lessons[0].heading) {
    return (
      <div>
        <Paragraphs
          lesson={lessons[0]}
          className="mb-3 max-w-[70ch] text-[15.5px] leading-[1.65] last:mb-0"
        />
      </div>
    );
  }
  const columns =
    lessons.length === 1
      ? 'grid-cols-1'
      : 'grid-cols-2 max-[1201px]:grid-cols-1';
  return (
    <div className={`grid gap-x-8 gap-y-[18px] ${columns}`}>
      {lessons.map((lesson, index) => (
        <div key={index}>
          {lesson.heading && (
            <h4 className="text-ink mb-1.5 text-[15px] leading-[1.35] font-semibold tracking-[-0.01em]">
              <RichText content={lesson.heading} />
            </h4>
          )}
          <Paragraphs
            lesson={lesson}
            className="mb-2 text-[14.5px] leading-[1.6] last:mb-0"
          />
        </div>
      ))}
    </div>
  );
}
