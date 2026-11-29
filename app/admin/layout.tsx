import type { Metadata } from 'next';

// the moderation screen is reachable if you know the address, but never indexed.
export const metadata: Metadata = {
  title: 'rez — guestbook admin',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
