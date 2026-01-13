import type { Metadata } from 'next';
import './../styles/globals.css';

export const metadata: Metadata = {
  title: 'The Torq King',
  description: 'Industrial torque calculator for bolting applications',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
