import { SITE } from '@/lib/site';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import About from './about';

describe('About', () => {
  it('renders the four bio paragraphs, the first one larger', () => {
    render(<About />);
    const [lead, ...rest] = SITE.bio.map((text) => screen.getByText(text));
    expect(rest).toHaveLength(3);
    expect(lead).toHaveClass('text-[19px]', 'text-ink');
    rest.forEach((paragraph) => {
      expect(paragraph).toHaveClass('text-[16.5px]');
      expect(paragraph).not.toHaveClass('text-[19px]');
    });
  });
});
