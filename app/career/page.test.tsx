import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CareerMoved, { metadata } from './page';

describe('/career stub', () => {
  it('sends visitors to the career section', () => {
    render(<CareerMoved />);
    expect(
      document.head.querySelector('meta[http-equiv="refresh"]')
    ).toHaveAttribute('content', '0; url=/#career');
    expect(screen.getByRole('link', { name: 'home page' })).toHaveAttribute(
      'href',
      '/#career'
    );
    expect(metadata.title).toBe('Career');
  });
});
