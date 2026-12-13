import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProjectPage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from './page';

const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe('project route', () => {
  it('builds one page per shown project, 31, and none for the empty or hidden ones', () => {
    const ids = generateStaticParams().map((p) => p.id);
    expect(ids).toHaveLength(31);
    expect(ids).not.toContain('lnl-ai-powered-delivery');
    expect(ids).not.toContain('nomsnacks');
    expect(ids).not.toContain('sketch-basketball-website');
    expect(ids).not.toContain('cover-finance');
    expect(dynamicParams).toBe(false);
  });

  it('titles the page with the short title', async () => {
    expect(await generateMetadata(params('digital-signage'))).toEqual({
      title: 'Travel information system',
      description:
        "Built the travel information system for one of Hong Kong's busiest stations, alone and end to end.",
    });
    expect(await generateMetadata(params('nope'))).toEqual({});
  });

  it('renders a shown project', async () => {
    render(await ProjectPage(params('cyclops-dashboard')));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Cyclops Dashboard'
    );
  });

  it('sends an unknown or hidden project to the 404', async () => {
    await expect(
      ProjectPage(params('lnl-ai-powered-delivery'))
    ).rejects.toThrow();
    await expect(ProjectPage(params('nope'))).rejects.toThrow();
  });
});
