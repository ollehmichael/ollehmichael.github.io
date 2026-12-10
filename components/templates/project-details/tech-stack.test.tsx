import { getProject } from '@/lib/portfolio';
import type { Project } from '@/lib/projects';
import { techStack } from '@/lib/techStack';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TechStack from './tech-stack';

const fixture = (id: string) => getProject(id) as Project;

describe('TechStack', () => {
  it('shows one labelled row of chips per area', () => {
    const project = fixture('ai-presales-pipeline');
    render(<TechStack project={project} />);
    for (const group of techStack(project)) {
      const chips = within(
        screen.getByRole('list', { name: group.label })
      ).getAllByRole('listitem');
      expect(chips).toHaveLength(group.techs.length);
    }
  });

  it('gives a technology without a logo a two-letter tile', () => {
    render(<TechStack project={fixture('milo-v2')} />);
    const chip = screen
      .getAllByRole('listitem')
      .find((item) => item.textContent?.endsWith('MCP'));
    expect(chip?.querySelector('[data-initials="MC"]')).toBeInTheDocument();
  });

  it('renders nothing when the project lists no technologies', () => {
    const { container } = render(
      <TechStack project={fixture('bcorp-certification')} />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
