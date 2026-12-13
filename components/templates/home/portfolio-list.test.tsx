import PortfolioList from '@/components/templates/home/portfolio-list';
import { PINNED } from '@/lib/caseStudies';
import { kindCounts, LIVE_PRODUCTS, usedKeywords } from '@/lib/portfolio';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('PortfolioList', () => {
  it('renders every project, the live product and case studies first', () => {
    render(<PortfolioList />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(32);
    const top = [...LIVE_PRODUCTS, ...PINNED];
    expect(
      links.slice(0, top.length).map((link) => link.getAttribute('href'))
    ).toEqual(top.map((id) => `/projects/${id}`));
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
