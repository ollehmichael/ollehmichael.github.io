import { SITE } from '@/lib/site';

const LEAD =
  'text-ink text-[19px] leading-normal font-medium tracking-[-0.01em]';
const BODY = 'text-[16.5px]';

/** The bio; its first paragraph is the lead. */
export default function About() {
  return (
    <div>
      {SITE.bio.map((paragraph, index) => (
        <p
          key={paragraph}
          className={`mb-[18px] max-w-[62ch] ${index === 0 ? LEAD : BODY}`}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}
