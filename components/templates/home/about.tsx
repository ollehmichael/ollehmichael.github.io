import Flag, { type FlagCode } from '@/components/atoms/flag';
import { SITE } from '@/lib/site';

const LEAD =
  'text-ink text-[19px] leading-normal font-medium tracking-[-0.01em]';
const BODY = 'text-[16.5px]';

/** A paragraph's text, with each {kr}, {my} or {hk} drawn as its flag. */
function withFlags(paragraph: string) {
  return paragraph
    .split(/\{(kr|my|hk)\}/)
    .map((part, index) =>
      index % 2 === 1 ? <Flag key={index} code={part as FlagCode} /> : part
    );
}

/** The bio; its first paragraph is the lead. */
export default function About() {
  return (
    <div>
      {SITE.bio.map((paragraph, index) => (
        <p
          key={paragraph}
          className={`mb-[18px] max-w-[62ch] ${index === 0 ? LEAD : BODY}`}
        >
          {withFlags(paragraph)}
        </p>
      ))}
    </div>
  );
}
