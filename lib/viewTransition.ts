import { flushSync } from 'react-dom';

/**
 * Applies a state change as a view transition, so what moves on screen glides instead of jumping.
 * Falls back to an instant change when the reader prefers reduced motion or the browser has no
 * view transitions. Resolves once the change has settled on screen.
 */
export function transition(update: () => void): Promise<void> {
  const apply = () => flushSync(update);
  const reduce = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (!reduce && typeof document.startViewTransition === 'function') {
    return document.startViewTransition(apply).finished;
  }
  apply();
  return Promise.resolve();
}

/** A view-transition name built from any text: letters, digits and dashes only, as CSS requires. */
export function transitionName(prefix: string, text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${prefix}-${slug}`;
}
