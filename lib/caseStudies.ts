import type { IconName } from '@/lib/icons';
import azureCloud from '@/public/techstack/azure_cloud.png';
import docker from '@/public/techstack/docker.png';
import expressjs from '@/public/techstack/expressjs.png';
import githubCopilot from '@/public/techstack/github_copilot.png';
import jest from '@/public/techstack/jest.png';
import nestjs from '@/public/techstack/nestjs.png';
import reactjs from '@/public/techstack/reactjs.png';
import strapi from '@/public/techstack/strapi.png';
import type { StaticImageData } from 'next/image';

/*
 * The three featured case studies: their figures and their diagrams, as approved in the prototype
 * (the approved v3 prototype).
 */

/** The case studies, in the order they lead the portfolio. */
export const PINNED = [
  'digital-signage',
  'oocl-gen-e2-enablement',
  'supply-chain-management',
];

/** One headline figure: the number (accent), the word beside it, the line under it. */
export interface Figure {
  value: string;
  word: string;
  line: string;
}

export interface DiagramNode {
  label: string;
  sub?: string;
  /** Tech logos shown on the node; when absent, `icon` is drawn instead. */
  logos?: StaticImageData[];
  icon?: IconName;
  /** What Michael built or added: outlined in the accent colour. */
  highlight?: boolean;
}

export type DiagramItem =
  | { kind: 'node'; node: DiagramNode }
  /** An arrow; its label says what passes along it. */
  | { kind: 'arrow'; label?: string }
  /** A column of nodes the previous arrow splits into. */
  | { kind: 'fan'; nodes: DiagramNode[] }
  /** A column of nodes that merge into the next arrow. */
  | { kind: 'join'; nodes: DiagramNode[] }
  /** A boundary around items, labelled, with logos. */
  | {
      kind: 'group';
      label: string;
      logos: StaticImageData[];
      highlight?: boolean;
      items: DiagramItem[];
    };

export interface DiagramLane {
  label?: string;
  items: DiagramItem[];
}

export interface Diagram {
  title: string;
  /** The whole picture in one sentence, for screen readers. */
  ariaLabel: string;
  lanes: DiagramLane[];
  /** A bar under every step, e.g. a tool used throughout. */
  band?: { label: string; logo: StaticImageData };
}

