import { afterEach, describe, expect, it, vi } from 'vitest';
import { transition, transitionName } from './viewTransition';

/** The document as a test sees it: with or without view transitions. */
const doc = document as unknown as { startViewTransition?: unknown };

afterEach(() => {
  delete doc.startViewTransition;
  vi.unstubAllGlobals();
});

describe('transition', () => {
  it('runs the change at once when the browser has no view transitions', async () => {
    const update = vi.fn();
    await transition(update);
    expect(update).toHaveBeenCalledOnce();
  });

  it('runs the change inside a view transition when the browser has them', async () => {
    const update = vi.fn();
    const start = vi.fn((run: () => void) => {
      run();
      return { finished: Promise.resolve() };
    });
    doc.startViewTransition = start;
    await transition(update);
    expect(start).toHaveBeenCalledOnce();
    expect(update).toHaveBeenCalledOnce();
  });

  it('skips the animation for a reader who prefers reduced motion', async () => {
    const update = vi.fn();
    const start = vi.fn();
    doc.startViewTransition = start;
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    await transition(update);
    expect(start).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledOnce();
  });
});

describe('transitionName', () => {
  it('keeps letters, digits and dashes only', () => {
    expect(
      transitionName('role', 'PALO IT Hong Kong · Software Engineer')
    ).toBe('role-palo-it-hong-kong-software-engineer');
    expect(transitionName('role', ' (Self-Employed) ')).toBe(
      'role-self-employed'
    );
  });
});
