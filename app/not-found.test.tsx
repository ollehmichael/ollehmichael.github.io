import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotFound, { metadata } from './not-found';

describe('404', () => {
  it('says the page is missing and links home', () => {
    render(<NotFound />);
    expect(
      screen.getByRole('heading', { name: 'Page not found' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Back to the home page' })
    ).toHaveAttribute('href', '/');
  });

  it('titles the tab "Page not found · Michael Han" through the layout template', () => {
    expect(metadata.title).toBe('Page not found');
  });
});
