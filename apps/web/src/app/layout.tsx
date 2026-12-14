import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { siteUrl } from '@/lib/site-url';

const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display-face', weight: ['500', '600', '700'], display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-body-face', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jbmono', weight: ['400', '500', '700'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'CryptoCompass — Crypto regulation, decoded', template: '%s · CryptoCompass' },
  description: 'MiCA, DAC8, tax and self-custody across 41 jurisdictions in Europe and beyond, read from official sources and scored. Bitcoin first.',
  applicationName: 'CryptoCompass',
  alternates: { types: { 'application/atom+xml': [{ url: '/feed.xml', title: 'CryptoCompass changes' }] } },
};

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
