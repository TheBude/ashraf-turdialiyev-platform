'use client';

import React from 'react';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import ContentManager, { FieldDef } from './ContentManager';
import { adminCopy } from './adminCopy';

const KINDS = ['LANGUAGE', 'OLYMPIAD', 'COMPETITION', 'COURSE', 'PUBLICATION', 'DOCUMENT', 'ACADEMIC'] as const;

export default function CertificatesManager({ items }: { items: any[] }) {
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);
  const f = c.certificates.fields;
  const kinds = c.certificates.kinds as Record<string, string>;

  const fields: FieldDef[] = [
    { key: 'title', label: f.title, type: 'text', required: true },
    { key: 'titleUz', label: f.titleUz, type: 'text' },
    { key: 'titleRu', label: f.titleRu, type: 'text' },
    { key: 'titleTr', label: f.titleTr, type: 'text' },
    { key: 'issuer', label: f.issuer, type: 'text', required: true },
    { key: 'issueDate', label: f.issueDate, type: 'date' },
    { key: 'category', label: f.category, type: 'select', options: KINDS.map((k) => ({ value: k, label: kinds[k] })) },
    { key: 'imageUrl', label: f.imageUrl, type: 'file', accept: 'image/*', required: true },
    { key: 'credentialUrl', label: f.credentialUrl, type: 'file', accept: 'application/pdf' },
    { key: 'credentialId', label: f.credentialId, type: 'text' },
    { key: 'order', label: f.order, type: 'number' },
  ];

  return (
    <ContentManager
      title={c.certificates.title}
      hint={c.certificates.hint}
      endpoint="/api/certificates"
      uploadCategory="CERTIFICATE"
      items={items}
      fields={fields}
      emptyForm={{ title: '', titleUz: '', titleRu: '', titleTr: '', issuer: '', issueDate: '', category: 'COMPETITION', imageUrl: '', credentialUrl: '', credentialId: '', order: 50 }}
      toForm={(i) => ({
        ...i,
        titleUz: i.titleUz || '',
        titleRu: i.titleRu || '',
        titleTr: i.titleTr || '',
        credentialUrl: i.credentialUrl || '',
        credentialId: i.credentialId || '',
        issueDate: i.issueDate ? String(i.issueDate).slice(0, 10) : '',
      })}
      toPayload={(v) => ({
        title: v.title,
        titleUz: v.titleUz || null,
        titleRu: v.titleRu || null,
        titleTr: v.titleTr || null,
        issuer: v.issuer,
        issueDate: v.issueDate || null,
        category: v.category,
        imageUrl: v.imageUrl,
        credentialUrl: v.credentialUrl || null,
        credentialId: v.credentialId || null,
        order: Number(v.order) || 0,
      })}
      searchText={(i) => `${i.title} ${i.titleUz || ''} ${i.issuer}`}
      renderItem={(i) => ({
        title: i.titleUz || i.title,
        meta: `${i.issuer} · ${new Date(i.issueDate).getFullYear()}`,
        badge: kinds[i.category] || i.category,
        thumb: i.imageUrl,
        href: i.credentialUrl,
      })}
    />
  );
}
