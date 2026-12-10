import { SITE } from '@/lib/site';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IdentityColumn from './identity-column';

describe('IdentityColumn', () => {
  it('says who this is', () => {
    render(<IdentityColumn />);
    expect(
      screen.getByRole('heading', { level: 1, name: SITE.name })
    ).toBeInTheDocument();
    expect(screen.getByText(SITE.title)).toBeInTheDocument();
    expect(screen.getByText(SITE.line)).toBeInTheDocument();
    expect(screen.getByText(SITE.location)).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Sections' })
    ).toBeInTheDocument();
  });

  it('links the socials', () => {
    render(<IdentityColumn />);
    SITE.socials.forEach(({ label, href }) => {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href
      );
    });
  });
});
