import { AuthProvider } from '@/context/AuthContext';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CreatorIQ.ai',
  description:
    'Stop Guessing. Start Growing. Analyze videos with AI-powered insights and recommendations.',
  metadataBase: new URL('https://creatoriq.ai'),
  openGraph: {
    title: 'CreatorIQ.ai',
    description:
      'Stop Guessing. Start Growing. Analyze videos with AI-powered insights and recommendations.',
    url: 'https://creatoriq.ai', //mock url it is
    siteName: 'CreatorIQ.ai',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CreatorIQ.ai',
    description:
      'Stop Guessing. Start Growing. Analyze videos with AI-powered insights and recommendations.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
