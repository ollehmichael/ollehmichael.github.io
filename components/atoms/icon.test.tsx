import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ICON_NAMES } from '@/lib/icons';
import Icon from './icon';

describe('Icon', () => {
  it('draws every named icon as a decorative line icon', () => {
    for (const name of ICON_NAMES) {
      const { container } = render(<Icon name={name} className="h-4" />);
      const svg = container.querySelector(`svg[data-icon="${name}"]`);
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      expect(svg?.innerHTML).not.toBe('');
    }
  });
});
