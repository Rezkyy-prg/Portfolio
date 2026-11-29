import type { Metadata } from 'next';
import { WorksPageBody } from '@/components/WorksPageBody';

export const metadata: Metadata = {
  title: 'rez — works',
  description:
    'every build in one index: search by name or stack, filter by web, game, mobile or ui/ux, then open the case study.',
  openGraph: {
    title: 'rez — works',
    description: 'four builds, searchable and filterable by category.',
    type: 'website',
  },
};

export default function WorksPage() {
  return <WorksPageBody />;
}
