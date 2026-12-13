'use client';

import type { TimelineRole } from '@/lib/career';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { RoleDates, RoleMark } from './career-card';

interface RoleDialogProps {
  /** The role to show; null keeps the dialog closed. */
  role: TimelineRole | null;
  /** Called once the dialog has closed, by the close button, Esc or a click outside it. */
  onClose: () => void;
}

/**
 * A role's details in a modal: who and when on the left, the story and its projects on the
 * right, so the description reads at a comfortable width instead of a narrow card's.
 */
export default function RoleDialog({ role, onClose }: RoleDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  // The last role shown stays in the dialog while it animates closed.
  const [shown, setShown] = useState(role);
  if (role && role !== shown) setShown(role);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !role || dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }, [role]);

  function close() {
    const dialog = ref.current!;
    if (typeof dialog.close === 'function') dialog.close();
    else {
      dialog.removeAttribute('open');
      onClose();
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="role-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="role-dialog bg-bg text-muted border-line m-auto max-h-[calc(100dvh-48px)] w-[min(780px,calc(100%-32px))] overflow-auto rounded-2xl border p-0 shadow-[0_24px_64px_rgb(23_24_27/0.18)]"
    >
      {shown && (
        <div className="relative grid grid-cols-[220px_1fr] gap-9 p-9 max-[720px]:grid-cols-1 max-[720px]:gap-6 max-[720px]:p-6">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="text-faint hover:text-ink hover:bg-track absolute top-3.5 right-3.5 grid size-9 cursor-pointer place-items-center rounded-full text-[22px] leading-none transition-colors duration-150"
          >
            ×
          </button>
          <aside className="flex flex-col gap-3">
            <RoleMark role={shown} size="large" />
            <div className="leading-[1.35]">
              <h3
                id="role-dialog-title"
                className="text-ink text-[19px] font-semibold tracking-[-0.01em]"
              >
                {shown.company}
              </h3>
              <p className="mt-1 text-[15px]">{shown.position}</p>
              <p
                className={`mt-2 font-mono text-[13.5px] ${
                  shown.now ? 'text-accent' : 'text-faint'
                }`}
              >
                <RoleDates role={shown} />
              </p>
            </div>
            {shown.link && (
              <a
                href={shown.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent decoration-accent/40 hover:decoration-accent self-start text-[14px] font-medium underline underline-offset-[3px]"
              >
                Visit the website ↗
              </a>
            )}
          </aside>
          <div className="flex flex-col gap-5 pr-6 max-[720px]:pr-0">
            <p className="text-[16px] leading-[1.75]">{shown.description}</p>
            {shown.projects.length > 0 && (
              <div className="border-line flex flex-wrap gap-2 border-t pt-4">
                {shown.projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="text-ink border-line hover:border-accent hover:text-accent rounded-full border px-3.5 py-[7px] text-[13.5px] leading-none font-medium transition-colors duration-200"
                  >
                    {project.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
