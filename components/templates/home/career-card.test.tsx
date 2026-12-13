import type { TimelineRole } from '@/lib/career';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CareerCard, { RoleMark } from './career-card';

const role: TimelineRole = {
  company: 'Acme Limited',
  short: 'Acme',
  position: 'Engineer',
  dates: 'Aug 2016 – Jun 2018',
  start: 'Aug 2016',
  end: 'Jun 2018',
  link: null,
  now: false,
  description: 'Built things.',
  logo: null,
  icon: 'rocket',
  projects: [],
};

describe('CareerCard', () => {
  it('shows the company, position, dates and time in the role, and keeps the story for the dialog', () => {
    render(<CareerCard role={role} side="left" compact onOpen={vi.fn()} />);

    expect(screen.getByText('Acme')).toBeInTheDocument();
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    const dates = screen.getByText(/Aug 2016 – Jun 2018/);
    expect(dates).toHaveTextContent('Aug 2016 – Jun 2018 (1y 11m)');
    expect(dates).toHaveClass('text-faint');
    expect(screen.queryByText('Built things.')).not.toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveAttribute('data-now', 'false');
  });

  it('opens the role’s details when clicked', () => {
    const onOpen = vi.fn();
    render(<CareerCard role={role} side="left" compact onOpen={onOpen} />);

    const card = screen.getByRole('button');
    expect(card).toHaveAttribute('aria-haspopup', 'dialog');
    fireEvent.click(card);
    expect(onOpen).toHaveBeenCalledWith(role);
  });

  it('marks a running role with the accent border, glow and dates', () => {
    render(
      <CareerCard
        role={{ ...role, now: true, end: null, dates: 'Aug 2016 – Now' }}
        side="right"
        compact={false}
        onOpen={vi.fn()}
      />
    );

    const card = screen.getByRole('button');
    expect(card).toHaveAttribute('data-now', 'true');
    expect(card).toHaveClass(
      'border-accent',
      'shadow-[4px_4px_0_var(--color-glow)]'
    );
    expect(screen.getByText(/Aug 2016 – Now/)).toHaveClass('text-accent');
    expect(screen.getByText(/Aug 2016 – Now/).textContent).toMatch(
      /\(\d+y( \d+m)?\)$/
    );
  });

  it('draws the icon when there is no logo', () => {
    const { container } = render(
      <CareerCard role={role} side="left" compact onOpen={vi.fn()} />
    );

    expect(container.querySelector('[data-icon="rocket"]')).toBeInTheDocument();
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('draws the logo instead of the icon', () => {
    const logo = { src: '/logo.png', width: 64, height: 64 };
    const { container } = render(
      <CareerCard
        role={{ ...role, logo }}
        side="left"
        compact
        onOpen={vi.fn()}
      />
    );

    expect(container.querySelector('img')).toHaveAttribute('src', '/logo.png');
    expect(container.querySelector('[data-icon]')).not.toBeInTheDocument();
  });
});

describe('RoleMark', () => {
  it('draws a larger logo or icon for the dialog', () => {
    const logo = { src: '/logo.png', width: 64, height: 64 };
    const { container, rerender } = render(
      <RoleMark role={{ ...role, logo }} size="large" />
    );
    expect(container.firstElementChild).toHaveClass('size-12');
    expect(container.querySelector('img')).toHaveClass('size-9');
    rerender(<RoleMark role={role} size="large" />);
    expect(container.querySelector('[data-icon="rocket"]')).toHaveClass(
      'size-6'
    );
  });
});
