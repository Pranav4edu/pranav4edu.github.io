import type { Metadata } from 'next';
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
  title: 'Pranav Kumsi | Embedded Systems & GPU Computing',
  description:
    'Computer engineering graduate student at UT Dallas working on embedded firmware, RISC-V GPU architectures, and edge AI. Explore Pranav Kumsi’s projects and experience.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.svg` },
  openGraph: {
    title: 'Pranav Kumsi | Embedded Systems & GPU Computing',
    description:
      'From firmware and sensing to FP8/LNS research on RISC-V GPUs. Selected projects and engineering experience.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
