import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IMDB Sentiment Analyzer',
  description: 'AI-powered sentiment analysis for IMDB movie reviews. Predict whether a review is positive or negative using machine learning.',
  keywords: ['sentiment analysis', 'IMDB', 'movie reviews', 'machine learning', 'AI'],
  authors: [{ name: 'Say No More Code' }],
  openGraph: {
    title: 'IMDB Sentiment Analyzer',
    description: 'Analyze the sentiment of any movie review with our AI-powered tool',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
