'use client';

import type { DiagramItem, Diagram as DiagramSpec } from '@/lib/caseStudies';
import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';
import DiagramNode from './diagram-node';
import styles from './diagram.module.css';

interface DiagramProps {
  diagram: DiagramSpec;
}

interface ItemProps {
  item: DiagramItem;
}

interface ItemsProps {
  items: DiagramItem[];
}

function Item({ item }: ItemProps) {
  if (item.kind === 'node') return <DiagramNode node={item.node} />;
  if (item.kind === 'arrow') {
    return (
      <span
        className={item.label ? `${styles.ar} ${styles.lb}` : styles.ar}
        data-kind="arrow"
      >
        {item.label && <i>{item.label}</i>}
      </span>
    );
  }
  if (item.kind === 'fan' || item.kind === 'join') {
    return (
      <div className={styles[item.kind]} data-kind={item.kind}>
        {item.nodes.map((node) => (
          <DiagramNode key={node.label} node={node} />
        ))}
      </div>
    );
  }
  return (
    <div
      className={
        item.highlight ? `${styles.gbox} ${styles.hl}` : `${styles.gbox}`
      }
      data-kind="group"
      data-highlight={item.highlight}
    >
      <span
        className={`absolute top-[9px] left-2.5 flex items-center gap-1.5 text-[11.5px] font-semibold whitespace-nowrap ${
          item.highlight ? 'text-accent' : 'text-muted'
        }`}
      >
        {item.logos.map((logo) => (
          <Image
            key={logo.src}
            src={logo}
            alt=""
            width={14}
            height={14}
            className="h-3.5 w-3.5 object-contain"
          />
        ))}
        {item.label}
      </span>
      <div className={styles.row}>
        <Items items={item.items} />
      </div>
    </div>
  );
}

function Items({ items }: ItemsProps) {
  return items.map((item, index) => <Item key={index} item={item} />);
}

/**
 * A case study's diagram. It reads left to right while every lane fits its width, and top to bottom as soon as
 * one does not.
 */
export default function Diagram({ diagram }: DiagramProps) {
  const figureRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    function orient() {
      const figure = figureRef.current;
      if (!figure) return;
      // Always measured left to right: a column never overflows, so measuring it would flip straight back.
      figure.classList.remove(styles.v);
      const rows = Array.from(figure.querySelectorAll('[data-lane-row]'));
      figure.classList.toggle(
        styles.v,
        rows.some((row) => row.scrollWidth > row.clientWidth + 1)
      );
    }
    orient();
    window.addEventListener('resize', orient);
    // Text widths change when the web font arrives.
    document.fonts?.ready.then(orient);
    return () => window.removeEventListener('resize', orient);
  }, [diagram]);

  return (
    <figure
      ref={figureRef}
      className="mt-[22px]"
      role="img"
      aria-label={diagram.ariaLabel}
    >
      <h4 className="text-muted mb-3 text-[13.5px] leading-[1.35] font-semibold tracking-[-0.01em]">
        {diagram.title}
      </h4>
      <div className="flex flex-col gap-4">
        {diagram.lanes.map((lane, index) => (
          <div key={index}>
            {lane.label && (
              <span className="text-faint mb-1.5 block text-[12px]">
                {lane.label}
              </span>
            )}
            <div className={styles.row} data-lane-row="">
              <Items items={lane.items} />
            </div>
          </div>
        ))}
      </div>
      {diagram.band && (
        <div className="bg-track text-ink mt-2.5 flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-[12.5px] font-semibold">
          <Image
            src={diagram.band.logo}
            alt=""
            width={16}
            height={16}
            className="h-4 w-4 object-contain"
          />
          {diagram.band.label}
        </div>
      )}
    </figure>
  );
}
