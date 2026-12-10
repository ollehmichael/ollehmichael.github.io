import { ICON_NAMES } from '@/lib/icons';
import { describe, expect, it } from 'vitest';
import {
  CASE_STUDIES,
  PINNED,
  caseStudy,
  partOfCaseStudy,
  type DiagramItem,
  type DiagramNode,
} from './caseStudies';

function nodes(items: DiagramItem[]): DiagramNode[] {
  return items.flatMap((item) => {
    if (item.kind === 'node') return [item.node];
    if (item.kind === 'fan' || item.kind === 'join') return item.nodes;
    return item.kind === 'group' ? nodes(item.items) : [];
  });
}

const allNodes = CASE_STUDIES.flatMap((study) =>
  study.diagram.lanes.flatMap((lane) => nodes(lane.items))
);

describe('CASE_STUDIES', () => {
  it('holds the pinned case studies in order', () => {
    expect(CASE_STUDIES.map((study) => study.id)).toEqual(PINNED);
  });

  it('has 4, 4 and 3 figures', () => {
    expect(CASE_STUDIES.map((study) => study.figures.length)).toEqual([
      4, 4, 3,
    ]);
  });

  it('splits each figure into its number and the word beside it', () => {
    expect(
      CASE_STUDIES.flatMap((study) =>
        study.figures.map(({ value, word }) => [value, word])
      )
    ).toEqual([
      ['250%', 'more scope'],
      ['HKD 7,000+', 'saved'],
      ['90%', 'fewer inconsistencies'],
      ['5', 'services, one engineer'],
      ['5+', 'disciplines'],
      ['100%', 'test coverage'],
      ['2', 'workshop modules'],
      ['9.31/10', 'rating'],
      ['2', 'weeks left'],
      ['2×', 'velocity'],
      ['50%', 'reduction'],
    ]);
  });

  it('gives every node a logo or a known icon', () => {
    for (const node of allNodes) {
      expect(
        Boolean(node.logos?.length) || ICON_NAMES.includes(node.icon!)
      ).toBe(true);
    }
  });

  it('draws the workshop modules with the workshop icon', () => {
    const modules = allNodes.filter((node) => node.label.endsWith('module'));
    expect(modules.map((node) => node.icon)).toEqual(['workshop', 'workshop']);
  });

  it('groups the services of the signage system with their logos', () => {
    const [lane] = CASE_STUDIES[0].diagram.lanes;
    const group = lane.items.find((item) => item.kind === 'group');
    expect(group).toMatchObject({
      label: '5 services I built and run',
      highlight: true,
      logos: [
        { src: '/techstack/azure_cloud.png' },
        { src: '/techstack/docker.png' },
      ],
    });
    expect(lane.items.at(-2)).toEqual({ kind: 'arrow' });
  });

  it('labels the lanes and puts a band under the supply chain steps', () => {
    expect(CASE_STUDIES[1].diagram.lanes.map((lane) => lane.label)).toEqual([
      'Build',
      'Teach',
    ]);
    expect(CASE_STUDIES[2].diagram.band).toMatchObject({
      label: 'GitHub Copilot at every step',
      logo: { src: '/techstack/github_copilot.png' },
    });
  });
});

describe('caseStudy', () => {
  it('finds a case study by id', () => {
    expect(caseStudy('digital-signage')?.short).toBe(
      'Travel information signage'
    );
  });

  it('is undefined for any other project', () => {
    expect(caseStudy('ai-presales-pipeline')).toBeUndefined();
  });
});

describe('partOfCaseStudy', () => {
  it('finds the case study that links to a project', () => {
    expect(partOfCaseStudy('oocl-gen-e2-scaling')?.id).toBe(
      'oocl-gen-e2-enablement'
    );
  });

  it('is undefined when no case study links to it', () => {
    expect(partOfCaseStudy('digital-signage')).toBeUndefined();
  });
});
