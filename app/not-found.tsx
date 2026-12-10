import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-5 py-24">
      <p className="text-faint font-mono text-xs tracking-[0.12em] uppercase">
        {'404'}
      </p>
      <h1 className="text-ink mt-3 text-3xl font-bold tracking-[-0.03em]">
        {'Page not found'}
      </h1>
      <p className="mt-3">
        <Link className="text-accent font-medium" href="/">
          {'Back to the home page'}
        </Link>
      </p>
    </main>
  );
}
