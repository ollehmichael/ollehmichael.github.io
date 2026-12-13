import { galleryImages, getProject } from '@/lib/portfolio';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Gallery, { ROTATE_MS } from './gallery';

function show(id: string) {
  const project = getProject(id)!;
  const images = galleryImages(project);
  render(<Gallery images={images} title={project.title} />);
  return { project, images };
}

const pressed = () =>
  screen.getAllByRole('button').map((b) => b.getAttribute('aria-pressed'));

describe('Gallery', () => {
  it('links the only screenshot to its file, with no thumbnails', () => {
    const { project, images } = show('cyclops-dashboard');
    const link = screen.getByRole('link', {
      name: `${project.title} screenshot`,
    });
    expect(link).toHaveAttribute('href', images[0].src);
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('swaps the main image from the thumbnails', async () => {
    const user = userEvent.setup();
    const { project, images } = show('portfolio-website-v1');
    const main = screen.getByRole('img', {
      name: `${project.title} screenshot`,
    });
    expect(images).toHaveLength(3);
    expect(pressed()).toEqual(['true', 'false', 'false']);

    await user.click(screen.getByRole('button', { name: 'Show screenshot 3' }));

    expect(pressed()).toEqual(['false', 'false', 'true']);
    expect(main).toHaveAttribute('src', images[2].src);
    expect(screen.getByRole('link')).toHaveAttribute('href', images[2].src);
  });

  describe('rotation', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });

    const tick = () => act(() => vi.advanceTimersByTime(ROTATE_MS));

    it('moves to the next screenshot on its own, wrapping at the end', () => {
      show('portfolio-website-v1');
      tick();
      expect(pressed()).toEqual(['false', 'true', 'false']);
      tick();
      tick();
      expect(pressed()).toEqual(['true', 'false', 'false']);
    });

    it('stops once a thumbnail is clicked', () => {
      show('portfolio-website-v1');
      fireEvent.click(
        screen.getByRole('button', { name: 'Show screenshot 2' })
      );
      tick();
      tick();
      expect(pressed()).toEqual(['false', 'true', 'false']);
    });

    it('stays still for a reader who asks for reduced motion', () => {
      vi.stubGlobal(
        'matchMedia',
        vi.fn(() => ({ matches: true }))
      );
      show('portfolio-website-v1');
      tick();
      expect(pressed()).toEqual(['true', 'false', 'false']);
    });

    it('rotates when the reader has not asked for reduced motion', () => {
      vi.stubGlobal(
        'matchMedia',
        vi.fn(() => ({ matches: false }))
      );
      show('portfolio-website-v1');
      tick();
      expect(pressed()).toEqual(['false', 'true', 'false']);
    });
  });
});
