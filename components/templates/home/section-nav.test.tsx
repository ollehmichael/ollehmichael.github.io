import { TestIntersectionObserver } from '@/test/setup';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SectionNav from './section-nav';

function renderNav() {
  return render(
    <>
      <SectionNav />
      <section id="about" />
      <section id="career" />
      <section id="portfolio" />
    </>
  );
}

/** next/link makes observers of its own, so pick the nav's by its margin. */
function navObserver() {
  return TestIntersectionObserver.instances.find(
    ({ options }) => options?.rootMargin === '-45% 0px -50% 0px'
  ) as TestIntersectionObserver;
}

const link = (name: string) => screen.getByRole('link', { name });

function expectActive(active: string) {
  ['About', 'Career', 'Portfolio'].forEach((name) => {
    if (name === active) {
      expect(link(name)).toHaveAttribute('aria-current', 'true');
      expect(link(name)).toHaveClass('text-ink', 'before:w-16');
    } else {
      expect(link(name)).not.toHaveAttribute('aria-current');
      expect(link(name)).toHaveClass('text-faint', 'before:w-8');
    }
  });
}

function trigger(id: string, isIntersecting: boolean) {
  const section = document.getElementById(id) as HTMLElement;
  act(() => navObserver().trigger(section, isIntersecting));
}

describe('SectionNav', () => {
  it('links the three sections, About active at first', () => {
    renderNav();
    expect(link('About')).toHaveAttribute('href', '#about');
    expect(link('Career')).toHaveAttribute('href', '#career');
    expect(link('Portfolio')).toHaveAttribute('href', '#portfolio');
    expectActive('About');
  });

  it('watches the middle of the screen for all three sections', () => {
    renderNav();
    expect(navObserver().targets.map((el) => el.id)).toEqual([
      'about',
      'career',
      'portfolio',
    ]);
  });

  it('follows the section in view and ignores one leaving', () => {
    renderNav();
    trigger('career', true);
    expectActive('Career');
    trigger('portfolio', false);
    expectActive('Career');
    trigger('portfolio', true);
    expectActive('Portfolio');
  });

  it('stops observing when removed', () => {
    const { unmount } = renderNav();
    unmount();
    expect(TestIntersectionObserver.instances[0].disconnect).toHaveBeenCalled();
  });
});
