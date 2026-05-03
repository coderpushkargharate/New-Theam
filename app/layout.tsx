import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  title: 'HealingMonk - Healing that Aligns Body, Mind & Lifestyle',
  description: 'Expert-guided online physiotherapy that focuses on understanding your body, reducing pain, and improving movement. Precision Care for Pain-Free Mobility.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
