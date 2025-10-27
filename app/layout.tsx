import '@/styles/globals.css';
import type { Metadata } from 'next';
import site from '@/content/site.json';

export const metadata: Metadata = {
  title: site.brandName,
  description: site.slogan,
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: site.brandName,
    description: site.slogan,
    url: 'https://example.com',
    siteName: site.brandName,
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="bg-background text-text-primary">
        {children}
      </body>
    </html>
  );
}