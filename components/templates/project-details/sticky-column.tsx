'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface StickyColumnProps {
  children: ReactNode;
}

/**
 * Pins its content while the story scrolls. A column taller than the screen scrolls with the page
 * until its end shows, then holds there. Not pinned at 960px and below, where the page is one column.
 */
export default function StickyColumn({ children }: StickyColumnProps) {
  const column = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const fit = () => {
      const element = column.current;
      if (!element) return;
      setTop(Math.min(0, window.innerHeight - element.offsetHeight));
    };
    fit();
    window.addEventListener('resize', fit);
    // Web fonts change the column's height once they arrive.
    if (document.fonts) void document.fonts.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div
      ref={column}
      style={{ top }}
      className="pt-14 pb-10 max-[961px]:pt-10 max-[961px]:pb-3 min-[961px]:sticky"
    >
      {children}
    </div>
  );
}
