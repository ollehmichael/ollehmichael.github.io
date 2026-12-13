import type { IconName } from '@/lib/icons';
import { DOMAINS, TECHNOLOGIES } from '@/lib/constants';
import {
  galleryImages,
  getProject,
  hasWriteUp,
  kindCounts,
  pager,
  portfolioRows,
  projectFacts,
  shortTitle,
  usedKeywords,
  visibleProjects,
  type PortfolioRow,
} from '@/lib/portfolio';
import { Projects, type Project } from '@/lib/projects';
import { WorkProjects } from '@/lib/projects/work';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/caseStudies', () => {
  const claims: Record<string, string> = {
    'digital-signage': 'Signage claim',
    'oocl-gen-e2-enablement': 'Enablement claim',
    'supply-chain-management': 'Supply claim',
    'vip-loyalty': 'A claim the archive summary outranks',
    'claimed-fixture': 'Fixture claim',
  };
  return {
    PINNED: [
      'digital-signage',
      'oocl-gen-e2-enablement',
      'supply-chain-management',
    ],
    caseStudy: (id: string) =>
      id in claims ? { id, claim: claims[id] } : undefined,
  };
});

vi.mock('@/lib/markup', () => ({
  plainText: (text: string) =>
    text
      .replace(/\{([^{}|]*)\|[^{}]*\}/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .trim(),
}));

const image = { src: '/shot.png', width: 1, height: 1 };

function fixture(overrides: Partial<Project> = {}): Project {
  return {
    id: 'fixture',
    title: 'Fixture — long title',
    description: '',
    fullDescription: ['A story.'],
    date: '',
    images: [],
    domains: [],
    technologies: [],
    githubUrl: '',
    liveUrl: '',
    lessons: [],
    achievements: [],
    ...overrides,
  };
}

const added: Project[] = [];

/** Put a made-up project into the data for one test, as work or as a personal one. */
function add(
  overrides: Partial<Project>,
  kind: 'work' | 'personal' = 'personal'
): Project {
  const project = fixture(overrides);
  added.push(project);
  Projects.push(project);
  if (kind === 'work') WorkProjects.push(project);
  return project;
}

afterEach(() => {
  for (const project of added.splice(0)) {
    for (const list of [Projects, WorkProjects]) {
      const index = list.indexOf(project);
      if (index !== -1) list.splice(index, 1);
    }
  }
});

function row(id: string): PortfolioRow {
  const found = portfolioRows().find((candidate) => candidate.id === id);
  if (!found) throw new Error(`no row ${id}`);
  return found;
}

describe('visible projects', () => {
  it('shows only projects with a story, lessons or results', () => {
    expect(hasWriteUp(fixture({ fullDescription: [] }))).toBe(false);
    expect(hasWriteUp(fixture({ fullDescription: [], lessons: ['x'] }))).toBe(
      true
    );
    expect(
      hasWriteUp(fixture({ fullDescription: [], achievements: ['x'] }))
    ).toBe(true);
    expect(visibleProjects().every(hasWriteUp)).toBe(true);
  });

  it('finds a shown project by id and never a hidden one', () => {
    expect(getProject('cyclops-dashboard')?.id).toBe('cyclops-dashboard');
    expect(getProject('lnl-ai-powered-delivery')).toBeUndefined();
    expect(getProject('nomsnacks')).toBeUndefined();
  });

  it('shortens titles by override, else at the dash', () => {
    expect(shortTitle(fixture({ id: 'digital-signage' }))).toBe(
      'Travel information system'
    );
    expect(shortTitle(fixture())).toBe('Fixture');
  });
});

describe('portfolioRows', () => {
  it('leads with the live products, then the case studies in pinned order', () => {
    const rows = portfolioRows();
    expect(rows.slice(0, 4).map((r) => r.id)).toEqual([
      'pocket-chiro',
      'digital-signage',
      'oocl-gen-e2-enablement',
      'supply-chain-management',
    ]);
    expect(rows.map((r) => r.liveProduct)).toEqual(rows.map((_, i) => i < 1));
    expect(rows.map((r) => r.caseStudy)).toEqual(
      rows.map((_, i) => i >= 1 && i < 4)
    );
    expect(rows).toHaveLength(32);
    expect(rows.map((r) => r.id)).not.toContain('lnl-ai-powered-delivery');
    expect(rows.map((r) => r.id)).not.toContain('influencer-marketplace');
  });

  it('orders the rest newest first, undated last, ties in data order', () => {
    add({ id: 'undated' });
    add({ id: 'newest', date: 'Dec 2099' });
    add({ id: 'odd-month', date: 'Foo 2099' });
    add({ id: 'january', date: 'Jan 2099' });
    add({ id: 'year-only', date: '2099' });
    const ids = portfolioRows().map((r) => r.id);
    expect(ids.slice(4, 8)).toEqual([
      'newest',
      'odd-month',
      'january',
      'year-only',
    ]);
    expect(ids.at(-1)).toBe('undated');
    const rest = portfolioRows().slice(4);
    const years = rest.map((r) => Number(r.year ?? 0));
    expect(years).toEqual([...years].sort((a, b) => b - a));
  });

  it('keeps the icon on rows whose images are diagrams', () => {
    expect(row('oocl-duo-harness').image).toBeNull();
    expect(
      galleryImages(getProject('oocl-duo-harness') as Project)
    ).toHaveLength(1);
  });

  it('fills a row from the data', () => {
    expect(row('digital-signage')).toMatchObject({
      title: 'Travel information system',
      line: 'Signage claim',
      org: 'PALO IT',
      year: '2025',
      kind: 'work',
      image: null,
      icon: 'map',
      caseStudy: true,
      liveProduct: false,
    });
    expect(row('comic-books')).toMatchObject({
      org: 'Own project',
      kind: 'personal',
      year: null,
      icon: 'book',
    });
  });

  it('prefers the archive summary, then the claim, the description and the story', () => {
    add({ id: 'claimed-fixture', description: 'A description.' });
    add({ id: 'described', description: 'Plain {words|bold}.' });
    add({ id: 'storied', fullDescription: ['First [link](/x) here! Second.'] });
    add({ id: 'unpunctuated', fullDescription: ['No full stop'] });
    add({ id: 'retired', fullDescription: ['As the Champion, I led.'] });
    add({ id: 'storyless', fullDescription: [], lessons: ['x'] });
    expect(row('vip-loyalty').line).toBe(
      'Korea and Hong Kong, iOS and Android, 500 to 7,000+ monthly users.'
    );
    expect(row('claimed-fixture').line).toBe('Fixture claim');
    expect(row('described').line).toBe('Plain words.');
    expect(row('storied').line).toBe('First link here!');
    expect(row('unpunctuated').line).toBe('No full stop');
    expect(row('retired').line).toBe('');
    expect(row('storyless').line).toBe('');
  });

  it('cuts a long first sentence at a word boundary', () => {
    add({
      id: 'wordy',
      fullDescription: [`${'a'.repeat(190)}, ${'b'.repeat(30)}.`],
    });
    add({ id: 'solid', fullDescription: ['c'.repeat(250)] });
    add({ id: 'exact', fullDescription: ['d'.repeat(200)] });
    expect(row('wordy').line).toBe(`${'a'.repeat(190)}…`);
    expect(row('solid').line).toBe(`${'c'.repeat(200)}…`);
    expect(row('exact').line).toBe('d'.repeat(200));
  });

  it('sorts keywords, drops technology suffixes and tags the first four', () => {
    add({
      id: 'tagged',
      domains: [
        DOMAINS.WECHAT,
        DOMAINS.WEB,
        DOMAINS.AI_ML,
        DOMAINS.AI_POWERED,
        DOMAINS.OTHERS,
      ],
      technologies: [
        TECHNOLOGIES.TYPESCRIPT_WEB,
        TECHNOLOGIES.TYPESCRIPT_BACKEND,
        TECHNOLOGIES.REACT_JS,
        TECHNOLOGIES.DOCKER,
      ],
    });
    expect(row('tagged').keywords).toEqual([
      'AI',
      'React',
      'TypeScript',
      'WeChat',
      'Web',
    ]);
    expect(row('tagged').tags).toEqual(['AI', 'React', 'TypeScript', 'WeChat']);
  });

  it.each([
    ['Engineer @PALO IT Hong Kong Limited', 'PALO IT'],
    ['Developer @Dayta AI Limited', 'Dayta AI'],
    ['Developer @Dayta Ltd', 'Dayta AI'],
    ['Lead @Sketch Basketball Limited', 'Sketch Basketball'],
    ['Developer @Someone (Self-Employed)', 'Freelance'],
    ['Volunteer', 'Volunteer'],
    [undefined, ''],
  ])('names the org for work with role %s', (careerExperience, org) => {
    add({ id: 'employed', careerExperience }, 'work');
    expect(row('employed').org).toBe(org);
  });

  it.each<[IconName, Project['domains']]>([
    ['ai', [DOMAINS.WEB, DOMAINS.AI_ML]],
    ['mobile', [DOMAINS.WEB, DOMAINS.MOBILE]],
    ['chain', [DOMAINS.BLOCKCHAIN]],
    ['talk', [DOMAINS.TALKS_WORKSHOPS]],
    ['leaf', [DOMAINS.DATA, DOMAINS.SUSTAINABILITY]],
    ['data', [DOMAINS.WEB, DOMAINS.DATA]],
    ['web', [DOMAINS.WEB]],
    ['work', [DOMAINS.OTHERS]],
  ])('picks the %s icon from the domains', (icon, domains) => {
    add({ id: 'iconic', domains });
    expect(row('iconic').icon).toBe(icon);
  });

  it('shows the first screenshot unless there is none or it is held', () => {
    add({ id: 'pictured', images: [image] });
    add({ id: 'vip-loyalty-two', images: [image] });
    add({ id: 'bare' });
    expect(row('pictured').image).toBe(image);
    expect(row('vip-loyalty-two').image).toBeNull();
    expect(row('bare').image).toBeNull();
  });
});

describe('usedKeywords', () => {
  it('lists only carried keywords, in the fixed order', () => {
    const order = [
      'AI',
      'Web',
      'Mobile',
      'Backend',
      'Data',
      'Cloud',
      'Blockchain',
      'Workshops',
      'TypeScript',
      'React',
      'Next.js',
      'Flutter',
      'Python',
      'Azure',
      'GitHub Copilot',
    ];
    const carried = new Set(portfolioRows().flatMap((r) => r.keywords));
    expect(usedKeywords()).toEqual(
      order.filter((keyword) => carried.has(keyword))
    );
    expect(usedKeywords()[0]).toBe('AI');
  });

  it('drops a keyword no shown project carries, keeping the order', () => {
    const flutter = new Set(
      portfolioRows()
        .filter((r) => r.keywords.includes('Flutter'))
        .map((r) => r.id)
    );
    expect(flutter.size).toBeGreaterThan(0);
    const saved = [...Projects];
    Projects.splice(
      0,
      Projects.length,
      ...saved.filter((p) => !flutter.has(p.id))
    );
    try {
      const used = usedKeywords();
      expect(used).not.toContain('Flutter');
      expect(used.indexOf('React')).toBeLessThan(used.indexOf('Python'));
    } finally {
      Projects.splice(0, Projects.length, ...saved);
    }
  });
});

describe('kindCounts', () => {
  it('counts the shown projects per kind', () => {
    expect(kindCounts()).toEqual({ all: 32, work: 19, personal: 13 });
  });
});

describe('projectFacts', () => {
  it('reads a work project', () => {
    const project = getProject('digital-signage') as Project;
    expect(projectFacts(project)).toEqual({
      title: project.title,
      line: 'Signage claim',
      caseStudy: true,
      liveProduct: false,
      org: 'PALO IT Hong Kong Limited',
      role: 'Software Engineer',
      date: 'Oct 2025',
      areas: project.domains,
      live: project.liveUrl || null,
      source: project.githubUrl || null,
    });
  });

  it('puts the description ahead of the archive summary', () => {
    const project = getProject('vip-loyalty') as Project;
    expect(projectFacts(project).line).toBe(project.description);
  });

  it('keeps links and nulls what is empty', () => {
    expect(
      projectFacts(fixture({ liveUrl: 'https://a', githubUrl: 'https://b' }))
    ).toMatchObject({
      live: 'https://a',
      source: 'https://b',
    });
    expect(projectFacts(fixture())).toMatchObject({
      line: 'A story.',
      caseStudy: false,
      liveProduct: false,
      date: null,
      live: null,
      source: null,
    });
  });

  it.each([
    [undefined, 'Own project', null],
    ['My Project', 'Own project', null],
    [
      'Co-Host @HK Developer Network (Co-Organized)',
      'HK Developer Network (Co-Organized)',
      'Co-Host',
    ],
    ['Tinkerer', 'Own project', 'Tinkerer'],
  ])('splits a personal role %s', (careerExperience, org, role) => {
    expect(projectFacts(fixture({ careerExperience }))).toMatchObject({
      org,
      role,
    });
  });

  it('has no role on work whose experience names only an org, or nothing', () => {
    const named = add({ id: 'named', careerExperience: '@Acme' }, 'work');
    const blank = add({ id: 'blank' }, 'work');
    expect(projectFacts(named)).toMatchObject({ org: 'Acme', role: null });
    expect(projectFacts(blank)).toMatchObject({ org: '', role: null });
  });
});

describe('galleryImages', () => {
  it('returns every screenshot', () => {
    const images = [image, image];
    expect(galleryImages(fixture({ images }))).toBe(images);
  });

  it.each(['vip-loyalty', 'digital-signage-2'])('holds back %s', (id) => {
    expect(galleryImages(fixture({ id, images: [image] }))).toEqual([]);
  });
});

describe('pager', () => {
  it('links the neighbours in portfolio order', () => {
    expect(pager('oocl-gen-e2-enablement')).toEqual({
      prev: { id: 'digital-signage', title: 'Travel information system' },
      next: {
        id: 'supply-chain-management',
        title: row('supply-chain-management').title,
      },
    });
  });

  it('wraps around at both ends', () => {
    const rows = portfolioRows();
    const first = rows[0];
    const last = rows[rows.length - 1];
    expect(pager(first.id).prev.id).toBe(last.id);
    expect(pager(last.id).next.id).toBe(first.id);
  });

  it('refuses a project that is not shown', () => {
    expect(() => pager('lnl-ai-powered-delivery')).toThrow('No shown project');
  });
});
