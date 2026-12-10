import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import type { ImgHTMLAttributes } from 'react';
import { afterEach, vi } from 'vitest';

afterEach(() => cleanup());

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string | { src: string };
  alt: string;
};

// next/image renders a plain <img> in tests; the static export serves images unoptimised anyway.
vi.mock('next/image', () => ({
  default: ({ src, alt, ...rest }: ImageProps) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === 'string' ? src : src.src} alt={alt} {...rest} />
  ),
}));

// next/font/google only resolves inside a Next build.
vi.mock('next/font/google', () => ({
  Geist: () => ({ variable: 'font-geist-sans', className: 'geist-sans' }),
  Geist_Mono: () => ({ variable: 'font-geist-mono', className: 'geist-mono' }),
}));

/** jsdom has no IntersectionObserver; tests drive this one through `instances`. */
export class TestIntersectionObserver {
  static instances: TestIntersectionObserver[] = [];
  readonly callback: IntersectionObserverCallback;
  readonly options: IntersectionObserverInit | undefined;
  readonly targets: Element[] = [];
  observe = vi.fn((el: Element) => {
    this.targets.push(el);
  });
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn(() => []);

  constructor(
    callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit
  ) {
    this.callback = callback;
    this.options = options;
    TestIntersectionObserver.instances.push(this);
  }

  /** Fire the callback as if `el` crossed into view (or out of it). */
  trigger(el: Element, isIntersecting: boolean) {
    this.callback(
      [{ target: el, isIntersecting } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    );
  }
}

vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
afterEach(() => {
  TestIntersectionObserver.instances = [];
});
