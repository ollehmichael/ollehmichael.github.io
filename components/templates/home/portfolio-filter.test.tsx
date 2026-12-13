import PortfolioFilter from '@/components/templates/home/portfolio-filter';
import type { PortfolioRow } from '@/lib/portfolio';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function rowOf(
  id: string,
  kind: PortfolioRow['kind'],
  keywords: string[]
): PortfolioRow {
  return {
    id,
    title: id,
    line: `About ${id}.`,
    keywords,
    tags: keywords.slice(0, 4),
    org: 'Org',
    year: '2025',
    kind,
    image: null,
    icon: 'work',
    caseStudy: false,
    liveProduct: false,
    nda: false,
  };
}

const rows = [
  rowOf('client-web', 'work', ['Web']),
  rowOf('client-ai', 'work', ['AI']),
  rowOf('own-web', 'personal', ['Web']),
];

function setup() {
  render(
    <PortfolioFilter
      rows={rows}
      keywords={['AI', 'Web']}
      counts={{ all: 3, work: 2, personal: 1 }}
    />
  );
  return userEvent.setup();
}

const titles = () =>
  screen
    .queryAllByRole('link')
    .map((link) => link.getAttribute('href')?.replace('/projects/', ''));

const button = (name: string) => screen.getByRole('button', { name });

const heading = () => screen.getByRole('heading', { level: 2 });

describe('PortfolioFilter', () => {
  it('starts with every row, All pressed and no keyword pressed', () => {
    setup();

    expect(titles()).toEqual(['client-web', 'client-ai', 'own-web']);
    expect(heading()).toHaveTextContent('Portfolio 3');
    expect(button('All')).toHaveAttribute('aria-pressed', 'true');
    const chips = screen.getByRole('group', { name: 'Keywords' });
    for (const chip of within(chips).getAllByRole('button')) {
      expect(chip).toHaveAttribute('aria-pressed', 'false');
    }
    expect(screen.queryByText('No projects match.')).not.toBeInTheDocument();
  });

  it('filters by kind and counts what is shown', async () => {
    const user = setup();

    await user.click(button('Client · 2'));
    expect(titles()).toEqual(['client-web', 'client-ai']);
    expect(heading()).toHaveTextContent('Portfolio 2');
    expect(button('Client · 2')).toHaveAttribute('aria-pressed', 'true');
    expect(button('All')).toHaveAttribute('aria-pressed', 'false');

    await user.click(button('Own · 1'));
    expect(titles()).toEqual(['own-web']);

    await user.click(button('All'));
    expect(titles()).toHaveLength(3);
  });

  it('holds one keyword at a time and clears it on a second click', async () => {
    const user = setup();

    await user.click(button('Web'));
    expect(titles()).toEqual(['client-web', 'own-web']);
    expect(heading()).toHaveTextContent('Portfolio 2');

    await user.click(button('AI'));
    expect(titles()).toEqual(['client-ai']);
    expect(button('AI')).toHaveAttribute('aria-pressed', 'true');
    expect(button('Web')).toHaveAttribute('aria-pressed', 'false');

    await user.click(button('AI'));
    expect(titles()).toHaveLength(3);
    expect(button('AI')).toHaveAttribute('aria-pressed', 'false');
  });

  it('combines kind and keyword, and says when nothing matches', async () => {
    const user = setup();

    await user.click(button('Web'));
    await user.click(button('Client · 2'));
    expect(titles()).toEqual(['client-web']);

    await user.click(button('AI'));
    await user.click(button('Own · 1'));
    expect(titles()).toEqual([]);
    expect(heading()).toHaveTextContent('Portfolio 0');
    expect(screen.getByText('No projects match.')).toBeInTheDocument();
  });
});
