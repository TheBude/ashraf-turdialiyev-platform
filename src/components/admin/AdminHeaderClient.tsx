'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { useAdminLanguage } from '@/context/AdminLanguageContext';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import AdminLogoutButton from './AdminLogoutButton';
import { adminCopy } from './adminCopy';

export default function AdminHeaderClient({ admin }: { admin: { name: string; email: string } | null }) {
  const { adminLang, setAdminLang } = useAdminLanguage();
  const c = adminCopy(adminLang);
  if (!admin) return null;

  return (
    <header className="sticky top-0 z-40 bg-ink/85 backdrop-blur-xl border-b border-line/10 px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
      <Link href="/admin" className="flex items-center gap-3 group min-w-0">
        <span className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-turq/60 shrink-0">
          <img src="/images/ashraf-turdialiyev-avatar.jpg" alt="" className="w-full h-full object-cover" />
        </span>
        <span className="leading-tight min-w-0">
          <span className="block font-display text-[13px] font-semibold truncate">Ashraf Turdialiyev</span>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-mute">{c.brand}</span>
        </span>
      </Link>

      <div className="flex items-center gap-2 sm:gap-3">
        <a
          href={`/${adminLang}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex btn-outline !py-2 !px-4 !text-xs"
        >
          {c.viewSite} <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <ThemeSwitcher compact />
        <div className="flex items-center p-1 rounded-full border border-line/15">
          {(['uz', 'en'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setAdminLang(l)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase transition ${
                adminLang === l ? 'bg-turq text-ink' : 'text-mute hover:text-fg'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <AdminLogoutButton />
      </div>
    </header>
  );
}
