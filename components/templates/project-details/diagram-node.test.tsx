import { caseStudy } from '@/lib/caseStudies';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DiagramNode from './diagram-node';

const logo = (name: string) => ({ src: `/${name}.png`, width: 64, height: 64 });

describe('DiagramNode', () => {
  it('shows its icon, label and sub', () => {
    const { container } = render(
      <DiagramNode
        node={{ label: 'Context pipeline', sub: 'LLM-powered', icon: 'spark' }}
      />
    );
    expect(screen.getByText('Context pipeline')).toBeInTheDocument();
    expect(screen.getByText('LLM-powered')).toBeInTheDocument();
    expect(container.querySelector('[data-icon="spark"]')).toBeInTheDocument();
    expect(container.firstChild).not.toHaveAttribute('data-highlight');
  });

  it('shows one logo at 18px instead of an icon', () => {
    const { container } = render(
      <DiagramNode
        node={{ label: 'CMS', icon: 'db', logos: [logo('strapi')] }}
      />
    );
    expect(container.querySelector('img')).toHaveAttribute('width', '18');
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('shows two logos side by side at 16px', () => {
    const study = caseStudy('supply-chain-management')!;
    const first = study.diagram.lanes[0].items[0];
    if (first.kind !== 'node') throw new Error('expected a node');
    const { container } = render(<DiagramNode node={first.node} />);
    const images = container.querySelectorAll('img');
    expect(images).toHaveLength(2);
    images.forEach((image) => expect(image).toHaveAttribute('width', '16'));
  });

  it('marks what Michael built', () => {
    const { container } = render(
      <DiagramNode node={{ label: 'Pipeline', highlight: true, logos: [] }} />
    );
    expect(container.firstChild).toHaveAttribute('data-highlight', 'true');
    expect(container.firstChild).toHaveClass('border-accent');
    expect(container.querySelector('img, svg')).not.toBeInTheDocument();
  });
});
