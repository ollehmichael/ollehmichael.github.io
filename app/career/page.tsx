import RedirectNotice from '@/components/molecules/redirect-notice';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Career', robots: { index: false } };

export default function CareerMoved() {
  return <RedirectNotice to="/#career" what="career timeline" />;
}
