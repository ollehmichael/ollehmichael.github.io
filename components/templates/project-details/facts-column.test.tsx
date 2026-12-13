import { getProject } from '@/lib/portfolio';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FactsColumn from './facts-column';

function renderColumn(id: string) {
  const project = getProject(id);
  if (!project) throw new Error(`No project ${id}`);
  render(<FactsColumn project={project} />);
  return project;
}

const rows = () =>
  within(screen.getByRole('list', { name: 'At a glance' })).getAllByRole(
    'listitem'
  );

describe('FactsColumn', () => {
  it('shows an ordinary project: title, facts, results and stack', () => {
    const project = renderColumn('ai-presales-pipeline');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      project.title
    );
    expect(
      screen.getByRole('link', { name: 'Michael Han · Portfolio' })
    ).toHaveAttribute('href', '/#portfolio');
    expect(rows()).toHaveLength(4);
    expect(
      within(screen.getByRole('list', { name: 'Results' })).getAllByRole(
        'listitem'
      )
    ).toHaveLength(project.achievements.length);
    expect(screen.getByText('pptxgenjs')).toBeInTheDocument();
    expect(screen.queryByText('Case study')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /→/ })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Live site' })
    ).not.toBeInTheDocument();
  });

  it('marks a live product, and no case-study badge', () => {
    renderColumn('pocket-chiro');
    expect(screen.getByText('Live product')).toBeInTheDocument();
    expect(screen.queryByText('Case study')).not.toBeInTheDocument();
  });

  it('shows a case study with its badge and figures instead of results', () => {
    renderColumn('supply-chain-management');
    expect(screen.getByText('Case study')).toBeInTheDocument();
    expect(
      screen.getByText('weeks left', { exact: false })
    ).toBeInTheDocument();
    expect(screen.getByText('velocity', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('reduction', { exact: false })).toBeInTheDocument();
    expect(
      screen.queryByRole('list', { name: 'Results' })
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /→/ })).not.toBeInTheDocument();
  });

  it('links a project to the case study it is part of', () => {
    renderColumn('oocl-gen-e2-scaling');
    expect(
      screen.getByRole('link', { name: /^Part of the case study: .+ →$/ })
    ).toHaveAttribute('href', '/projects/oocl-gen-e2-enablement');
  });

  it('links a case study to its related project by short title', () => {
    renderColumn('oocl-gen-e2-enablement');
    expect(
      screen.getByRole('link', {
        name: 'Related: Firm-wide Gen-e2 scaling at OOCL →',
      })
    ).toHaveAttribute('href', '/projects/oocl-gen-e2-scaling');
  });

  it('omits the date row when the project has no date', () => {
    const project = renderColumn('impact-tracker');
    expect(project.date).toBe('');
    expect(rows()).toHaveLength(3);
  });

  it('omits the role row, and the results list, when there are none', () => {
    renderColumn('portfolio-website-v1');
    expect(rows()[0]).toHaveTextContent('Own project');
    expect(rows()).toHaveLength(3);
    expect(
      screen.queryByRole('list', { name: 'Results' })
    ).not.toBeInTheDocument();
  });

  it('offers the live site and the source when the project has them', () => {
    const project = renderColumn('portfolio-website-v2');
    expect(screen.getByRole('link', { name: 'Live site' })).toHaveAttribute(
      'href',
      project.liveUrl
    );
    expect(screen.getByRole('link', { name: 'Source' })).toHaveAttribute(
      'href',
      project.githubUrl
    );
  });
});
