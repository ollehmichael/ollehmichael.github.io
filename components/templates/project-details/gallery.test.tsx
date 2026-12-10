import { galleryImages, getProject } from '@/lib/portfolio';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Gallery from './gallery';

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
});
