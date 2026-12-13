import { SITE, type BioList } from '@/lib/site';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import About, { inline } from './about';

const scrollIntoView = vi.fn();
beforeEach(() => {
  scrollIntoView.mockReset();
  Element.prototype.scrollIntoView = scrollIntoView;
});

/** The text a paragraph shows, marks drawn. */
const plain = (text: string) =>
  text
    .replace(/\{(kr|my|hk)\}/g, '')
    .replace(/\*\*|==/g, '')
    .replace(/\[([^\]]+)\]\((?:#|https:\/\/)[^)]+\)/g, '$1');

const list = SITE.bio.find((b) => typeof b !== 'string') as BioList;

describe('About', () => {
  it('renders the lead larger, then the paragraphs and the principles list, all in the page', () => {
    const { container } = render(<About />);
    const [lead, ...paragraphs] = [...container.querySelectorAll('div > p')];
    expect(lead).toHaveClass('text-[19px]', 'text-ink');
    const strings = SITE.bio.slice(1).filter((b) => typeof b === 'string');
    expect(paragraphs.map((p) => p.textContent)).toEqual(
      expect.arrayContaining(strings.map(plain))
    );
    expect(screen.getByText(list.intro)).toBeInTheDocument();
    expect(
      [...container.querySelectorAll('li')].map((li) => li.textContent)
    ).toEqual(list.items.map((i) => `${i.name}: ${i.text}`));
    expect(container.textContent).not.toMatch(/\*\*|==|\{kr\}|\]\(/);
  });

  it('starts collapsed: each paragraph a short preview cut with "…", each principle one line', () => {
    const { container } = render(<About />);
    expect(container.firstElementChild).toHaveAttribute('data-open', 'false');
    const [lead, ...paragraphs] = [...container.querySelectorAll('div > p')];
    expect(lead.className).not.toMatch(/line-clamp/);
    const clamped = paragraphs.filter((p) =>
      p.classList.contains('group-data-[open=false]/about:line-clamp-2')
    );
    expect(clamped).toHaveLength(
      SITE.bio.slice(1).filter((b) => typeof b === 'string').length
    );
    clamped.forEach((p) =>
      expect(p).toHaveClass(
        'max-[961px]:group-data-[open=false]/about:line-clamp-3'
      )
    );
    container
      .querySelectorAll('li')
      .forEach((li) =>
        expect(li).toHaveClass('group-data-[open=false]/about:line-clamp-1')
      );
    expect(screen.getByRole('button', { name: 'Read more' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('expands on Read more, and on Show less collapses and returns to the section top', async () => {
    const { container } = render(<About />);
    const root = container.firstElementChild!;
    fireEvent.click(screen.getByRole('button', { name: 'Read more' }));
    expect(root).toHaveAttribute('data-open', 'true');
    expect(scrollIntoView).not.toHaveBeenCalled();

    const section = document.createElement('section');
    section.id = 'about';
    document.body.append(section);
    fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(root).toHaveAttribute('data-open', 'false');
    await waitFor(() =>
      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      })
    );
    section.remove();
  });

  it('draws a flag for each place in the lead, hidden from screen readers', () => {
    const { container } = render(<About />);
    const lead = container.querySelector('p')!;
    const flags = [...lead.querySelectorAll('[data-flag]')];
    expect(flags.map((f) => f.getAttribute('data-flag'))).toEqual([
      'kr',
      'my',
      'hk',
    ]);
    flags.forEach((flag) => {
      expect(flag).toHaveAttribute('aria-hidden', 'true');
      expect(flag.querySelector('svg')).not.toBeNull();
    });
    expect(lead.textContent).toBe(plain(SITE.bio[0] as string));
  });

  it('links PALO IT and Gen-e2 out in a new tab, and Knowbi to its row below', () => {
    render(<About />);
    const palo = screen.getByRole('link', { name: 'PALO IT' });
    expect(palo).toHaveAttribute('href', 'https://www.palo-it.com/en/');
    expect(palo).toHaveAttribute('target', '_blank');
    const gen = screen.getByRole('link', { name: 'Gen-e2 methodology' });
    expect(gen).toHaveAttribute(
      'href',
      'https://www.palo-it.com/en/services/gen-e2'
    );
    expect(gen).toHaveAttribute('rel', 'noopener noreferrer');
    const knowbi = screen.getByRole('link', { name: 'Knowbi' });
    expect(knowbi).toHaveAttribute('href', '#project-pocket-chiro');
    expect(knowbi).not.toHaveAttribute('target');
  });
});

describe('inline', () => {
  it('draws each mark and leaves plain text alone', () => {
    const { container } = render(
      <p>{inline('Plain **bold** ==topic== [here](#x) {hk} end')}</p>
    );
    expect(container.querySelector('strong')).toHaveTextContent('bold');
    expect(container.querySelector('span.text-ink')).toHaveTextContent('topic');
    expect(container.querySelector('a')).toHaveAttribute('href', '#x');
    expect(container.querySelector('[data-flag="hk"]')).not.toBeNull();
    expect(container.textContent).toBe('Plain bold topic here  end');
  });
});
