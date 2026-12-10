import { caseStudy, type Diagram as DiagramSpec } from '@/lib/caseStudies';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Diagram from './diagram';

const diagramOf = (id: string) => caseStudy(id)!.diagram;

/** Give every row a width: it needs `needed` px left to right and has `available`. jsdom lays nothing out. */
function stubWidths(needed: () => number, available: () => number) {
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(
    function (this: Element) {
      // A column never overflows, which is what a browser would report once the figure is vertical.
      return this.closest('figure')?.classList.contains('v')
        ? available()
        : needed();
    }
  );
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
    available
  );
}

function stubFonts() {
  let resolve = () => {};
  const ready = new Promise<void>((done) => {
    resolve = done;
  });
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { ready },
  });
  return async () => {
    await act(async () => {
      resolve();
      await ready;
    });
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  Reflect.deleteProperty(document, 'fonts');
});

describe('Diagram content', () => {
  it.each([
    'digital-signage',
    'oocl-gen-e2-enablement',
    'supply-chain-management',
  ])('names and titles the %s picture', (id) => {
    const diagram = diagramOf(id);
    render(<Diagram diagram={diagram} />);
    expect(
      screen.getByRole('img', { name: diagram.ariaLabel })
    ).toBeInTheDocument();
    expect(screen.getByText(diagram.title)).toBeInTheDocument();
  });

  it('draws the signage group, its fan and its arrows', () => {
    const { container } = render(
      <Diagram diagram={diagramOf('digital-signage')} />
    );
    for (const text of [
      'Internal staff',
      'CMS',
      'Strapi',
      'Backend',
      'Nest.js',
      'Wayfinding maps',
      'Station exit boards',
      'POI search app',
      'Travellers',
      'publish',
      'feeds',
      'serves',
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    const group = container.querySelector('[data-kind="group"]')!;
    expect(group).toHaveTextContent('5 services I built and run');
    expect(group).toHaveAttribute('data-highlight', 'true');
    expect(group).toHaveClass('hl');
    expect(
      container.querySelectorAll('[data-kind="fan"] [data-icon]')
    ).toHaveLength(3);
    expect(container.querySelectorAll('[data-kind="arrow"]')).toHaveLength(4);
  });

  it('draws the two OOCL lanes with their join and highlights', () => {
    const { container } = render(
      <Diagram diagram={diagramOf('oocl-gen-e2-enablement')} />
    );
    for (const text of [
      'Build',
      'Teach',
      'Enterprise guidelines',
      'Context pipeline',
      'AI-ready knowledge',
      'Multi-agent workflow',
      'Engineering teams',
      'Technical and non-technical teams',
      'ingests',
      'produces',
      'grounds',
      'serves',
      'taught to',
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    const join = container.querySelector('[data-kind="join"]')!;
    expect(join).toHaveTextContent('Entry-level module');
    expect(join).toHaveTextContent('Advanced module');
    expect(container.querySelectorAll('[data-highlight="true"]')).toHaveLength(
      4
    );
  });

  it('draws the supply chain steps and the band under them', () => {
    const { container } = render(
      <Diagram diagram={diagramOf('supply-chain-management')} />
    );
    expect(screen.getByText('Jest')).toBeInTheDocument();
    expect(screen.getByText('before each pull request')).toBeInTheDocument();
    const arrows = container.querySelectorAll('[data-kind="arrow"]');
    expect(arrows).toHaveLength(4);
    arrows.forEach((arrow) => expect(arrow).toHaveTextContent(''));
    expect(
      container.querySelector('[data-highlight="true"]')
    ).toHaveTextContent('Shared review prompts');
    expect(
      screen.getByText('GitHub Copilot at every step').querySelector('img')
    ).toHaveAttribute('src', '/techstack/github_copilot.png');
    for (const text of [
      'Feature work',
      'Testing',
      'Shared review prompts',
      'Pull-request review',
      'Documentation',
      'GitHub Copilot at every step',
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it('leaves a plain group unmarked', () => {
    const plain: DiagramSpec = {
      title: 'Plain',
      ariaLabel: 'A plain group.',
      lanes: [
        { items: [{ kind: 'group', label: 'Box', logos: [], items: [] }] },
      ],
    };
    const { container } = render(<Diagram diagram={plain} />);
    const group = container.querySelector('[data-kind="group"]')!;
    expect(group).not.toHaveAttribute('data-highlight');
    expect(group).not.toHaveClass('hl');
  });
});

describe('Diagram direction', () => {
  it('stays left to right when the rows fit', () => {
    stubWidths(
      () => 501,
      () => 500
    );
    render(<Diagram diagram={diagramOf('digital-signage')} />);
    expect(screen.getByRole('img')).not.toHaveClass('v');
  });

  it('turns top to bottom on resize, holds, and turns back when it fits again', () => {
    let available = 900;
    stubWidths(
      () => 700,
      () => available
    );
    render(<Diagram diagram={diagramOf('oocl-gen-e2-enablement')} />);
    const figure = screen.getByRole('img');
    expect(figure).not.toHaveClass('v');

    available = 500;
    fireEvent(window, new Event('resize'));
    expect(figure).toHaveClass('v');
    fireEvent(window, new Event('resize'));
    expect(figure).toHaveClass('v');

    available = 900;
    fireEvent(window, new Event('resize'));
    expect(figure).not.toHaveClass('v');
  });

  it('measures again once the fonts are ready', async () => {
    const fontsArrive = stubFonts();
    let needed = 400;
    stubWidths(
      () => needed,
      () => 500
    );
    render(<Diagram diagram={diagramOf('supply-chain-management')} />);
    expect(screen.getByRole('img')).not.toHaveClass('v');

    needed = 600;
    await fontsArrive();
    expect(screen.getByRole('img')).toHaveClass('v');
  });

  it('stops measuring once it is gone', async () => {
    const fontsArrive = stubFonts();
    stubWidths(
      () => 600,
      () => 500
    );
    const removed = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(
      <Diagram diagram={diagramOf('digital-signage')} />
    );
    unmount();
    expect(removed).toHaveBeenCalledWith('resize', expect.any(Function));
    await expect(fontsArrive()).resolves.toBeUndefined();
  });
});