export interface CaseStudy {
  id: string;
  /** Short name used in "Part of the case study: …". */
  short: string;
  /** One-line claim, used as the portfolio row line. */
  claim: string;
  figures: Figure[];
  /** Id of a related project page, linked from this one. */
  related?: string;
  diagram: Diagram;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'digital-signage',
    short: 'Travel information signage',
    claim:
      "Built the travel information system for one of Hong Kong's busiest stations, alone and end to end.",
    figures: [
      {
        value: '250%',
        word: 'more scope',
        line: 'than originally planned, in the same timeline',
      },
      {
        value: 'HKD 7,000+',
        word: 'saved',
        line: 'every month in running costs',
      },
      {
        value: '90%',
        word: 'fewer inconsistencies',
        line: 'in data across multiple services',
      },
      {
        value: '5',
        word: 'services, one engineer',
        line: '3 frontends, a backend and a CMS, built, deployed and maintained alone',
      },
    ],
    diagram: {
      title: 'What I built',
      ariaLabel:
        'Internal staff publish content in a Strapi CMS. It feeds a Nest.js backend, which serves wayfinding maps, ' +
        'station exit boards and a points-of-interest search app to travellers. All five services run in containers on Azure.',
      lanes: [
        {
          items: [
            { kind: 'node', node: { label: 'Internal staff', icon: 'people' } },
            { kind: 'arrow', label: 'publish' },
            {
              kind: 'group',
              label: '5 services I built and run',
              logos: [azureCloud, docker],
              highlight: true,
              items: [
                {
                  kind: 'node',
                  node: { label: 'CMS', sub: 'Strapi', logos: [strapi] },
                },
                { kind: 'arrow', label: 'feeds' },
                {
                  kind: 'node',
                  node: { label: 'Backend', sub: 'Nest.js', logos: [nestjs] },
                },
                { kind: 'arrow', label: 'serves' },
                {
                  kind: 'fan',
                  nodes: [
                    { label: 'Wayfinding maps', icon: 'map' },
                    { label: 'Station exit boards', icon: 'board' },
                    { label: 'POI search app', icon: 'search' },
                  ],
                },
              ],
            },
            { kind: 'arrow' },
            { kind: 'node', node: { label: 'Travellers', icon: 'people' } },
          ],
        },
      ],
    },
  },
  {
    id: 'oocl-gen-e2-enablement',
    short: 'AI-first delivery at OOCL',
    claim:
      'Brought AI-first delivery to a global container shipping line, then taught it company-wide.',
    figures: [
      {
        value: '5+',
        word: 'disciplines',
        line: 'of enterprise guidelines turned into AI-ready knowledge',
      },
      {
        value: '100%',
        word: 'test coverage',
        line: 'under enterprise security and compliance gates',
      },
      {
        value: '2',
        word: 'workshop modules',
        line: 'for technical and non-technical teams',
      },
      {
        value: '9.5/10',
        word: 'rating',
        line: 'across the scaling workshops',
      },
    ],
    related: 'oocl-gen-e2-scaling',
    diagram: {
      title: 'How it fits together',
      ariaLabel:
        "An LLM-powered pipeline turns the client's guidelines across five disciplines into AI-ready knowledge, which grounds " +
        'a multi-agent workflow with a custom MCP server that engineering teams use with GitHub Copilot. Two workshop ' +
        'modules then taught the method to technical and non-technical teams across the firm.',
      lanes: [
        {
          label: 'Build',
          items: [
            {
              kind: 'node',
              node: {
                label: 'Enterprise guidelines',
                sub: 'architecture · security · QA · delivery',
                icon: 'docs',
              },
            },
            { kind: 'arrow', label: 'ingests' },
            {
              kind: 'node',
              node: {
                label: 'Context pipeline',
                sub: 'LLM-powered',
                icon: 'spark',
                highlight: true,
              },
            },
            { kind: 'arrow', label: 'produces' },
            {
              kind: 'node',
              node: { label: 'AI-ready knowledge', icon: 'db' },
            },
            { kind: 'arrow', label: 'grounds' },
            {
              kind: 'node',
              node: {
                label: 'Multi-agent workflow',
                sub: 'custom MCP server',
                icon: 'agents',
                highlight: true,
              },
            },
            { kind: 'arrow', label: 'serves' },
            {
              kind: 'node',
              node: {
                label: 'Engineering teams',
                sub: 'GitHub Copilot',
                logos: [githubCopilot],
              },
            },
          ],
        },
        {
          label: 'Teach',
          items: [
            {
              kind: 'join',
              nodes: [
                {
                  label: 'Entry-level module',
                  icon: 'workshop',
                  highlight: true,
                },
                {
                  label: 'Advanced module',
                  icon: 'workshop',
                  highlight: true,
                },
              ],
            },
            { kind: 'arrow', label: 'taught to' },
            {
              kind: 'node',
              node: {
                label: 'Technical and non-technical teams',
                sub: 'across the firm',
                icon: 'people',
              },
            },
          ],
        },
      ],
    },
  },
  {
    id: 'supply-chain-management',
    short: 'Supply chain app, deadline rescue',
    claim:
      "Doubled a team's delivery speed, two weeks before a deadline it was behind on.",
    figures: [
      {
        value: '2',
        word: 'weeks left',
        line: 'before the deadline when I joined a team behind schedule',
      },
      {
        value: '2×',
        word: 'velocity',
        line: 'in delivery, while refactoring with best practices',
      },
      {
        value: '50%',
        word: 'reduction',
        line: 'in pull-request turnaround',
      },
    ],
    diagram: {
      title: 'Where AI went into the work',
      ariaLabel:
        'GitHub Copilot assisted every step of the work: feature work, testing, shared review prompts run before each ' +
        'pull request, pull-request review and documentation.',
      lanes: [
        {
          items: [
            {
              kind: 'node',
              node: {
                label: 'Feature work',
                sub: 'React Native · Express',
                logos: [reactjs, expressjs],
              },
            },
            { kind: 'arrow' },
            {
              kind: 'node',
              node: { label: 'Testing', sub: 'Jest', logos: [jest] },
            },
            { kind: 'arrow' },
            {
              kind: 'node',
              node: {
                label: 'Shared review prompts',
                sub: 'before each pull request',
                icon: 'prompt',
                highlight: true,
              },
            },
            { kind: 'arrow' },
            {
              kind: 'node',
              node: { label: 'Pull-request review', icon: 'pr' },
            },
            { kind: 'arrow' },
            { kind: 'node', node: { label: 'Documentation', icon: 'doc' } },
          ],
        },
      ],
      band: { label: 'GitHub Copilot at every step', logo: githubCopilot },
    },
  },
];

export function caseStudy(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.id === id);
}

/** The case study whose `related` points at this project, if any. */
export function partOfCaseStudy(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.related === id);
}
