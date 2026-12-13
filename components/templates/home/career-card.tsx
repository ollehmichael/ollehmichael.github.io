import Icon from '@/components/atoms/icon';
import type { TimelineEvent, TimelineRole } from '@/lib/career';
import { durationLabel, useThisMonth } from '@/lib/duration';
import Image from 'next/image';
import styles from './career-timeline.module.css';

interface CareerCardProps {
  role: TimelineRole;
  side: TimelineEvent['side'];
  /** The compact list draws tighter cards. */
  compact: boolean;
  /** Opens the role's details. */
  onOpen: (role: TimelineRole) => void;
}

/** The role's logo, or its icon when the site has no logo for it. */
export function RoleMark({
  role,
  size,
}: {
  role: TimelineRole;
  size: 'small' | 'card' | 'large';
}) {
  const box = { small: 'size-[30px]', card: 'size-[34px]', large: 'size-12' }[
    size
  ];
  return (
    <span
      className={`bg-track text-accent grid shrink-0 place-items-center rounded-[9px] ${box}`}
    >
      {role.logo ? (
        <Image
          src={role.logo}
          alt=""
          className={`${size === 'large' ? 'size-9' : 'size-6'} rounded-[6px] object-contain`}
        />
      ) : (
        <Icon
          name={role.icon}
          className={size === 'large' ? 'size-6' : 'size-[18px]'}
        />
      )}
    </span>
  );
}

/** "Aug 2022 – Now (4y 5m)": the dates, and the time in the role once it can be worked out. */
export function RoleDates({ role }: { role: TimelineRole }) {
  const label = durationLabel(role.start, role.end, useThisMonth());
  return (
    <>
      {role.dates}
      {label && <span className="opacity-75">{` (${label})`}</span>}
    </>
  );
}

/** One role on the timeline; clicking it opens the role's details. */
export default function CareerCard({
  role,
  side,
  compact,
  onOpen,
}: CareerCardProps) {
  const connector = side === 'left' ? styles.cardLeft : styles.cardRight;
  const border = role.now
    ? 'border-accent shadow-[4px_4px_0_var(--color-glow)]'
    : 'border-line';

  return (
    <button
      type="button"
      data-now={role.now}
      aria-haspopup="dialog"
      onClick={() => onOpen(role)}
      className={`bg-bg hover:border-ink relative grid w-full cursor-pointer items-start rounded-xl border-[1.5px] text-left transition-[border-color,box-shadow,translate] duration-200 ease-[ease] hover:-translate-y-px ${border} ${connector} ${
        compact
          ? 'grid-cols-[30px_1fr] gap-2.5 px-3 py-2.5'
          : 'grid-cols-[34px_1fr] gap-3 p-3.5'
      }`}
    >
      <RoleMark role={role} size={compact ? 'small' : 'card'} />
      <span className="flex min-w-0 flex-col leading-[1.35]">
        <b className="text-ink text-[15px] font-semibold">{role.short}</b>
        <span className="text-[13.5px]">{role.position}</span>
        <span
          className={`font-mono text-[13.5px] leading-[1.4] ${
            compact ? 'mt-0.5' : 'mt-1'
          } ${role.now ? 'text-accent' : 'text-faint'}`}
        >
          <RoleDates role={role} />
        </span>
      </span>
    </button>
  );
}
