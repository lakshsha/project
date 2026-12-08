import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { FarmStateProvider } from '@/context/FarmStateContext';
import { AppShell } from '@/components/AppShell';

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Namma Krishi — Karnataka Farm Advisor Demo',
  description:
    'Mobile-first Karnataka farm advisory demo featuring Kolar drip-irrigated tomato and Mandya rainfed ragi profiles, mandi prices, fertilizer and irrigation planning, and Crop Doctor checks.',
  openGraph: {
    title: 'Namma Krishi — Karnataka Farm Advisor Demo',
    description:
      'Mobile-first Karnataka farm advisory demo featuring Kolar drip-irrigated tomato and Mandya rainfed ragi profiles, mandi prices, fertilizer and irrigation planning, and Crop Doctor checks.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f8f9f6',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className="min-h-screen bg-[#f8f9f6] text-[#162019] antialiased">
        <FarmStateProvider>
          <AppShell>{children}</AppShell>
        </FarmStateProvider>
      </body>
    </html>
  );
}
