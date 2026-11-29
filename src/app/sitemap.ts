import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://ashrafturdialiyev.uz').replace(/\/$/, '');
  const locales = ['uz', 'en', 'ru', 'tr'];

  const staticPaths = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: 'about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: 'certificates', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: 'experience', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: 'research', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: 'travels', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: 'globe', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: 'contact', priority: 0.6, changeFrequency: 'yearly' as const },
  ];

  const now = new Date();

  // 1. Static Pages across all locales
  const staticEntries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const item of staticPaths) {
      const url = item.path ? `${baseUrl}/${locale}/${item.path}` : `${baseUrl}/${locale}`;
      staticEntries.push({
        url,
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
      });
    }
  }

  return staticEntries;
}
