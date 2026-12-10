/*
 * Michael's write-ups carry a small markup of their own: {text|classes} for emphasis and [label](url)
 * for links. This module turns it into structured pieces the components render.
 *
 * Rules: {text|classes} -> strong (the classes are dropped); [label](url) -> link, external when it
 * starts with http; emoji are stripped; a "✅" at the start of a result is stripped; any line or
 * result that contains "Champion" is dropped (a retired title).
 */

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'link'; text: string; href: string; external: boolean };

export type StoryBlock =
  | { kind: 'paragraph'; content: Inline[] }
  | { kind: 'heading'; content: Inline[] }
  | { kind: 'list'; items: Inline[][] };

/** One takeaway. When its first paragraph repeats the heading, the heading becomes a bold lead-in. */
export interface Lesson {
  heading: Inline[] | null;
  /** Text printed in bold at the start of the first paragraph, in place of the heading. */
  lead: string | null;
  paragraphs: Inline[][];
}

const EMOJI = /[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu;
const EMPHASIS = /\{([^{}|]*)\|[^{}]*\}/g;
const LINK = /\[([^\]]*)\]\([^)]*\)/g;
/** Either kind of markup: group 1 is emphasised text; groups 2 and 3 are a link's label and href. */
const TOKEN = /\{([^{}|]*)\|[^{}]*\}|\[([^\]]*)\]\(([^)]*)\)/g;
const BULLET = /^[•\-*]\s+/;
const HEADING_MARK = /^[#\s]+/;
const TAKEAWAY_LABEL = /\{Takeaway[^{}]*\}/g;
const RETIRED = 'Champion';

function stripEmoji(text: string): string {
  return text.replace(EMOJI, '').trim();
}

/** One line of markup as inline pieces. */
export function parseInline(text: string): Inline[] {
  const source = stripEmoji(text);
  const pieces: Inline[] = [];
  const addText = (value: string) => {
    if (value) pieces.push({ kind: 'text', text: value });
  };
  let end = 0;
  for (const match of source.matchAll(TOKEN)) {
    const [token, strong, label, href] = match;
    addText(source.slice(end, match.index));
    end = match.index + token.length;
    if (strong !== undefined) {
      pieces.push({ kind: 'strong', text: plainText(strong) });
    } else {
      pieces.push({
        kind: 'link',
        text: plainText(label),
        href,
        external: href.startsWith('http'),
      });
    }
  }
  addText(source.slice(end));
  return pieces;
}

/** One line of markup as plain text: emphasis unwrapped, links reduced to their label, emoji gone. */
export function plainText(text: string): string {
  return stripEmoji(text.replace(EMPHASIS, '$1').replace(LINK, '$1'));
}

/** A fullDescription as blocks: "#" lines are headings, "•", "-" or "*" lines a list, blank lines skipped. */
export function storyBlocks(lines: string[]): StoryBlock[] {
  const blocks: StoryBlock[] = [];
  let items: Inline[][] | null = null;
  for (const line of lines) {
    if (line.includes(RETIRED) || !line.trim()) continue;
    if (BULLET.test(line)) {
      if (!items) {
        items = [];
        blocks.push({ kind: 'list', items });
      }
      items.push(parseInline(line.replace(BULLET, '')));
      continue;
    }
    items = null;
    blocks.push(
      line.startsWith('#')
        ? {
            kind: 'heading',
            content: parseInline(line.replace(HEADING_MARK, '')),
          }
        : { kind: 'paragraph', content: parseInline(line) }
    );
  }
  return blocks;
}

/** The pieces with their first `length` characters removed, and no space left at the new start. */
function dropStart(pieces: Inline[], length: number): Inline[] {
  const rest: Inline[] = [];
  let remaining = length;
  for (const piece of pieces) {
    let text = piece.text.slice(remaining);
    remaining = Math.max(0, remaining - piece.text.length);
    if (!rest.length) text = text.trimStart();
    if (text) rest.push({ ...piece, text });
  }
  return rest;
}

/** A lessons array as takeaways: "#" lines start one ({Takeaway …} labels dropped), paragraphs follow. */
export function lessonItems(lines: string[]): Lesson[] {
  const lessons: Lesson[] = [];
  let current: Lesson | null = null;
  /** The current heading as plain text, until its first paragraph has been read. */
  let opening = '';
  for (const line of lines) {
    if (line.includes(RETIRED) || !line.trim()) continue;
    if (line.startsWith('#')) {
      const raw = line.replace(HEADING_MARK, '').replace(TAKEAWAY_LABEL, '');
      const heading = parseInline(raw);
      opening = plainText(raw);
      current = {
        heading: heading.length ? heading : null,
        lead: null,
        paragraphs: [],
      };
      lessons.push(current);
      continue;
    }
    if (!current) {
      current = { heading: null, lead: null, paragraphs: [] };
      lessons.push(current);
    }
    let paragraph = parseInline(line);
    if (opening && plainText(line).startsWith(opening)) {
      current.heading = null;
      current.lead = opening;
      paragraph = dropStart(paragraph, opening.length);
    }
    opening = '';
    current.paragraphs.push(paragraph);
  }
  return lessons;
}

/** Achievements as result lines. */
export function resultLines(achievements: string[]): Inline[][] {
  return achievements
    .filter((achievement) => !achievement.includes(RETIRED))
    .map((achievement) => parseInline(achievement.replace(/^✅\s*/u, '')));
}
