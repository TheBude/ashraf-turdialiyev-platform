'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Award, Globe, Image as ImageIcon, Inbox, Info } from 'lucide-react';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import { adminCopy } from './adminCopy';

interface Props {
  counts: { publications: number; certificates: number; globe: number; media: number; unread: number };
  recent: { id: string; name: string; subject: string; isRead: boolean; createdAt: string }[];
}

export default function AdminOverviewClient({ counts, recent }: Props) {
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);

  const cards = [
    { href: '/admin/research', label: c.overview.stats.publications, value: counts.publications, icon: BookOpen },
    { href: '/admin/certificates', label: c.overview.stats.certificates, value: counts.certificates, icon: Award },
    { href: '/admin/globe', label: c.overview.stats.globe, value: counts.globe, icon: Globe },
    { href: '/admin/media', label: c.overview.stats.media, value: counts.media, icon: ImageIcon },
    { href: '/admin/messages', label: c.overview.stats.unread, value: counts.unread, icon: Inbox, hot: counts.unread > 0 },
  ];

  return (
    <div className="max-w-6xl space-y-10">
      <div>
        <p className="eyebrow">{c.brand}</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold">{c.overview.title}</h1>
        <p className="mt-3 text-mute">{c.overview.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((k) => {
          const Icon = k.icon;
          return (
            <Link key={k.href} href={k.href} className="panel panel-hover p-5 group">
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${k.hot ? 'text-brass' : 'text-turq'}`} />
                <ArrowUpRight className="w-4 h-4 text-mute group-hover:text-turq transition" />
              </div>
              <div className={`mt-5 font-display text-4xl font-semibold ${k.hot ? 'text-brass' : ''}`}>{k.value}</div>
              <div className="mt-1 text-[11px] uppercase tracking-widest text-mute">{k.label}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <section className="lg:col-span-3 panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold">{c.overview.recent}</h2>
            <Link href="/admin/messages" className="text-xs font-semibold text-turq hover:underline">
              {c.overview.manage} →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-mute py-6">{c.overview.noMessages}</p>
          ) : (
            <ul className="divide-y divide-line/10">
              {recent.map((m) => (
                <li key={m.id} className="py-3 flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${m.isRead ? 'bg-line/20' : 'bg-turq'}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate">{m.subject}</p>
                    <p className="text-xs text-mute truncate">{m.name}</p>
                  </div>
                  <span className="text-[11px] font-mono text-mute shrink-0">{new Date(m.createdAt).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="lg:col-span-2 panel p-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-4 h-4 text-turq" />
            <h2 className="font-display text-lg font-semibold">{c.overview.whereTitle}</h2>
          </div>
          <ul className="space-y-4">
            {c.overview.where.map(([h, t]) => (
              <li key={h}>
                <p className="text-sm font-semibold">{h}</p>
                <p className="mt-1 text-xs text-mute leading-relaxed">{t}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
