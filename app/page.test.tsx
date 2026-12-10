import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from './page';

describe('Home route', () => {
  it('renders the home view', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Michael Han' })
    ).toBeInTheDocument();
  });
});
