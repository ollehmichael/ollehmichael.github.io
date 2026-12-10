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
});
