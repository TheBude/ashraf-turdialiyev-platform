import prisma from '@/lib/prisma';
import { COUNTRIES, pick } from '@/content/profile';
import type { GlobeLocationItem } from '@/components/globe/EarthGlobe3D';

/** Published globe pins from the database, falling back to the static list of 8 countries. */
export async function getGlobeLocations(): Promise<GlobeLocationItem[]> {
  try {
    const rows = await prisma.globeLocation.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ order: 'asc' }],
    });
    if (rows.length) {
      return rows.map((l) => ({
        id: l.id,
        title: l.title,
        titleUz: l.titleUz,
        titleRu: l.titleRu,
        titleTr: l.titleTr,
        country: l.country,
        countryCode: l.countryCode,
        city: l.city,
        latitude: l.latitude,
        longitude: l.longitude,
        visitDate: l.visitDate.toISOString(),
        description: l.description,
        descriptionUz: l.descriptionUz,
        descriptionRu: l.descriptionRu,
        descriptionTr: l.descriptionTr,
        story: l.story,
        category: l.category,
        coverImage: l.coverImage,
        photos: l.photos,
        featured: l.featured,
      }));
    }
  } catch (e) {
    console.error('getGlobeLocations failed, using static countries', e);
  }
  return COUNTRIES.map((c, i) => ({
    id: c.code,
    title: pick(c.name, 'en'),
    titleUz: pick(c.name, 'uz'),
    titleRu: pick(c.name, 'ru'),
    titleTr: pick(c.name, 'tr'),
    country: pick(c.name, 'en'),
    countryCode: c.code,
    city: c.city || null,
    latitude: c.lat,
    longitude: c.lng,
    visitDate: '2025-01-01',
    description: c.note ? pick(c.note, 'en') : '',
    descriptionUz: c.note ? pick(c.note, 'uz') : '',
    descriptionRu: c.note ? pick(c.note, 'ru') : '',
    descriptionTr: c.note ? pick(c.note, 'tr') : '',
    category: 'CULTURAL',
    coverImage: c.photo || null,
    photos: c.photo ? [c.photo] : [],
    featured: i < 3,
  }));
}
