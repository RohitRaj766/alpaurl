import type { Metadata } from 'next';
import { Bai_Jamjuree, Rubik } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const baiJamjuree = Bai_Jamjuree({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-bai-jamjuree',
});

const rubik = Rubik({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-rubik',
});

export const metadata: Metadata = {
  title: 'AlpaURL — Enterprise URL Management Platform',
  description: 'Scalable, high-performance SaaS URL Shortener and Real-time Analytics platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${baiJamjuree.variable} ${rubik.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-[#0b0f19] text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
