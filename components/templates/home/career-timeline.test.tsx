import { timelineEvents } from '@/lib/career';
import { render, screen, waitFor, within } from '@testing-library/react';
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

/** The role cards on screen: each one a button that opens its dialog. */
const cards = () =>
  screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-haspopup') === 'dialog');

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
    expect(cards()).toHaveLength(5);
    expect(
      within(cards()[0]).getByText('Knowbi', { selector: 'b' })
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

    expect(TOTAL).toBe(11);
    expect(list(container, 'full')).toBeVisible();
    expect(list(container, 'compact')).not.toBeVisible();
    expect(cards()).toHaveLength(11);
    expect(scrollIntoView).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Show fewer' }));

    expect(screen.getByRole('button', { name: SHOW_ALL })).toBeInTheDocument();
    expect(cards()).toHaveLength(5);
    await waitFor(() =>
      expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({
        behavior: 'smooth',
        block: 'start',
      })
    );
    expect(scrollIntoView.mock.contexts[0]).toBe(
      container.querySelector('#career')
    );
  });

  it('collapses without a #career section around it', async () => {
    const user = userEvent.setup();
    render(<CareerTimeline />);

    await user.click(screen.getByRole('button', { name: SHOW_ALL }));
    await user.click(screen.getByRole('button', { name: 'Show fewer' }));

    expect(cards()).toHaveLength(5);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('opens a role’s details in a dialog when its card is clicked', async () => {
    const user = userEvent.setup();
    render(<CareerTimeline />);

    await user.click(cards()[0]);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByRole('heading')).toHaveTextContent('Knowbi');

    await user.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(dialog).not.toHaveAttribute('open');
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
      expect(row.children[left ? 0 : 2].querySelector('button')).not.toBeNull();
      expect(row.children[left ? 2 : 0]).toBeEmptyDOMElement();
    });
  });
});
