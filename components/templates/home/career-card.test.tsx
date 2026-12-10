import type { TimelineRole } from '@/lib/career';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CareerCard from './career-card';

const role: TimelineRole = {
  company: 'Acme Limited',
  short: 'Acme',
  position: 'Engineer',
  dates: 'Aug 2016 – Jun 2018',
  now: false,
  description: 'Built things.',
  logo: null,
  icon: 'rocket',
  projects: [],
};

describe('CareerCard', () => {
  it('shows the company, position, dates and description', () => {
    render(<CareerCard role={role} side="left" compact />);

    expect(screen.getByText('Acme')).toBeInTheDocument();
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    expect(screen.getByText('Aug 2016 – Jun 2018')).toHaveClass('text-faint');
    expect(screen.getByText('Built things.')).toBeInTheDocument();
    expect(screen.getByRole('group')).toHaveAttribute('data-now', 'false');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('marks a running role with the accent border, glow and dates', () => {
    render(
      <CareerCard role={{ ...role, now: true }} side="right" compact={false} />
    );

    const card = screen.getByRole('group');
    expect(card).toHaveAttribute('data-now', 'true');
    expect(card).toHaveClass(
      'border-accent',
      'shadow-[4px_4px_0_var(--color-glow)]'
    );
    expect(screen.getByText(role.dates)).toHaveClass('text-accent');
  });

  it('draws the icon when there is no logo', () => {
    const { container } = render(
      <CareerCard role={role} side="left" compact />
    );

    expect(container.querySelector('[data-icon="rocket"]')).toBeInTheDocument();
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('draws the logo instead of the icon', () => {
    const logo = { src: '/logo.png', width: 64, height: 64 };
    const { container } = render(
      <CareerCard role={{ ...role, logo }} side="left" compact />
    );

    expect(container.querySelector('img')).toHaveAttribute('src', '/logo.png');
    expect(container.querySelector('[data-icon]')).not.toBeInTheDocument();
  });

  it('links to each of the role’s projects', () => {
    const projects = [
      { id: 'first', title: 'First project' },
      { id: 'second', title: 'Second project' },
    ];
    render(<CareerCard role={{ ...role, projects }} side="left" compact />);

    expect(
      screen.getByRole('link', { name: 'First project', hidden: true })
    ).toHaveAttribute('href', '/projects/first');
    expect(
      screen.getByRole('link', { name: 'Second project', hidden: true })
    ).toHaveAttribute('href', '/projects/second');
  });
});
