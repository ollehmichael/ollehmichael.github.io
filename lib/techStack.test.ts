import { describe, expect, it } from 'vitest';
import { DOMAINS, TECHNOLOGIES, type Technology } from './constants';
import { Projects, type Project } from './projects';
import { techStack } from './techStack';

const byId = (id: string): Project => {
  const project = Projects.find((p) => p.id === id);
  if (!project) throw new Error(`No project ${id}`);
  return project;
};

const withTechnologies = (technologies: Technology[]): Project => ({
  ...Projects[0],
  technologies,
});

const names = (project: Project) =>
  techStack(project).map((group) => [
    group.label,
    group.techs.map((tech) => tech.name),
  ]);

describe('techStack', () => {
  it("groups a project's technologies by area, in the map's area order", () => {
    expect(names(byId('renewable-energy-trading'))).toEqual([
      ['Web', ['React.js', 'TypeScript', 'Material UI', 'Jest']],
      ['Mobile', ['SWR', 'Taro']],
      ['Backend', ['TypeScript', 'Node.js']],
      ['Data', ['Strapi', 'PostgreSQL']],
      [
        'Cloud',
        [
          'GitHub Actions',
          'Azure Cloud',
          'Azure DevOps',
          'Google Analytics',
          'Google Tag Manager',
          'Docker',
        ],
      ],
      [
        'Delivery',
        [
          'Cursor',
          'GitHub Copilot',
          'Gen-e2',
          'Weixin Devtools',
          'Weixin Portal',
        ],
      ],
    ]);
  });

  it('gives each technology its key, shown name and logo', () => {
    const [web] = techStack(withTechnologies([TECHNOLOGIES.REACT_JS]));
    expect(web.area).toBe(DOMAINS.WEB);
    expect(web.techs).toEqual([
      {
        key: 'REACT_JS',
        name: 'React.js',
        image: expect.objectContaining({ src: '/techstack/reactjs.png' }),
      },
    ]);
  });

  it('has no image for a technology without a logo', () => {
    const [group] = techStack(withTechnologies([TECHNOLOGIES.MCP]));
    expect(group.techs).toEqual([{ key: 'MCP', name: 'MCP', image: null }]);
  });

  it('shortens the long area names', () => {
    const labels = techStack(
      withTechnologies([
        TECHNOLOGIES.JIRA,
        TECHNOLOGIES.SOLIDITY,
        TECHNOLOGIES.DOCKER,
      ])
    ).map((group) => [group.area, group.label]);
    expect(labels).toEqual([
      [DOMAINS.BLOCKCHAIN, 'Web3'],
      [DOMAINS.CLOUD_INFRA, 'Cloud'],
      [DOMAINS.PROJECT_MANAGEMENT, 'Delivery'],
    ]);
  });

  it('puts a technology of no area last, under Other', () => {
    const groups = techStack(
      withTechnologies([TECHNOLOGIES.AI_ML, TECHNOLOGIES.PYTHON])
    );
    expect(groups.map((group) => group.label)).toEqual(['Backend', 'Other']);
    expect(groups[1]).toEqual({
      area: 'Other',
      label: 'Other',
      techs: [{ key: 'AI_ML', name: 'AI/ML', image: null }],
    });
  });

  it('shows a repeated name once per area', () => {
    const repeated = withTechnologies([
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
    ]);
    expect(names(repeated)).toEqual([['Web', ['React.js', 'TypeScript']]]);
  });

  it('is empty for a project with no technologies', () => {
    expect(techStack(withTechnologies([]))).toEqual([]);
  });
});
