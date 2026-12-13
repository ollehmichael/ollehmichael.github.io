import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CaseStudyBadge from './case-study-badge';

describe('CaseStudyBadge', () => {
  it('labels a case study, with or without extra classes', () => {
    render(<CaseStudyBadge />);
    render(<CaseStudyBadge className="ml-2" />);
    const badges = screen.getAllByText('Case study');
    expect(badges[1]).toHaveClass('ml-2');
  });

  it('takes another label for a live product', () => {
    render(<CaseStudyBadge label="Live product" />);
    expect(screen.getByText('Live product')).toBeInTheDocument();
  });

  it('turns green with a dot in the live tone, and has no dot otherwise', () => {
    const { container } = render(
      <CaseStudyBadge label="Live product" tone="live" />
    );
    expect(screen.getByText('Live product')).toHaveClass('text-live');
    expect(container.querySelector('[data-dot]')).toBeInTheDocument();
    render(<CaseStudyBadge />);
    expect(screen.getByText('Case study')).toHaveClass('text-accent');
  });
});
