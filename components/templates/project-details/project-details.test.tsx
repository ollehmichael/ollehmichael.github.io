import { caseStudy, type Diagram as DiagramSpec } from '@/lib/caseStudies';
import { getProject } from '@/lib/portfolio';
import type { Project } from '@/lib/projects';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ProjectDetailsView from './project-details';

vi.mock('@/components/templates/project-details/facts-column', () => ({
  default: ({ project }: { project: Project }) => (
    <div data-testid="facts">{project.id}</div>
  ),
}));
vi.mock('@/components/templates/project-details/diagram', () => ({
  default: ({ diagram }: { diagram: DiagramSpec }) => (
    <figure aria-label={diagram.title} />
  ),
}));

function show(id: string) {
  const project = getProject(id)!;
  render(<ProjectDetailsView project={project} />);
  return project;
}

const section = (name: string) =>
  screen.queryByRole('heading', { level: 2, name });

describe('ProjectDetailsView', () => {
  it('puts the facts beside the story, the takeaways and the pager', () => {
    show('ai-presales-pipeline');
    expect(
      within(screen.getByRole('complementary')).getByTestId('facts')
    ).toHaveTextContent('ai-presales-pipeline');
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('navigation')).toBeInTheDocument();
    expect(section('The story')).toBeInTheDocument();
    expect(section('What I took away')).toBeInTheDocument();
    expect(screen.queryByRole('figure')).not.toBeInTheDocument();
  });

  it("shows a case study's diagram after the story", () => {
    show('oocl-gen-e2-enablement');
    const figure = screen.getByRole('figure');
    expect(figure).toHaveAccessibleName(
      caseStudy('oocl-gen-e2-enablement')!.diagram.title
    );
    expect(figure.closest('section')).toContainElement(section('The story'));
    expect(figure.previousElementSibling?.tagName).toBe('P');
  });

  it('shows a screenshot without thumbnails when there is one', () => {
    show('cyclops-dashboard');
    expect(screen.getByRole('img')).toHaveAccessibleName(/screenshot$/);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows no gallery when a project has no screenshots to show', () => {
    const project = show('digital-signage');
    expect(project.images).toEqual([]);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('leaves out the takeaways when there are none', () => {
    show('renewable-energy-trading');
    expect(section('The story')).toBeInTheDocument();
    expect(section('What I took away')).not.toBeInTheDocument();
  });

  it('leaves out the story when there is none', () => {
    const project = getProject('ai-presales-pipeline')!;
    render(
      <ProjectDetailsView project={{ ...project, fullDescription: [] }} />
    );
    expect(section('The story')).not.toBeInTheDocument();
    expect(section('What I took away')).toBeInTheDocument();
  });
});
