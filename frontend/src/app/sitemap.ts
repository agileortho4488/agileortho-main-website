import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { departments } from '@/content/departments';
import { devicePages, devices, updatedOf, LAUNCHED } from '@/content/devices';

export const dynamic = 'force-static';

// A fixed content date, not the build time (a date that moves on every build teaches search engines to ignore it).
// Change it when the page content changes.
// Each device page carries its own date; a department page takes its newest device; the rest keep the launch date.
const UPDATED = LAUNCHED;
const newest = (list: typeof devices) => list.map(updatedOf).sort().at(-1) ?? UPDATED;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, string][] = [
    ...['/', '/how-we-deliver', '/about', '/contact', '/privacy', '/terms'].map(p => [p, UPDATED] as [string, string]),
    ['/devices', newest(devices)],
    ...departments.map(d => [`/departments/${d.slug}`, newest(devices.filter(x => x.department === d.slug))] as [string, string]),
    ...devicePages.map(d => [`/devices/${d.slug}`, updatedOf(d)] as [string, string]),
  ];
  return pages.map(([p, date]) => ({ url: p === '/' ? SITE_URL : `${SITE_URL}${p}`, lastModified: date }));
}
