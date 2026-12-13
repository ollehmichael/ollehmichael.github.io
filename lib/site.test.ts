import { describe, expect, it } from 'vitest';
import { SITE } from './site';

describe('SITE', () => {
  it('carries the identity copy and five bio paragraphs', () => {
    expect(SITE.name).toBe('Michael Han');
    expect(SITE.title).toBe('Software Engineer / IT Consultant');
    expect(SITE.bio).toHaveLength(5);
    expect(SITE.socials.map((s) => s.label)).toEqual([
      'GitHub',
      'LinkedIn',
      'Email',
    ]);
  });
});
