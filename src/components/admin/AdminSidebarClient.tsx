'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Award, Globe, Image as ImageIcon, Inbox } from 'lucide-react';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import { adminCopy } from './adminCopy';

export default function AdminSidebarClient() {
  const pathname = usePathname() || '';
  const { adminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);

  const items = [
    { href: '/admin', label: c.nav.overview, icon: LayoutDashboard },
    { href: '/admin/research', label: c.nav.research, icon: BookOpen },
    { href: '/admin/certificates', label: c.nav.certificates, icon: Award },
    { href: '/admin/globe', label: c.nav.globe, icon: Globe },
    { href: '/admin/media', label: c.nav.media, icon: ImageIcon },
    { href: '/admin/messages', label: c.nav.messages, icon: Inbox },
  ];

  const active = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));

  return (
    <aside className="w-full md:w-64 shrink-0 md:border-r border-b md:border-b-0 border-line/10 bg-panel/40 p-3 md:p-5 md:sticky md:top-[65px] md:self-start md:h-[calc(100vh-65px)]">
      <nav className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar" aria-label="Admin">
        {items.map((it) => {
          const Icon = it.icon;
          const on = active(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition ${
                on ? 'bg-turq/15 text-turq' : 'text-mute hover:text-fg hover:bg-line/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
