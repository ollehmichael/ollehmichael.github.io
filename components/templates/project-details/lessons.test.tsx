import { lessonItems } from '@/lib/markup';
import { getProject } from '@/lib/portfolio';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Lessons from './lessons';

function show(id: string) {
  const lessons = lessonItems(getProject(id)!.lessons);
  const { container } = render(<Lessons lessons={lessons} />);
  return { lessons, root: container.firstElementChild! };
}

describe('Lessons', () => {
  it('opens each takeaway with its lead in bold, two columns wide', () => {
    const { lessons, root } = show('ai-presales-pipeline');
    expect(lessons).toHaveLength(2);
    for (const lesson of lessons) {
      const lead = screen.getByText(lesson.lead!);
      expect(lead.tagName).toBe('STRONG');
      expect(lead.parentElement!.textContent).toMatch(
        new RegExp(`^.{${lesson.lead!.length}} \\S`)
      );
    }
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(root).toHaveClass('grid-cols-2');
  });

  it('keeps a single headed takeaway in one column', () => {
    const { lessons, root } = show('cyclops-dashboard');
    expect(lessons).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 4 })).toBeInTheDocument();
    expect(root).toHaveClass('grid-cols-1');
    expect(root.querySelectorAll('p')).toHaveLength(3);
    expect(root.querySelector('p > strong:first-child')).toBeNull();
  });

  it('reads a single takeaway without a heading as prose', () => {
    const { lessons, root } = show('cover-finance');
    expect(lessons).toHaveLength(1);
    expect(root).not.toHaveClass('grid');
    expect(root.querySelectorAll('p')).toHaveLength(2);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });
});
