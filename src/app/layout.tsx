import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SplitVibe - Split expenses. Not friendships.',
  description: 'Functional expense sharing app + interactive cybersecurity learning platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-sv-dark text-sv-text antialiased">
        {children}
      </body>
    </html>
  );
}
