import { SITE } from '@/lib/site';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HomeView from './home';

vi.mock('@/components/templates/home/career-timeline', () => ({
  default: () => <div data-testid="career-timeline" />,
}));
vi.mock('@/components/templates/home/portfolio-list', () => ({
  default: () => <div data-testid="portfolio-list" />,
}));

describe('HomeView', () => {
  it('renders About, Career and Portfolio in order', () => {
    const { container } = render(<HomeView />);
    const sections = [...container.querySelectorAll('main > section')];
    expect(sections.map((section) => section.id)).toEqual([
      'about',
      'career',
      'portfolio',
    ]);
    const [about, career, portfolio] = sections;
    expect(about).toContainElement(screen.getByText(/^Born in Korea/));
    expect(career).toContainElement(screen.getByTestId('career-timeline'));
    expect(portfolio).toContainElement(screen.getByTestId('portfolio-list'));
  });

  it('heads About and Career, leaving Portfolio its own heading', () => {
    render(<HomeView />);
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    ).toEqual(['About', 'Career']);
  });

  it('has the identity column beside the content and a footer', () => {
    render(<HomeView />);
    expect(screen.getByRole('complementary')).toContainElement(
      screen.getByRole('heading', { level: 1, name: SITE.name })
    );
    expect(
      screen.getByText(`${SITE.name} · ${SITE.location}`)
    ).toBeInTheDocument();
  });
});
