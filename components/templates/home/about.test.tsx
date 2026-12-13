import { SITE } from '@/lib/site';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import About from './about';

describe('About', () => {
  it('renders the four bio paragraphs, the first one larger', () => {
    const { container } = render(<About />);
    const [lead, ...rest] = [...container.querySelectorAll('p')];
    expect(rest).toHaveLength(3);
    expect(rest.map((p) => p.textContent)).toEqual(SITE.bio.slice(1));
    expect(lead).toHaveClass('text-[19px]', 'text-ink');
    rest.forEach((paragraph) => {
      expect(paragraph).toHaveClass('text-[16.5px]');
      expect(paragraph).not.toHaveClass('text-[19px]');
    });
  });

  it('draws a flag for each place in the lead, hidden from screen readers', () => {
    const { container } = render(<About />);
    const lead = container.querySelector('p')!;
    const flags = [...lead.querySelectorAll('[data-flag]')];
    expect(flags.map((f) => f.getAttribute('data-flag'))).toEqual([
      'kr',
      'my',
      'hk',
    ]);
    flags.forEach((flag) => {
      expect(flag).toHaveAttribute('aria-hidden', 'true');
      expect(flag.querySelector('svg')).not.toBeNull();
    });
    expect(lead.textContent).toBe(SITE.bio[0].replace(/\{(kr|my|hk)\}/g, ''));
    expect(screen.queryByText(/\{kr\}/)).not.toBeInTheDocument();
  });
});
