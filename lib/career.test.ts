import { afterEach, describe, expect, it, vi } from 'vitest';
import { timelineEvents } from './career';

const full = timelineEvents('full');
const compact = timelineEvents('compact');

const roleAt = (short: string) => {
  const event = full.find((e) => e.role.short === short);
  if (!event) throw new Error(`No role at ${short}`);
  return event.role;
};

afterEach(() => {
  vi.doUnmock('@/lib/careerTimeline');
  vi.resetModules();
});

describe('timelineEvents', () => {
  it('lists every role but HK Developer Network, newest start first, then by company', () => {
    expect(full.map((e) => e.role.short)).toEqual([
      'Pocket Chiro',
      'Influencer Marketplace',
      'Ecomportal',
      'PALO IT',
      'Cover Finance',
      'Fairy Tales Retold',
      'Freelance',
      'Project Humankind',
      'Sketch Basketball',
      'Dayta AI',
      'Dayta AI',
      'Korean Army',
    ]);
  });

  it('keeps only the five notable roles when compact', () => {
    expect(compact.map((e) => [e.role.short, e.role.position])).toEqual([
      ['Pocket Chiro', 'Full Stack Developer'],
      ['PALO IT', 'Software Engineer / Tech Consultant'],
      ['Freelance', 'Full Stack Developer'],
      ['Dayta AI', 'Junior Software Developer'],
      ['Korean Army', 'Drill Sergeant'],
    ]);
  });

  it('alternates sides from the left, in each mode', () => {
    expect(compact.map((e) => e.side)).toEqual([
      'left',
      'right',
      'left',
      'right',
      'left',
    ]);
    expect(full.map((e) => e.side)).toEqual(
      full.map((_, i) => (i % 2 === 0 ? 'left' : 'right'))
    );
  });

  it('badges a year only where it changes', () => {
    expect(full.map((e) => e.yearBadge)).toEqual([
      '2025',
      null,
      '2024',
      '2022',
      null,
      '2021',
      null,
      null,
      null,
      '2020',
      null,
      '2016',
    ]);
  });

  it('writes the dates, with Now for a running role', () => {
    expect(roleAt('PALO IT')).toMatchObject({
      dates: 'Aug 2022 – Now',
      now: true,
    });
    expect(roleAt('Korean Army')).toMatchObject({
      dates: 'Aug 2016 – Jun 2018',
      now: false,
    });
  });

  it('uses the company logo where there is one, else an icon', () => {
    expect(roleAt('PALO IT').logo).toMatchObject({
      src: '/techstack/palo_it.png',
    });
    expect(roleAt('PALO IT').icon).toBe('work');
    expect(roleAt('Korean Army')).toMatchObject({ logo: null, icon: 'shield' });
  });

  it("links a role's projects by short title", () => {
    expect(roleAt('PALO IT').projects).toContainEqual({
      id: 'digital-signage',
      title: 'Travel information system',
    });
    expect(roleAt('Korean Army').projects).toEqual([]);
  });

  it('copes with hidden or missing projects, one-month roles and unknown companies', async () => {
    const base = {
      position: 'Tester',
      companyLink: null,
      highlightLinks: [],
      logo: null,
      description: 'A fixture.',
    };
    vi.resetModules();
    vi.doMock('@/lib/careerTimeline', () => ({
      CareerTimeline: [
        {
          ...base,
          company: 'Acme',
          startDate: 'May 2020',
          endDate: 'May 2020',
          projectIds: ['lnl-ai-powered-delivery', 'no-such-project'],
        },
        { ...base, company: 'Bare', startDate: 'Jan 2019', endDate: null },
      ],
    }));
    const { timelineEvents: fixtureEvents } = await import('./career');
    const [acme, bare] = fixtureEvents('full');

    expect(acme.role).toMatchObject({
      short: 'Acme',
      icon: 'work',
      dates: 'May 2020',
      projects: [],
    });
    expect(bare.role.projects).toEqual([]);
  });

  it('orders roles that start together by company, keeping two at one company in place', async () => {
    const base = {
      companyLink: null,
      highlightLinks: [],
      logo: null,
      description: 'A fixture.',
      startDate: 'Mar 2021',
      endDate: null,
    };
    vi.resetModules();
    vi.doMock('@/lib/careerTimeline', () => ({
      CareerTimeline: [
        { ...base, company: 'Beta', position: 'First' },
        { ...base, company: 'Alpha', position: 'Only' },
        { ...base, company: 'Beta', position: 'Second' },
      ],
    }));
    const { timelineEvents: fixtureEvents } = await import('./career');
    expect(
      fixtureEvents('full').map((e) => `${e.role.company} ${e.role.position}`)
    ).toEqual(['Alpha Only', 'Beta First', 'Beta Second']);
  });
});
