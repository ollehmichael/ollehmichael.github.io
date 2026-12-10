import RedirectNotice from '@/components/molecules/redirect-notice';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio',
  robots: { index: false },
};

export default function ProjectsMoved() {
  return <RedirectNotice to="/#portfolio" what="portfolio" />;
}
