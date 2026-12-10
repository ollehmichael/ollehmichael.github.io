import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProjectsMoved, { metadata } from './page';

describe('/projects stub', () => {
  it('sends visitors to the portfolio section', () => {
    render(<ProjectsMoved />);
    expect(
      document.head.querySelector('meta[http-equiv="refresh"]')
    ).toHaveAttribute('content', '0; url=/#portfolio');
    expect(screen.getByRole('link', { name: 'home page' })).toHaveAttribute(
      'href',
      '/#portfolio'
    );
    expect(metadata.title).toBe('Portfolio');
  });
});
