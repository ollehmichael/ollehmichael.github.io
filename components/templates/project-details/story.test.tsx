import type { Diagram as DiagramSpec } from '@/lib/caseStudies';
import { caseStudy } from '@/lib/caseStudies';
import { storyBlocks } from '@/lib/markup';
import { getProject } from '@/lib/portfolio';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Story from './story';

vi.mock('@/components/templates/project-details/diagram', () => ({
  default: ({ diagram }: { diagram: DiagramSpec }) => (
    <figure aria-label={diagram.title} />
  ),
}));

describe('Story', () => {
  it("renders a project's paragraphs and list", () => {
    const blocks = storyBlocks(
      getProject('cyclops-dashboard')!.fullDescription
    );
    const { container } = render(<Story blocks={blocks} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(1);
    expect(container.querySelectorAll('p')).toHaveLength(2);
    expect(screen.queryByRole('figure')).not.toBeInTheDocument();
  });

  // No shipped write-up has a heading line yet, so the markup is exercised directly.
  it('renders a heading line as a heading', () => {
    render(<Story blocks={storyBlocks(['# The brief', 'Words.'])} />);
    expect(
      screen.getByRole('heading', { level: 4, name: 'The brief' })
    ).toBeInTheDocument();
  });

  it('puts the diagram it is given after the text', () => {
    const { diagram } = caseStudy('digital-signage')!;
    render(<Story blocks={storyBlocks(['Words.'])} diagram={diagram} />);
    expect(
      screen.getByRole('figure', { name: diagram.title })
    ).toBeInTheDocument();
  });
});
