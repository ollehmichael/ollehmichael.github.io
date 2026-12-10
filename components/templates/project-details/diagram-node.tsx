import Icon from '@/components/atoms/icon';
import type { DiagramNode as NodeSpec } from '@/lib/caseStudies';
import Image from 'next/image';
import styles from './diagram.module.css';

interface DiagramNodeProps {
  node: NodeSpec;
}

/** One box of a diagram: its tech logos or its icon, then what it is. Accent marks what Michael built. */
export default function DiagramNode({ node }: DiagramNodeProps) {
  const logos = node.logos ?? [];
  const pair = logos.length > 1;
  const size = pair ? 16 : 18;
  return (
    <div
      className={`${styles.nd} bg-bg flex max-w-[112px] min-w-[78px] flex-initial flex-col items-center gap-[7px] rounded-[10px] border px-1.5 py-2.5 text-center ${
        node.highlight
          ? 'border-accent shadow-[0_0_0_3px_var(--color-glow)]'
          : 'border-line'
      }`}
      data-highlight={node.highlight}
    >
      <span
        className={`${styles.ni} bg-track flex h-8 flex-none items-center justify-center gap-[3px] rounded-lg ${
          pair ? 'w-[46px]' : 'w-8'
        } ${node.highlight ? 'text-accent' : 'text-ink'}`}
      >
        {logos.length > 0
          ? logos.map((logo) => (
              <Image
                key={logo.src}
                src={logo}
                alt=""
                width={size}
                height={size}
                className={`object-contain ${pair ? 'h-4 w-4' : 'h-[18px] w-[18px]'}`}
              />
            ))
          : node.icon && (
              <Icon name={node.icon} className="h-[18px] w-[18px]" />
            )}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <b className="text-ink text-[12.5px] leading-[1.25] font-semibold">
          {node.label}
        </b>
        {node.sub && (
          <small className="text-muted text-[11px] leading-[1.3]">
            {node.sub}
          </small>
        )}
      </span>
    </div>
  );
}
