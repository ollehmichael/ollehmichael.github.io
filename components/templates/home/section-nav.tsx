'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'career', label: 'Career' },
  { id: 'portfolio', label: 'Portfolio' },
];

const LINK =
  'inline-flex w-max items-center gap-3.5 font-mono text-[12.5px] leading-none font-medium tracking-[0.12em] uppercase transition-colors duration-200 hover:text-ink before:h-px before:[transition:width_.25s_cubic-bezier(.2,.7,.2,1),background-color_.2s]';
const ACTIVE = 'text-ink before:w-16 before:bg-accent';
const IDLE = 'text-faint before:w-8 before:bg-current';

/** The in-page nav: its line grows beside whichever section holds the middle of the screen. */
export default function SectionNav() {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document
      .querySelectorAll(SECTIONS.map(({ id }) => `#${id}`).join(', '))
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="mt-11 flex flex-col gap-3.5 max-[961px]:hidden"
    >
      {SECTIONS.map(({ id, label }) => (
        <Link
          key={id}
          href={`#${id}`}
          aria-current={id === activeId ? 'true' : undefined}
          className={`${LINK} ${id === activeId ? ACTIVE : IDLE}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
