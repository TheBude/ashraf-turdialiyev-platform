'use client';

import React from 'react';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import ContentManager, { FieldDef } from './ContentManager';
import { adminCopy } from './adminCopy';

const parseTags = (raw: string): string => {
  try {
    const a = JSON.parse(raw);
    return Array.isArray(a) ? a.join(', ') : '';
  } catch {
    return '';
  }
};

export default function ResearchManager({ items }: { items: any[] }) {
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);
  const f = c.research.fields;

  const fields: FieldDef[] = [
    { key: 'title', label: f.title, type: 'text', required: true },
    { key: 'authors', label: f.authors, type: 'text', required: true },
    { key: 'journal', label: f.journal, type: 'text', required: true },
    { key: 'year', label: f.year, type: 'number', required: true },
    { key: 'doi', label: f.doi, type: 'text' },
    { key: 'abstract', label: f.abstract, type: 'textarea', required: true, rows: 6 },
    { key: 'tags', label: f.tags, type: 'text' },
    { key: 'pdfUrl', label: f.pdfUrl, type: 'file', accept: 'application/pdf' },
    { key: 'link', label: f.link, type: 'file', accept: 'application/pdf' },
  ];

  return (
    <ContentManager
      title={c.research.title}
      hint={c.research.hint}
      endpoint="/api/publications"
      uploadCategory="PUBLICATION"
      items={items}
      fields={fields}
      emptyForm={{ title: '', authors: 'Ashraf Turdialiyev', journal: '', year: new Date().getFullYear(), doi: '', abstract: '', tags: '', pdfUrl: '', link: '' }}
      toForm={(i) => ({ ...i, doi: i.doi || '', pdfUrl: i.pdfUrl || '', link: i.link || '', tags: parseTags(i.tags) })}
      toPayload={(v) => ({
        title: v.title,
        authors: v.authors,
        journal: v.journal,
        year: Number(v.year),
        doi: v.doi || null,
        abstract: v.abstract,
        pdfUrl: v.pdfUrl || null,
        link: v.link || null,
        tags: String(v.tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      })}
      searchText={(i) => `${i.title} ${i.journal} ${i.authors}`}
      renderItem={(i) => ({
        title: i.title,
        meta: `${i.authors} · ${i.journal}`,
        badge: String(i.year),
        thumb: i.pdfUrl && i.pdfUrl.includes('/documents/articles/') ? i.pdfUrl.replace('/documents/articles/', '/documents/thumbs/').replace(/\.pdf$/, '.webp') : null,
        href: i.pdfUrl,
      })}
    />
  );
}
