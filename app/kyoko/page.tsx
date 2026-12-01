import type { Metadata } from 'next';
import '../../styles/kyoko.css';
import { KyokoStage } from '@/components/background/KyokoScene';

export const metadata: Metadata = {
  title: 'kyoko / ascii study',
  description: 'a monochrome ascii portrait study. background visual, nothing to click.',
  robots: { index: false, follow: false, nocache: true },
};

export default function KyokoPage() {
  return <KyokoStage />;
}
