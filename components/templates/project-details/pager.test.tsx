import { pager, portfolioRows } from '@/lib/portfolio';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Pager from './pager';

const rows = portfolioRows();
const first = rows[0];
const last = rows[rows.length - 1];

describe('Pager', () => {
  it('links the previous and next project under their labels', () => {
    const { prev, next } = pager('ai-presales-pipeline');
    render(<Pager prev={prev} next={next} />);
    expect(
      screen.getByRole('link', { name: `Previous${prev.title}` })
    ).toHaveAttribute('href', `/projects/${prev.id}`);
    expect(
      screen.getByRole('link', { name: `Next${next.title}` })
    ).toHaveAttribute('href', `/projects/${next.id}`);
  });

  it.each([
    ['first', first.id, 'Previous', last],
    ['last', last.id, 'Next', first],
  ])('wraps around from the %s project', (_, id, label, target) => {
    render(<Pager {...pager(id)} />);
    expect(
      screen.getByRole('link', { name: `${label}${target.title}` })
    ).toHaveAttribute('href', `/projects/${target.id}`);
  });
});
