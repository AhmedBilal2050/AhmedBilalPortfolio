import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ahmed Bilal — Senior UX Product Designer',
  description:
    'Ahmed Bilal is a senior UX product designer shaping clear, scalable experiences for complex enterprise products.',
  openGraph: {
    title: 'Ahmed Bilal — Senior UX Product Designer',
    description: 'Enterprise UX, design systems and human-centered product design.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
