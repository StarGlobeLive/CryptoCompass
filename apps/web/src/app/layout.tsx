import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Space_Grotesk, Unbounded } from 'next/font/google';
import './globals.css';
import { siteUrl } from '@/lib/site-url';

const display = Unbounded({ subsets: ['latin'], variable: '--font-unbounded', weight: ['500', '700', '800'], display: 'swap' });
const sans = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', weight: ['400', '500', '600', '700'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jbmono', weight: ['400', '500', '700'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'CryptoCompass — Crypto regulation, decoded', template: '%s · CryptoCompass' },
  description: 'MiCA, DAC8, tax and self-custody across 32 European jurisdictions, read from official sources and scored. Bitcoin first.',
  applicationName: 'CryptoCompass',
};

export const viewport: Viewport = { themeColor: '#040303', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
