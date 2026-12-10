import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TechLogo from './tech-logo';

describe('TechLogo', () => {
  it('shows the logo through next/image', () => {
    const { container } = render(
      <TechLogo
        name="React.js"
        image={{ src: '/techstack/reactjs.png', width: 64, height: 64 }}
      />
    );
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      '/techstack/reactjs.png'
    );
  });

  it('falls back to a two-letter tile at the given size', () => {
    const { container } = render(
      <TechLogo name="MCP" image={null} size={28} className="x" />
    );
    const tile = container.querySelector('[data-initials]');
    expect(tile).toHaveTextContent('MC');
    expect(tile).toHaveStyle({ width: '28px' });
  });
});
