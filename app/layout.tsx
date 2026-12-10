import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const title = 'lysbth — grafisch ontwerper, Rotterdam';
const description =
  'Ik ben Lysbeth, grafisch ontwerper in Rotterdam. Ik werk aan huisstijlen, websites en alles wat daarbij hoort, online en in print.';

export const metadata: Metadata = {
  metadataBase: new URL('https://lysbth.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title, description, images: ['/work/c0ad90dadb8d872d9653e94fd9e49638.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fbfbf9',
};

/* Without JavaScript: show the page anyway. */
const noScriptCss = '<style>.portfolio-root{opacity:1!important}</style>';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cutive+Mono&family=Inter+Tight:wght@400;600;700&display=swap"
        />
      </head>
      <body>
        <noscript dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
