import Icon from '@/components/atoms/icon';
import type { TimelineEvent, TimelineRole } from '@/lib/career';
import Image from 'next/image';
import Link from 'next/link';
import styles from './career-timeline.module.css';

interface CareerCardProps {
  role: TimelineRole;
  side: TimelineEvent['side'];
  /** The compact list draws tighter cards. */
  compact: boolean;
}

/** One role on the timeline; it opens to its description and project links. */
export default function CareerCard({ role, side, compact }: CareerCardProps) {
  const connector = side === 'left' ? styles.cardLeft : styles.cardRight;
  const border = role.now
    ? 'border-accent shadow-[4px_4px_0_var(--color-glow)]'
    : 'border-line';

  return (
    <details
      data-now={role.now}
      className={`bg-bg hover:border-ink open:border-ink relative rounded-xl border-[1.5px] transition-[border-color,box-shadow,translate] duration-200 ease-[ease] hover:-translate-y-px ${border} ${connector}`}
    >
      <summary
        className={`grid cursor-pointer list-none items-start [&::-webkit-details-marker]:hidden ${
          compact
            ? 'grid-cols-[30px_1fr] gap-2.5 px-3 py-2.5'
            : 'grid-cols-[34px_1fr] gap-3 p-3.5'
        }`}
      >
        <span
          className={`bg-track text-accent grid place-items-center rounded-[9px] ${
            compact ? 'size-[30px]' : 'size-[34px]'
          }`}
        >
          {role.logo ? (
            <Image src={role.logo} alt="" className="size-6 object-contain" />
          ) : (
            <Icon name={role.icon} className="size-[18px]" />
          )}
        </span>
        <span className="flex min-w-0 flex-col leading-[1.35]">
          <b className="text-ink text-[15px] font-semibold">{role.short}</b>
          <span className="text-[13.5px]">{role.position}</span>
          <span
            className={`font-mono text-[13.5px] leading-[1.4] ${
              compact ? 'mt-0.5' : 'mt-1'
            } ${role.now ? 'text-accent' : 'text-faint'}`}
          >
            {role.dates}
          </span>
        </span>
      </summary>
      <div className="pr-3.5 pb-3.5 pl-[60px] text-[14px] max-[961px]:pl-3.5">
        <p>{role.description}</p>
        {role.projects.length > 0 && (
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {role.projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="text-ink border-line hover:border-accent hover:text-accent border-b font-medium"
              >
                {project.title}
              </Link>
            ))}
          </p>
        )}
      </div>
    </details>
  );
}
