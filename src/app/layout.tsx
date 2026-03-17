import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kennzeichen-Erkennung',
  description: 'AI-powered barrier-free parking',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
