import { describe, expect, it } from 'vitest';
import { timelineEvents } from './career';
import { caseStudy } from './caseStudies';
import { lessonItems, resultLines, storyBlocks } from './markup';
import {
  galleryImages,
  getProject,
  kindCounts,
  pager,
  portfolioRows,
  projectFacts,
  usedKeywords,
} from './portfolio';
import { techStack } from './techStack';

/** The data-layer modules working together on the real data, unmocked. */
describe('data layer, integrated', () => {
  const rows = portfolioRows();

  it('lists the 31 shown projects, the live product and case studies first, every line plain text', () => {
    expect(rows).toHaveLength(31);
    expect(rows.slice(0, 4).map((r) => r.id)).toEqual([
      'pocket-chiro',
      'digital-signage',
      'oocl-gen-e2-enablement',
      'supply-chain-management',
    ]);
    expect(rows[1].line).toBe(caseStudy('digital-signage')?.claim);
    for (const row of rows) {
      expect(row.line.length).toBeGreaterThan(0);
      expect(row.line).not.toMatch(/\{[^}]*\|[^}]*\}|\]\(/);
      expect(row.tags.length).toBeLessThanOrEqual(4);
    }
    expect(kindCounts()).toEqual({ all: 31, work: 19, personal: 12 });
    expect(usedKeywords().length).toBeGreaterThan(0);
  });

  it('never shows a placeholder, and a diagram row keeps its icon', () => {
    expect(rows.find((r) => r.id === 'digital-signage')?.image).toBeNull();
    expect(galleryImages(getProject('vip-loyalty')!)).toHaveLength(1);
    expect(rows.find((r) => r.id === 'vip-loyalty')?.image).toBeNull();
    expect(
      rows
        .filter((r) => r.nda)
        .map((r) => r.id)
        .sort()
    ).toEqual([
      'digital-signage',
      'luxury-whatsapp-integration-poc',
      'vip-loyalty',
    ]);
    const all = rows.flatMap((r) => {
      const p = getProject(r.id)!;
      return [
        projectFacts(p).line,
        ...storyBlocks(p.fullDescription).map((b) => JSON.stringify(b)),
        ...lessonItems(p.lessons).map((l) => JSON.stringify(l)),
        ...resultLines(p.achievements).map((r) => JSON.stringify(r)),
      ];
    });
    expect(all.join(' ')).not.toMatch(/Champion|TBC|held back/);
  });

  it('gives every shown project its own short title, so no two tabs or links read the same', () => {
    const titles = rows.map((r) => r.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('wraps the pager and fills a case study page', () => {
    expect(pager(rows[0].id).prev.id).toBe(rows[rows.length - 1].id);
    const facts = projectFacts(getProject('supply-chain-management')!);
    expect(facts.caseStudy).toBe(true);
    expect(facts.org).toBe('PALO IT Hong Kong Limited');
  });

  it('groups a big stack and builds both timelines', () => {
    const labels = techStack(getProject('renewable-energy-trading')!).map(
      (g) => g.label
    );
    expect(labels[0]).toBe('Web');
    expect(labels).toContain('Cloud');
    expect(timelineEvents('compact')).toHaveLength(5);
    expect(timelineEvents('full')).toHaveLength(11);
  });
});
