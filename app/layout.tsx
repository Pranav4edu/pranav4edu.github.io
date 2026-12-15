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
    'Pranav Kumsi, a computer engineering graduate student at UT Dallas, works on bare-metal STM32 firmware, PCB design and bring-up, sensor integration, and low-precision RISC-V GPU research.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.svg` },
  openGraph: {
    title: 'Pranav Kumsi | Embedded Systems & GPU Computing',
    description:
      'Bare-metal C, custom PCB bring-up, hands-on hardware debugging, and FP8/LNS software research. Explore Pranav Kumsi’s projects and experience.',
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
