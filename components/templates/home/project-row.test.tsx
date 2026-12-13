import ProjectRow from '@/components/templates/home/project-row';
import type { PortfolioRow } from '@/lib/portfolio';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const row: PortfolioRow = {
  id: 'demo',
  title: 'Demo project',
  line: 'A line about it.',
  keywords: ['AI', 'Web', 'React', 'Azure', 'Python'],
  tags: ['AI', 'Web', 'React', 'Azure'],
  org: 'PALO IT',
  year: '2025',
  kind: 'work',
  image: null,
  icon: 'anchor',
  caseStudy: false,
  liveProduct: false,
};

describe('ProjectRow', () => {
  it('is one link to the project page with its line, tags, org and year', () => {
    render(<ProjectRow row={row} />);

    const link = screen.getByRole('link', { name: /Demo project/ });
    expect(link).toHaveAttribute('href', '/projects/demo');
    for (const text of [row.line, ...row.tags, 'PALO IT', '2025']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.queryByText('Python')).not.toBeInTheDocument();
  });

  it('shows the icon and no badge without a screenshot or case study', () => {
    const { container } = render(<ProjectRow row={row} />);

    expect(container.querySelector('[data-icon="anchor"]')).not.toBeNull();
    expect(container.querySelector('img')).toBeNull();
    expect(screen.queryByText('Case study')).not.toBeInTheDocument();
  });

  it('shows the screenshot in place of the icon, and the case-study badge', () => {
    const { container } = render(
      <ProjectRow
        row={{
          ...row,
          image: { src: '/projects/demo.png', width: 64, height: 40 },
          caseStudy: true,
        }}
      />
    );

    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      '/projects/demo.png'
    );
    expect(container.querySelector('[data-icon]')).toBeNull();
    expect(screen.getByText('Case study')).toBeInTheDocument();
  });

  it('marks a live product', () => {
    render(<ProjectRow row={{ ...row, liveProduct: true }} />);
    expect(screen.getByText('Live product')).toBeInTheDocument();
    expect(screen.queryByText('Case study')).not.toBeInTheDocument();
  });

  it('leaves the year out when the project is undated', () => {
    render(<ProjectRow row={{ ...row, year: null }} />);

    const org = screen.getByText('PALO IT');
    expect(org.parentElement?.children).toHaveLength(1);
  });
});
