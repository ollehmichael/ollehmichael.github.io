'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';

/** How long each screenshot stays up while the gallery rotates on its own. */
export const ROTATE_MS = 4000;

interface GalleryProps {
  /** At least one screenshot. */
  images: StaticImageData[];
  /** The project's title, for the screenshot's alt text. */
  title: string;
}

/**
 * The screenshots: one large, linked to its file, and a centred row of thumbnails when there are more.
 * It rotates on its own until a thumbnail is clicked, and never for a reader who asks for reduced motion.
 */
export default function Gallery({ images, title }: GalleryProps) {
  const [selected, setSelected] = useState(0);
  const [pinned, setPinned] = useState(false);
  const main = images[selected];

  useEffect(() => {
    if (pinned || images.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(
      () => setSelected((index) => (index + 1) % images.length),
      ROTATE_MS
    );
    return () => window.clearInterval(timer);
  }, [pinned, images.length]);

  return (
    <figure className="mb-[30px]">
      <a
        href={main.src}
        target="_blank"
        rel="noopener noreferrer"
        className="border-line bg-track block overflow-hidden rounded-xl border"
      >
        <Image
          src={main}
          alt={`${title} screenshot`}
          className="block h-auto max-h-[400px] w-full object-contain"
        />
      </a>
      {images.length > 1 && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show screenshot ${index + 1}`}
              aria-pressed={index === selected}
              onClick={() => {
                setSelected(index);
                setPinned(true);
              }}
              className="border-line bg-track hover:border-accent aria-pressed:border-accent aspect-[16/10] w-[84px] cursor-pointer overflow-hidden rounded-lg border opacity-60 transition-[opacity,border-color] duration-200 hover:opacity-100 aria-pressed:opacity-100"
            >
              <Image
                src={image}
                alt=""
                className="block h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
