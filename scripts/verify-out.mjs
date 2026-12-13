#!/usr/bin/env node
/**
 * Checks the static export in out/ before it ships:
 *  - every local href and src resolves to a file in out/;
 *  - every page has a <title> that follows the site rule ("Michael Han" on the home page,
 *    "<page> · Michael Han" everywhere else);
 *  - the /projects and /career stubs refresh to the home page sections;
 *  - no placeholder or retired text ships ("TBC", "held back", "Champion"), and no masked client
 *    name, in the pages or in the scripts and data payloads the browser downloads.
 *
 * Usage: node scripts/verify-out.mjs [outDir]     exits 1 on any failure
 *        node scripts/verify-out.mjs --self-test  plants a broken link and must catch it
 */
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'Michael Han';
// Placeholder and retired text, and the ids of projects kept off the site (keep in step with lib/portfolio.ts).
const FORBIDDEN = [
  'TBC',
  'held back',
  'Champion',
  'lnl-ai-powered-delivery',
  'nomsnacks',
  'influencer-marketplace',
  'sketch-basketball-website',
  'cover-finance',
];
// Clients the site describes without naming, as the SHA-256 of each exact word, so this public file
// does not name them either.
const MASKED = new Set([
  'cb84cbce65d07c4209c4611c28abe643dd44bf9ce00d9d1a093fa8a7370f25ac',
  '0d14e84ed191cf71fc13ef7d6086c15950233d3693fa156698cbe41f16ce14bc',
  'b46bcc668e54b0de157bb802967a269b5372c6d29174fc74915fca3afcb15ed4',
  '3df0297f48314c3f5f88e44847b9aa1bc25e16f4b49535a050122a1f8a92531c',
]);

/** Whether the text holds a whole word whose SHA-256 is in the masked set. */
export function hasMaskedWord(text, masked = MASKED) {
  for (const word of new Set(text.match(/[A-Za-z]+/g) ?? [])) {
    if (masked.has(createHash('sha256').update(word).digest('hex')))
      return true;
  }
  return false;
}
const STUBS = { 'projects.html': '/#portfolio', 'career.html': '/#career' };

/** Every file under dir with one of the extensions, as paths relative to it. */
function filesWith(dir, extensions, base = dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return filesWith(full, extensions, base);
    return extensions.some((ext) => name.endsWith(ext))
      ? [path.relative(base, full)]
      : [];
  });
}

/** Whether a site-absolute or page-relative URL resolves to a file in out/. */
export function resolves(outDir, fromPage, url) {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const target = clean.startsWith('/')
    ? path.join(outDir, clean)
    : path.join(outDir, path.dirname(fromPage), clean);
  const candidates = clean.endsWith('/')
    ? [path.join(target, 'index.html')]
    : [target, `${target}.html`, path.join(target, 'index.html')];
  return candidates.some((file) => {
    try {
      return statSync(file).isFile();
    } catch {
      return false;
    }
  });
}

const isExternal = (url) => /^(?:[a-z]+:|\/\/)/i.test(url);

/** The checks over one export; returns the failures and what was counted. */
export function verifyOut(outDir, masked = MASKED) {
  const failures = [];
  const counts = { pages: 0, links: 0, images: 0, projectPages: 0 };
  const seenTitles = new Map();
  if (!existsSync(outDir)) {
    return {
      failures: [`${outDir}: no pages (the directory does not exist)`],
      counts,
    };
  }
  for (const page of filesWith(outDir, ['.html'])) {
    const html = readFileSync(path.join(outDir, page), 'utf8');
    counts.pages += 1;
    if (/^projects[/\\][^/\\]+\.html$/.test(page)) counts.projectPages += 1;

    for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
      if (isExternal(url) || url.startsWith('#')) continue;
      counts.links += 1;
      if (!resolves(outDir, page, url))
        failures.push(`${page}: broken ${attr} ${url}`);
    }
    counts.images += [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].length;

    const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)].map(
      (m) => m[1]
    );
    if (titles.length > 1)
      failures.push(`${page}: ${titles.length} <title> tags`);
    const title = titles[0];
    if (title && seenTitles.has(title))
      failures.push(`${page}: same title as ${seenTitles.get(title)}`);
    else if (title) seenTitles.set(title, page);
    const ok =
      page === 'index.html' ? title === SITE : title?.endsWith(` · ${SITE}`);
    if (!ok)
      failures.push(`${page}: title "${title ?? '(none)'}" breaks the rule`);

    const text = html
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<[^>]+>/g, ' ');
    for (const word of FORBIDDEN) {
      if (text.includes(word)) failures.push(`${page}: contains "${word}"`);
    }
    if (hasMaskedWord(text, masked))
      failures.push(`${page}: contains a masked client name`);

    if (page in STUBS) {
      const refresh = html.match(
        /<meta http-equiv="refresh" content="0; url=([^"]+)"/
      )?.[1];
      if (refresh !== STUBS[page])
        failures.push(`${page}: refreshes to ${refresh ?? 'nothing'}`);
    }
  }
  for (const payload of filesWith(outDir, ['.js', '.txt', '.css', '.json'])) {
    const text = readFileSync(path.join(outDir, payload), 'utf8');
    for (const word of FORBIDDEN) {
      if (text.includes(word)) failures.push(`${payload}: contains "${word}"`);
    }
    if (hasMaskedWord(text, masked))
      failures.push(`${payload}: contains a masked client name`);
  }
  for (const stub of Object.keys(STUBS)) {
    if (!resolves(outDir, '', `/${stub}`)) failures.push(`${stub}: missing`);
  }
  if (counts.pages === 0) failures.push(`${outDir}: no pages`);
  return { failures, counts };
}

/** Plants one broken link in a minimal export and reports whether verifyOut catches it. */
export function selfTest() {
  const dir = mkdtempSync(path.join(tmpdir(), 'verify-out-'));
  try {
    writeFileSync(
      path.join(dir, 'index.html'),
      `<title>${SITE}</title><a href="/missing">x</a>`
    );
    return verifyOut(dir).failures.some((f) =>
      f.includes('broken href /missing')
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function main(argv) {
  if (argv.includes('--self-test')) {
    const caught = selfTest();
    console.log(
      caught
        ? 'self-test: the planted broken link was caught'
        : 'self-test FAILED: it was missed'
    );
    return caught ? 0 : 1;
  }
  const outDir = path.resolve(argv[0] ?? 'out');
  const { failures, counts } = verifyOut(outDir);
  console.log(
    `checked ${counts.pages} pages (${counts.projectPages} project pages), ${counts.links} local links and ${counts.images} images`
  );
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  console.log(
    failures.length ? `${failures.length} failure(s)` : 'all checks passed'
  );
  return failures.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
