import RichText from '@/components/molecules/rich-text';
import Diagram from '@/components/templates/project-details/diagram';
import type { Diagram as DiagramSpec } from '@/lib/caseStudies';
import type { StoryBlock } from '@/lib/markup';

interface StoryProps {
  blocks: StoryBlock[];
  /** A case study's diagram, shown after the text. */
  diagram?: DiagramSpec;
}

/** Michael's write-up: headings, paragraphs and lists, then the diagram when there is one. */
export default function Story({ blocks, diagram }: StoryProps) {
  return (
    <div>
      {blocks.map((block, index) => {
        if (block.kind === 'heading') {
          return (
            <h4
              key={index}
              className="text-ink mt-4 mb-1.5 text-[15px] leading-[1.35] font-semibold tracking-[-0.01em]"
            >
              <RichText content={block.content} />
            </h4>
          );
        }
        if (block.kind === 'list') {
          return (
            <ul key={index} className="mb-3 ml-[18px] list-disc">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <RichText content={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p
            key={index}
            className="mb-3 max-w-[70ch] text-[15.5px] leading-[1.65] last:mb-0"
          >
            <RichText content={block.content} />
          </p>
        );
      })}
      {diagram && <Diagram diagram={diagram} />}
    </div>
  );
}
