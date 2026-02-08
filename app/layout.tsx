import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Will You Be My Valentine?',
  description: 'A special question for my love',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
