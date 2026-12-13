'use client';

import Flag, { type FlagCode } from '@/components/atoms/flag';
import { SITE, type BioList } from '@/lib/site';
import { transition } from '@/lib/viewTransition';
import { useState } from 'react';

const LEAD =
  'text-ink text-[19px] leading-normal font-medium tracking-[-0.01em]';
const BODY = 'text-[16.5px] leading-[1.75]';
const INK = 'text-ink font-medium';
/** While collapsed, a paragraph shows two lines (three on a phone) and a principle one, each cut with "…". */
const CLAMP =
  'group-data-[open=false]/about:line-clamp-2 max-[961px]:group-data-[open=false]/about:line-clamp-3';
const CLAMP_ITEM = 'group-data-[open=false]/about:line-clamp-1';

const MARK =
  /(\{(?:kr|my|hk)\}|\*\*[^*]+\*\*|==[^=]+==|\[[^\]]+\]\((?:#|https:\/\/)[^)]+\))/;

/** A paragraph's text with its marks drawn: {kr} a flag, **x** bold, ==x== the topic in ink, [x](#id) a link within the page, [x](https://…) a link in a new tab. */
export function inline(text: string) {
  return text.split(MARK).map((part, index) => {
    const flag = /^\{(kr|my|hk)\}$/.exec(part);
    if (flag) return <Flag key={index} code={flag[1] as FlagCode} />;
    if (part.startsWith('**'))
      return (
        <strong key={index} className="text-ink font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith('=='))
      return (
        <span key={index} className={INK}>
          {part.slice(2, -2)}
        </span>
      );
    const link = /^\[([^\]]+)\]\(((?:#|https:\/\/)[^)]+)\)$/.exec(part);
    if (link)
      return (
        <a
          key={index}
          href={link[2]}
          {...(link[2].startsWith('https://')
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="text-accent decoration-accent/40 hover:decoration-accent font-medium underline underline-offset-[3px]"
        >
          {link[1]}
        </a>
      );
    return part;
  });
}

function List({ list }: { list: BioList }) {
  return (
    <div className={BODY}>
      <p className={`mb-2.5 ${INK}`}>{list.intro}</p>
      <ul className="flex flex-col gap-2">
        {list.items.map((item) => (
          <li
            key={item.name}
            className={`border-line border-l-2 pl-3.5 ${CLAMP_ITEM}`}
          >
            <strong className="text-ink font-semibold">{item.name}</strong>:{' '}
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The bio: the lead, then paragraphs cut to a short preview until expanded. */
export default function About() {
  const [open, setOpen] = useState(false);
  const [lead, ...rest] = SITE.bio;

  function toggle() {
    if (!open) {
      void transition(() => setOpen(true));
      return;
    }
    // Scroll once the section has shrunk, so the top of About is measured where it ends up.
    void transition(() => setOpen(false)).then(() =>
      document
        .getElementById('about')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );
  }

  return (
    <div
      data-open={String(open)}
      style={{ viewTransitionName: 'about' }}
      className="group/about flex max-w-[62ch] flex-col gap-[26px]"
    >
      <p className={LEAD}>{inline(lead as string)}</p>
      {rest.map((paragraph) =>
        typeof paragraph === 'string' ? (
          <p key={paragraph} className={`${BODY} ${CLAMP}`}>
            {inline(paragraph)}
          </p>
        ) : (
          <List key={paragraph.intro} list={paragraph} />
        )
      )}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="text-ink border-line hover:border-accent hover:text-accent cursor-pointer self-start rounded-full border bg-transparent px-4 py-[9px] text-[13.5px] leading-none font-medium transition-colors duration-200"
      >
        {open ? 'Show less' : 'Read more'}
      </button>
    </div>
  );
}
