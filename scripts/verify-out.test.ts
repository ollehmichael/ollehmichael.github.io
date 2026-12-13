import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { hasMaskedWord, resolves, selfTest, verifyOut } from './verify-out.mjs';

const dirs: string[] = [];
function site(files: Record<string, string>): string {
  const dir = mkdtempSync(path.join(tmpdir(), 'verify-out-test-'));
  dirs.push(dir);
  for (const [name, html] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    writeFileSync(path.join(dir, name), html);
  }
  return dir;
}
afterEach(() =>
  dirs.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true }))
);

const stub = (title: string, to: string) =>
  `<title>${title} · Michael Han</title><meta http-equiv="refresh" content="0; url=${to}"/>`;

const good = {
  'index.html':
    '<title>Michael Han</title><a href="/projects/a">A</a><a href="#about">x</a><a href="https://x.y">x</a><img src="/img.png"/>',
  'img.png': 'png',
  'projects/a.html':
    '<title>A · Michael Han</title><a href="/">home</a><a href="../index.html">up</a>',
  'projects.html': stub('Portfolio', '/#portfolio'),
  'career.html': stub('Career', '/#career'),
};

describe('verifyOut', () => {
  it('passes a correct export and counts what it checked', () => {
    const { failures, counts } = verifyOut(site(good));
    expect(failures).toEqual([]);
    expect(counts).toEqual({ pages: 4, links: 4, images: 1, projectPages: 1 });
  });

  it('reports broken links, bad titles, placeholder text, wrong stubs and missing pages', () => {
    const dir = site({
      'index.html': '<title>Home</title><a href="/gone">x</a><p>TBC</p>',
      'projects.html': stub('Portfolio', '/#career'),
      'other.html': '<p>no title</p>',
      'twice.html': '<title>A · Michael Han</title><title>Michael Han</title>',
      'again.html': '<title>A · Michael Han</title>',
      '_next/chunk.js': 'const data = "Appointed Gen-e2 Champion";',
    });
    expect(verifyOut(dir).failures).toEqual(
      expect.arrayContaining([
        'index.html: broken href /gone',
        'index.html: title "Home" breaks the rule',
        'index.html: contains "TBC"',
        'other.html: title "(none)" breaks the rule',
        'twice.html: 2 <title> tags',
        expect.stringMatching(
          /^(again|twice)\.html: same title as (again|twice)\.html$/
        ),
        '_next/chunk.js: contains "Champion"',
        'projects.html: refreshes to /#career',
        'career.html: missing',
      ])
    );
  });

  it('flags a masked client name by its hash, in pages and payloads, as a whole word', () => {
    const decoy = new Set([createHash('sha256').update('Acme').digest('hex')]);
    const dir = site({
      ...good,
      'projects/a.html':
        '<title>A · Michael Han</title><p>Built for Acme, not Acmeish.</p>',
      '_next/chunk.js': 'const client = "Acme";',
      '_next/other.js': 'const near = "Acmeish";',
    });
    expect(verifyOut(dir, decoy).failures).toEqual([
      'projects/a.html: contains a masked client name',
      '_next/chunk.js: contains a masked client name',
    ]);
    expect(verifyOut(site(good)).failures).toEqual([]);
    expect(hasMaskedWord('')).toBe(false);
  });

  it('reports a missing export instead of crashing', () => {
    expect(verifyOut('/no/such/out').failures).toEqual([
      '/no/such/out: no pages (the directory does not exist)',
    ]);
  });

  it('flags an empty export', () => {
    expect(verifyOut(site({})).failures).toEqual(
      expect.arrayContaining([expect.stringContaining('no pages')])
    );
  });
});

describe('resolves', () => {
  it('maps a route to its .html file, a folder to index.html, and ignores fragments', () => {
    const dir = site({ 'a.html': '', 'b/index.html': '' });
    expect(resolves(dir, 'index.html', '/a')).toBe(true);
    expect(resolves(dir, 'index.html', '/b/')).toBe(true);
    expect(resolves(dir, 'index.html', '/a#x')).toBe(true);
    expect(resolves(dir, 'index.html', '#x')).toBe(true);
    expect(resolves(dir, 'index.html', '/c')).toBe(false);
  });

  it('decodes an encoded path, as Next writes /chunks/%5Bid%5D/ for a [id] route', () => {
    const dir = site({ 'chunks/[id]/page.js': '' });
    expect(resolves(dir, 'index.html', '/chunks/%5Bid%5D/page.js')).toBe(true);
  });
});

describe('selfTest', () => {
  it('catches the planted broken link', () => {
    expect(selfTest()).toBe(true);
  });
});
