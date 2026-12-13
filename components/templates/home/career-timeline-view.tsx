'use client';

import type { TimelineEvent, TimelineMode, TimelineRole } from '@/lib/career';
import { transition, transitionName } from '@/lib/viewTransition';
import { useState } from 'react';
import CareerCard from './career-card';
import styles from './career-timeline.module.css';
import RoleDialog from './role-dialog';

const MODES: TimelineMode[] = ['compact', 'full'];

const ROW =
  'relative grid grid-cols-[1fr_84px_1fr] items-center max-[961px]:grid-cols-[56px_1fr]';
const SIDE =
  'max-[961px]:col-start-2 max-[961px]:row-start-1 max-[961px]:pr-0 max-[961px]:pl-3.5 max-[961px]:empty:hidden';
const SPINE =
  'relative z-[1] flex justify-center max-[961px]:col-start-1 max-[961px]:row-start-1';
const BADGE =
  'bg-bg inline-block rounded-lg border-2 px-2.5 py-1.5 font-mono text-[15px] leading-none font-semibold tracking-[0.02em] max-[961px]:px-1.5 max-[961px]:py-[5px] max-[961px]:text-[12px]';

interface CareerTimelineViewProps {
  /** The events for each mode, computed on the server so the career data never ships to the browser. */
  lists: Record<TimelineMode, TimelineEvent[]>;
}

/**
 * The centre-spine career timeline's view: the notable roles by default, every role on demand.
 * Both lists stay mounted; clicking a card opens that role's details in one shared dialog.
 */
export default function CareerTimelineView({ lists }: CareerTimelineViewProps) {
  const [mode, setMode] = useState<TimelineMode>('compact');
  const [selected, setSelected] = useState<TimelineRole | null>(null);
  const expanded = mode === 'full';

  // Each role carries the same name in both lists, so a role already shown glides to its new
  // place while the roles the other list adds or drops fade in or out.
  function toggle() {
    if (!expanded) {
      void transition(() => setMode('full'));
      return;
    }
    // Scroll once the full list has gone, so the top of Career is measured where it ends up.
    void transition(() => setMode('compact')).then(() =>
      document
        .getElementById('career')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );
  }

  return (
    <div>
      {MODES.map((list) => {
        const compact = list === 'compact';
        return (
          <div
            key={list}
            data-mode={list}
            hidden={list !== mode}
            className={`flex max-w-[820px] flex-col gap-3.5 ${styles.tline} ${
              compact ? `max-[961px]:gap-2.5 ${styles.compact}` : ''
            }`}
          >
            <div
              style={{ viewTransitionName: 'role-now' }}
              className={`${ROW} ${styles.ev} ${styles.end}`}
            >
              <div className={SIDE} />
              <div className={`${SPINE} pt-1`}>
                <span className={`${BADGE} border-accent text-accent`}>
                  {'Now'}
                </span>
              </div>
              <div className={SIDE} />
            </div>
            {lists[list].map(({ role, side, yearBadge }) => {
              const card = (
                <CareerCard
                  role={role}
                  side={side}
                  compact={compact}
                  onOpen={setSelected}
                />
              );
              return (
                <div
                  key={`${role.company}-${role.position}`}
                  data-side={side}
                  style={{
                    viewTransitionName: transitionName(
                      'role',
                      `${role.company} ${role.position}`
                    ),
                    viewTransitionClass: 'role',
                  }}
                  className={`${ROW} ${styles.ev}`}
                >
                  <div
                    className={`${SIDE} ${side === 'left' ? 'pr-[22px]' : ''}`}
                  >
                    {side === 'left' && card}
                  </div>
                  <div className={SPINE}>
                    {yearBadge ? (
                      <span className={`${BADGE} border-ink text-ink`}>
                        {yearBadge}
                      </span>
                    ) : (
                      <span
                        data-dot=""
                        className="border-faint bg-bg size-2.5 rounded-full border-2"
                      />
                    )}
                  </div>
                  <div
                    className={`${SIDE} ${side === 'right' ? 'pl-[22px]' : ''}`}
                  >
                    {side === 'right' && card}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
      <button
        type="button"
        onClick={toggle}
        className="text-ink border-line hover:border-accent hover:text-accent mx-auto mt-[18px] block cursor-pointer rounded-full border bg-transparent px-4 py-[9px] text-[13.5px] leading-none font-medium transition-colors duration-200"
      >
        {expanded
          ? 'Show fewer'
          : `Show full career · ${lists.full.length} roles`}
      </button>
      <RoleDialog role={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
