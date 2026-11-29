import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SettingsProvider } from '@/lib/settings';
import { SettingsPanel } from '@/components/Settings';

export const metadata: Metadata = {
  title: 'Portfolio Muhammad Rezky Maulana',
  description:
    'portfolio of rez: monochrome, square-cornered interfaces built with next.js, gsap and one scroll engine. works, notes, words and a dino.',
  applicationName: 'rez',
  authors: [{ name: 'Rez' }],
  keywords: ['web developer', 'game developer', 'portfolio', 'monochrome', 'next.js', 'gsap'],
  openGraph: {
    title: 'Portfolio Muhammad Rezky Maulana',
    description:
      'built with purpose. designed with clarity. made to work.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/jbm-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/jbm-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/nerd-symbols.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <SettingsProvider>
          {children}
          <SettingsPanel />
        </SettingsProvider>
      </body>
    </html>
  );
}
