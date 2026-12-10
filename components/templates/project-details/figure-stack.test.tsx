import { caseStudy } from '@/lib/caseStudies';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FigureStack from './figure-stack';

describe('FigureStack', () => {
  it('shows each figure as its number, word and line', () => {
    const figures = caseStudy('supply-chain-management')?.figures ?? [];
    render(<FigureStack figures={figures} />);
    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(3);
    figures.forEach((figure, index) => {
      expect(rows[index]).toHaveTextContent(`${figure.value} ${figure.word}`);
      expect(rows[index]).toHaveTextContent(figure.line);
    });
  });
});
