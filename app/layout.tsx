import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Workspace Shell',
  description: 'Initial repository shell prepared for pushing to GitHub and unpacking grok-workspace-5-fixed.zip.',
  openGraph: {
    title: 'Workspace Shell',
    description: 'Initial repository shell prepared for pushing to GitHub and unpacking grok-workspace-5-fixed.zip.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workspace Shell',
    description: 'Initial repository shell prepared for pushing to GitHub and unpacking grok-workspace-5-fixed.zip.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
