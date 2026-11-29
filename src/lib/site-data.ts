import prisma from '@/lib/prisma';
import { ARTICLES, AWARDS, PUBLICATION_AWARDS, pick } from '@/content/profile';

export interface AwardView {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: number;
  kind: string;
  thumb: string;
  pdf?: string;
  featured?: boolean;
}

export interface PubView {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string | null;
  abstract: string;
  tags: string[];
  pdf?: string | null;
  cert?: string | null;
  thumb?: string | null;
}

const DATE_LOCALE: Record<string, string> = { uz: 'uz-UZ', en: 'en-GB', ru: 'ru-RU', tr: 'tr-TR' };

/** A date stored as 1 January means "only the year is known" and is shown as a year. */
function fmt(d: Date, locale: string) {
  if (d.getUTCMonth() === 0 && d.getUTCDate() === 1) return String(d.getUTCFullYear());
  try {
    return d.toLocaleDateString(DATE_LOCALE[locale] || 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

const localized = (row: any, field: string, locale: string): string => {
  const sfx: Record<string, string> = { uz: 'Uz', ru: 'Ru', tr: 'Tr', en: '' };
  return row[field + (sfx[locale] ?? '')] || row[field] || '';
};

export async function getAwards(locale: string): Promise<AwardView[]> {
  try {
    const rows = await prisma.certificate.findMany({ orderBy: [{ order: 'asc' }, { issueDate: 'desc' }] });
    if (rows.length) {
      return rows.map((r) => ({
        id: r.id,
        title: localized(r, 'title', locale),
        issuer: r.issuer,
        date: fmt(r.issueDate, locale),
        year: r.issueDate.getFullYear(),
        kind: ['LANGUAGE', 'OLYMPIAD', 'COMPETITION', 'COURSE', 'PUBLICATION', 'DOCUMENT'].includes(r.category) ? r.category : 'OTHER',
        thumb: r.imageUrl,
        pdf: r.credentialUrl || undefined,
        featured: r.order === 1,
      }));
    }
  } catch (e) {
    console.error('getAwards failed, using static content', e);
  }
  return [...AWARDS, ...PUBLICATION_AWARDS].map((a) => ({
    id: a.id,
    title: pick(a.title, locale),
    issuer: pick(a.issuer, locale),
    date: pick(a.date, locale),
    year: a.year,
    kind: a.kind,
    thumb: a.thumb,
    pdf: a.pdf,
    featured: a.featured,
  }));
}

export async function getPublications(): Promise<PubView[]> {
  const thumbFor = (pdf?: string | null) =>
    pdf && pdf.includes('/documents/articles/') ? pdf.replace('/documents/articles/', '/documents/thumbs/').replace(/\.pdf$/, '.webp') : null;
  try {
    const rows = await prisma.publication.findMany({ orderBy: [{ year: 'desc' }, { createdAt: 'asc' }] });
    if (rows.length) {
      return rows.map((r) => {
        let tags: string[] = [];
        try {
          tags = JSON.parse(r.tags);
        } catch {}
        return {
          id: r.id,
          title: r.title,
          authors: r.authors,
          journal: r.journal,
          year: r.year,
          doi: r.doi,
          abstract: r.abstract,
          tags,
          pdf: r.pdfUrl,
          cert: r.link,
          thumb: thumbFor(r.pdfUrl),
        };
      });
    }
  } catch (e) {
    console.error('getPublications failed, using static content', e);
  }
  return ARTICLES.map((a) => ({
    id: a.id,
    title: a.title,
    authors: `Ashraf Turdialiyev, ${a.coAuthors}`,
    journal: a.journal,
    year: a.year,
    doi: a.doi ? `https://doi.org/${a.doi}` : null,
    abstract: '',
    tags: [],
    pdf: a.pdf,
    cert: a.certificate,
    thumb: a.thumb,
  }));
}
