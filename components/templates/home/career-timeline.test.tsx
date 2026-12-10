import { timelineEvents } from '@/lib/career';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CareerTimeline from './career-timeline';

const scrollIntoView = vi.fn();
const TOTAL = timelineEvents('full').length;
const SHOW_ALL = `Show full career · ${TOTAL} roles`;

beforeEach(() => {
  scrollIntoView.mockReset();
  Element.prototype.scrollIntoView = scrollIntoView;
});

function list(container: HTMLElement, mode: 'compact' | 'full') {
  const element = container.querySelector<HTMLElement>(`[data-mode="${mode}"]`);
  if (!element) throw new Error(`no ${mode} list`);
  return element;
}

describe('CareerTimeline', () => {
  it('shows the five notable roles by default', () => {
    const { container } = render(<CareerTimeline />);

    expect(list(container, 'compact')).toBeVisible();
    expect(list(container, 'full')).not.toBeVisible();
    expect(screen.getAllByRole('group')).toHaveLength(5);
    expect(
      within(screen.getAllByRole('group')[0]).getByText('Pocket Chiro', {
        selector: 'b',
      })
    ).toBeInTheDocument();
  });

  it('expands to every role and back, scrolling to the section', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <section id="career">
        <CareerTimeline />
      </section>
    );

    await user.click(screen.getByRole('button', { name: SHOW_ALL }));

    expect(TOTAL).toBe(12);
    expect(list(container, 'full')).toBeVisible();
    expect(list(container, 'compact')).not.toBeVisible();
    expect(screen.getAllByRole('group')).toHaveLength(12);
    expect(scrollIntoView).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Show fewer' }));

    expect(screen.getByRole('button', { name: SHOW_ALL })).toBeInTheDocument();
    expect(screen.getAllByRole('group')).toHaveLength(5);
    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({
      behavior: 'smooth',
      block: 'start',
    });
    expect(scrollIntoView.mock.contexts[0]).toBe(
      container.querySelector('#career')
    );
  });

  it('collapses without a #career section around it', async () => {
    const user = userEvent.setup();
    render(<CareerTimeline />);

    await user.click(screen.getByRole('button', { name: SHOW_ALL }));
    await user.click(screen.getByRole('button', { name: 'Show fewer' }));

    expect(screen.getAllByRole('group')).toHaveLength(5);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('heads the spine with a Now badge', () => {
    const { container } = render(<CareerTimeline />);

    expect(within(list(container, 'compact')).getByText('Now')).toHaveClass(
      'border-accent',
      'text-accent'
    );
  });

  it('draws a year badge where the year changes and a dot where it repeats', () => {
    const { container } = render(<CareerTimeline />);
    const full = list(container, 'full');
    const rows = full.querySelectorAll<HTMLElement>('[data-side]');

    timelineEvents('full').forEach(({ yearBadge }, index) => {
      const row = rows[index];
      if (yearBadge) {
        expect(within(row).getByText(yearBadge)).toHaveClass('border-ink');
        expect(row.querySelector('[data-dot]')).not.toBeInTheDocument();
      } else {
        expect(row.querySelector('[data-dot]')).toBeInTheDocument();
      }
    });
    expect(full.querySelectorAll('[data-dot]').length).toBeGreaterThan(0);
  });

  it('alternates the cards between the two sides, starting on the left', () => {
    const { container } = render(<CareerTimeline />);
    const rows = list(container, 'full').querySelectorAll('[data-side]');

    expect(rows).toHaveLength(TOTAL);
    rows.forEach((row, index) => {
      const left = index % 2 === 0;
      expect(row).toHaveAttribute('data-side', left ? 'left' : 'right');
      expect(
        row.children[left ? 0 : 2].querySelector('details')
      ).not.toBeNull();
      expect(row.children[left ? 2 : 0]).toBeEmptyDOMElement();
    });
  });
});
