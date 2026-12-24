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
/**
 * Google's script loads after the page has (or on the first tap), so it does not slow the page down. Calls made before that wait in dataLayer.
 * Every tap on a WhatsApp or phone link sends whatsapp_tap or call_tap; Analytics adds the page address by itself.
 */
const GA = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');
(function(){var on=0;function load(){if(on)return;on=1;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);}
addEventListener('load',function(){window.requestIdleCallback?requestIdleCallback(load,{timeout:3000}):setTimeout(load,1500);});
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
var n=h.indexOf('https://wa.me/')===0?'whatsapp_tap':h.indexOf('tel:')===0?'call_tap':'';if(!n)return;gtag('event',n);load();},true);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        {/* Google Analytics 4 (founder 13-Dec-2026): visits, sources, WhatsApp and call taps. Sets cookies; the privacy page says so. */}
        <script dangerouslySetInnerHTML={{ __html: GA }} />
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
