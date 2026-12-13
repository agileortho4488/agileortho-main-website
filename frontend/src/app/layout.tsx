import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import { SITE_URL, site, OG } from '@/content/site';
import { Header, Footer } from '@/components/SiteChrome';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | Medical devices for hospitals and labs in Telangana`, template: `%s | ${site.name}` },
  description: 'Agile Healthcare supplies medical devices to hospitals and labs in Telangana, from Hyderabad, since 2020.',
  applicationName: site.name,
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }], apple: '/apple-icon.png' },
  openGraph: OG,
  twitter: { card: 'summary_large_image' },
  verification: { google: 'MXXC41JFLG' },
};

export const viewport: Viewport = { themeColor: '#0B0A0A' };

const GA_ID = 'G-2ET2JES71R';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        {/* Google Analytics 4 (founder 13-Dec-2026): visits and sources. Sets cookies; the privacy page says so. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Vercel Speed Insights: real visitors' page speed, no cookies. Add /_vercel/insights/script.js once Web Analytics is switched on. */}
        <script defer src="/_vercel/speed-insights/script.js" />
        {/* Cloudflare Web Analytics (free, no cookies): visitors, pages, referrers. The beacon token is public by design. */}
        <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "887f5e2b18d6466f9ee93e753272f1ad"}' />
      </body>
    </html>
  );
}
