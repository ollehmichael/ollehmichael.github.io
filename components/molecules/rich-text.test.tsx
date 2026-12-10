import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RichText from './rich-text';

describe('RichText', () => {
  it('renders text, strong, and external and internal links', () => {
    render(
      <p>
        <RichText
          content={[
            { kind: 'text', text: 'Built ' },
            { kind: 'strong', text: '30+ agents' },
            {
              kind: 'link',
              text: 'Gen-e2',
              href: 'https://palo-it.com',
              external: true,
            },
            {
              kind: 'link',
              text: 'MILO',
              href: '/projects/milo-v2',
              external: false,
            },
          ]}
        />
      </p>
    );
    expect(screen.getByText('30+ agents').tagName).toBe('STRONG');
    const external = screen.getByRole('link', { name: 'Gen-e2' });
    expect(external).toHaveAttribute('target', '_blank');
    expect(external).toHaveAttribute('rel', 'noopener noreferrer');
    const internal = screen.getByRole('link', { name: 'MILO' });
    expect(internal).toHaveAttribute('href', '/projects/milo-v2');
    expect(internal).not.toHaveAttribute('target');
    expect(screen.getByText('Built')).toBeInTheDocument();
  });
});
