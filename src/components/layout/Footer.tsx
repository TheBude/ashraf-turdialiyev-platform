'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FREETOUR_URL, ORCID, ORCID_URL, UI, pick } from '@/content/profile';

export default function Footer() {
  const { lang } = useLanguage();

  const links = [
    { href: `/${lang}/about`, label: pick(UI.nav.about, lang) },
    { href: `/${lang}/certificates`, label: pick(UI.nav.achievements, lang) },
    { href: `/${lang}/experience`, label: pick(UI.nav.experience, lang) },
    { href: `/${lang}/research`, label: pick(UI.nav.research, lang) },
    { href: `/${lang}/travels`, label: pick(UI.nav.travel, lang) },
    { href: `/${lang}/globe`, label: pick(UI.nav.globe, lang) },
  ];

  return (
    <footer className="relative border-t border-line/10 mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <p className="eyebrow mb-4">{pick(UI.sections.contact, lang)}</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.05]">
              {pick(UI.labels.contactCta, lang)}
            </h2>
            <Link href={`/${lang}/contact`} className="btn-solid mt-8">
              {pick(UI.labels.writeMe, lang)} <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Menu</p>
            <ul className="space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-mute hover:text-turq transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Links</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={ORCID_URL} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-turq transition-colors inline-flex items-center gap-1.5">
                  ORCID {ORCID} <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={FREETOUR_URL} target="_blank" rel="noopener noreferrer" className="text-mute hover:text-turq transition-colors inline-flex items-center gap-1.5">
                  freetour.com — Samarkand <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-line/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mute">
          <p>
            &copy; {new Date().getFullYear()} Ashraf Turdialiyev. {pick(UI.labels.rights, lang)}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/admin" className="hover:text-turq transition-colors">
              Admin
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 hover:text-turq transition-colors"
            >
              {pick(UI.labels.backTop, lang)} <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div aria-hidden className="select-none pointer-events-none text-center font-display font-bold leading-none outline-text text-[11.6vw] -mb-[2vw] whitespace-nowrap opacity-60">
        TURDIALIYEV
      </div>
    </footer>
  );
}
