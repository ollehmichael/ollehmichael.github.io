import { SITE } from '@/lib/site';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

// Google's build of Geist, as the approved prototype loads it: the npm `geist` build sets about 1.5% wider.
// Characters outside the latin subset (→ ↗) fall back to the system font, as the prototype's do.
// next/font reads its options statically, so each call spells them out.
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
});
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.line,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
