import PortfolioList from '@/components/templates/home/portfolio-list';
import { PINNED } from '@/lib/caseStudies';
import { kindCounts, usedKeywords } from '@/lib/portfolio';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('PortfolioList', () => {
  it('renders every project, case studies first', () => {
    render(<PortfolioList />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(28);
    expect(
      links.slice(0, PINNED.length).map((link) => link.getAttribute('href'))
    ).toEqual(PINNED.map((id) => `/projects/${id}`));
  });

  it('gives the filter the real counts and keywords', () => {
    render(<PortfolioList />);

    const counts = kindCounts();
    for (const name of [
      'All',
      `Client · ${counts.work}`,
      `Own · ${counts.personal}`,
    ]) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
    const chips = screen.getByRole('group', { name: 'Keywords' });
    expect(
      within(chips)
        .getAllByRole('button')
        .map((chip) => chip.textContent)
    ).toEqual(usedKeywords());
  });
});
