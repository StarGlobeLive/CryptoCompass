import type { Metadata } from 'next';
import { Manrope, Oswald } from 'next/font/google';
import './globals.css';
import { siteUrl } from '@/lib/site-url';

const display = Oswald({ subsets: ['latin'], variable: '--font-oswald', weight: ['500', '600'] });
const sans = Manrope({ subsets: ['latin'], variable: '--font-manrope', weight: ['400', '500', '600', '700'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'CryptoCompass', template: '%s · CryptoCompass' },
  description: 'Europe-first explanations of crypto rules, written for people who hold bitcoin.',
  applicationName: 'CryptoCompass',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
