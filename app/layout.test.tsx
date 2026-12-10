import { describe, expect, it } from 'vitest';
import RootLayout, { metadata } from './layout';

describe('RootLayout', () => {
  it('renders Paper: English, the two font variables, no dark class', () => {
    const html = RootLayout({ children: 'x' });
    expect(html.props.lang).toBe('en');
    expect(html.props.className).toBe('font-geist-sans font-geist-mono');
    expect(html.props.className).not.toContain('dark');
  });

  it('titles every page "<page> · Michael Han", the home page "Michael Han"', () => {
    expect(metadata.title).toEqual({
      default: 'Michael Han',
      template: '%s · Michael Han',
    });
    expect(metadata).not.toHaveProperty('generator');
  });
});
