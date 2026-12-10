import { describe, expect, it } from 'vitest';
import {
  lessonItems,
  parseInline,
  plainText,
  resultLines,
  storyBlocks,
} from './markup';

const text = (value: string) => ({ kind: 'text', text: value });
const strong = (value: string) => ({ kind: 'strong', text: value });

describe('parseInline', () => {
  it('turns emphasis into strong and drops the classes', () => {
    expect(parseInline('a {x|font-semibold} b')).toEqual([
      text('a '),
      strong('x'),
      text(' b'),
    ]);
  });

  it('marks a link to http as external and a relative one as not', () => {
    expect(
      parseInline('[Gen-e2](https://palo-it.com) and [here](/projects)')
    ).toEqual([
      {
        kind: 'link',
        text: 'Gen-e2',
        href: 'https://palo-it.com',
        external: true,
      },
      text(' and '),
      { kind: 'link', text: 'here', href: '/projects', external: false },
    ]);
  });

  it('strips emoji and trims what is left', () => {
    expect(parseInline('🤝 Domain expertise ❤️ ')).toEqual([
      text('Domain expertise'),
    ]);
    expect(parseInline('🧪')).toEqual([]);
  });
});

describe('parseInline, nested markup', () => {
  it('reduces a link inside emphasis to its label, never raw markup', () => {
    expect(parseInline('{[Gen-e2](https://x.y)|font-semibold}')).toEqual([
      { kind: 'strong', text: 'Gen-e2' },
    ]);
  });
});

describe('plainText', () => {
  it('unwraps emphasis, reduces links to their label and drops emoji', () => {
    expect(plainText('✅ {A|b} [C](https://d.e) 🤖')).toBe('A C');
  });
});

describe('storyBlocks', () => {
  it('reads headings, lists and paragraphs', () => {
    expect(
      storyBlocks([
        '## Why 🤖',
        'Because.',
        '• one',
        '',
        '- {two|font-semibold}',
        '* three',
        'After.',
        '• four',
      ])
    ).toEqual([
      { kind: 'heading', content: [text('Why')] },
      { kind: 'paragraph', content: [text('Because.')] },
      {
        kind: 'list',
        items: [[text('one')], [strong('two')], [text('three')]],
      },
      { kind: 'paragraph', content: [text('After.')] },
      { kind: 'list', items: [[text('four')]] },
    ]);
  });

  it('drops the Champion line of gen-e2-methodology entirely', () => {
    expect(
      storyBlocks([
        'As the {Gen-e2 HK Champion|font-semibold}, I lead the R&D.',
        'Next.',
      ])
    ).toEqual([{ kind: 'paragraph', content: [text('Next.')] }]);
  });
});

describe('lessonItems', () => {
  it("makes a repeated heading a lead-in (ai-presales-pipeline's lessons)", () => {
    expect(
      lessonItems([
        "# {Takeaway #1:|text-xl font-semibold} The hardest part of building an agentic system isn't the agents themselves",
        "The hardest part of building an agentic system isn't the agents themselves — it's the handoff.",
        '# {Takeaway #2:|text-xl font-semibold} AI-powered presales only works if the output is client-ready without human polish',
        'AI-powered presales only works if the output is client-ready without human polish — that raised my bar.',
      ])
    ).toEqual([
      {
        heading: null,
        lead: "The hardest part of building an agentic system isn't the agents themselves",
        paragraphs: [[text("— it's the handoff.")]],
      },
      {
        heading: null,
        lead: 'AI-powered presales only works if the output is client-ready without human polish',
        paragraphs: [[text('— that raised my bar.')]],
      },
    ]);
  });

  it('removes the lead across markup and keeps the rest of it', () => {
    const [lesson] = lessonItems([
      '# Ship fast',
      '{Ship|a} fast, {test|b} too',
    ]);
    expect(lesson.lead).toBe('Ship fast');
    expect(lesson.paragraphs).toEqual([
      [text(', '), strong('test'), text(' too')],
    ]);
  });

  it('compares only the first paragraph with the heading', () => {
    expect(
      lessonItems([
        '# 🧪 Test it',
        'Always.',
        '',
        'Test it again.',
        'Champion line',
        '# Bare',
      ])
    ).toEqual([
      {
        heading: [text('Test it')],
        lead: null,
        paragraphs: [[text('Always.')], [text('Test it again.')]],
      },
      { heading: [text('Bare')], lead: null, paragraphs: [] },
    ]);
  });

  it('keeps lines before any heading as one takeaway without one', () => {
    expect(lessonItems(['First.', 'Second.'])).toEqual([
      {
        heading: null,
        lead: null,
        paragraphs: [[text('First.')], [text('Second.')]],
      },
    ]);
  });

  it('gives a heading that is only a label no heading', () => {
    expect(
      lessonItems(['# {Takeaway #1:|text-xl}', 'Just a paragraph.'])
    ).toEqual([
      {
        heading: null,
        lead: null,
        paragraphs: [[text('Just a paragraph.')]],
      },
    ]);
  });
});

describe('resultLines', () => {
  it('removes the tick and drops retired titles', () => {
    expect(
      resultLines([
        '✅ Built a {30+ agent system|font-semibold} fast',
        '✅ Appointed Gen-e2 Champion for PALO IT Hong Kong office',
        'No tick',
      ])
    ).toEqual([
      [text('Built a '), strong('30+ agent system'), text(' fast')],
      [text('No tick')],
    ]);
  });
});
