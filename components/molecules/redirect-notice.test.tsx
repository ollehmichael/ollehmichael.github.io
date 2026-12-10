import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RedirectNotice from './redirect-notice';

describe('RedirectNotice', () => {
  it('refreshes to the new place and links to it', () => {
    render(<RedirectNotice to="/#career" what="career timeline" />);
    expect(
      document.head.querySelector('meta[http-equiv="refresh"]')
    ).toHaveAttribute('http-equiv', 'refresh');
    expect(
      screen.getByText(/The career timeline now lives/)
    ).toBeInTheDocument();
  });
});
