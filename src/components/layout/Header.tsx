'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import { UI, pick } from '@/content/profile';
import type { Language } from '@/lib/translations';

const languageOptions: { code: Language; label: string }[] = [
  { code: 'uz', label: 'O‘zbek' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'tr', label: 'Türkçe' },
];

export default function Header() {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname() || '';
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const items = [
    { href: `/${lang}/about`, label: pick(UI.nav.about, lang) },
    { href: `/${lang}/certificates`, label: pick(UI.nav.achievements, lang) },
    { href: `/${lang}/experience`, label: pick(UI.nav.experience, lang) },
    { href: `/${lang}/research`, label: pick(UI.nav.research, lang) },
    { href: `/${lang}/travels`, label: pick(UI.nav.travel, lang) },
    { href: `/${lang}/globe`, label: pick(UI.nav.globe, lang), badge: '3D' },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-3 rounded-full border px-3 sm:px-4 py-2 transition-all duration-300 ${
              scrolled
                ? 'bg-ink/80 backdrop-blur-xl border-line/10 shadow-[0_10px_40px_-20px_rgba(0,0,0,.5)]'
                : 'bg-transparent border-transparent'
            }`}
          >
            {/* Brand */}
            <Link href={`/${lang}`} className="flex items-center gap-3 shrink-0 group">
              <span className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-turq/60 group-hover:ring-turq transition">
                <img
                  src="/images/ashraf-turdialiyev-avatar.jpg"
                  alt="Ashraf Turdialiyev"
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="hidden sm:block leading-tight">
                <span className="block font-display text-[13px] font-semibold tracking-tight">
                  Ashraf Turdialiyev
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-mute">
                  Finance · Research
                </span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
              {items.map((it) => (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`relative px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                    isActive(it.href) ? 'text-turq' : 'text-mute hover:text-fg'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {it.label}
                    {it.badge && (
                      <span className="text-[9px] font-mono px-1.5 py-px rounded bg-turq/15 text-turq">
                        {it.badge}
                      </span>
                    )}
                  </span>
                  {isActive(it.href) && (
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-turq" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <ThemeSwitcher compact />
              <div className="relative" ref={langRef}>
                <button
                  onClick={() => setLangOpen((v) => !v)}
                  className="flex items-center gap-1.5 h-9 px-3 rounded-full border border-line/15 text-[11px] font-bold uppercase tracking-wider hover:border-turq transition"
                  aria-haspopup="listbox"
                  aria-expanded={langOpen}
                >
                  {lang}
                  <ChevronDown className="w-3 h-3 text-mute" />
                </button>
                {langOpen && (
                  <div className="absolute right-0 mt-2 w-36 rounded-2xl bg-panel border border-line/10 p-1.5 shadow-2xl">
                    {languageOptions.map((o) => (
                      <button
                        key={o.code}
                        onClick={() => {
                          setLang(o.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                          lang === o.code ? 'bg-turq/15 text-turq' : 'hover:bg-line/5'
                        }`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <Link
                href={`/${lang}/contact`}
                className="hidden sm:inline-flex btn-solid !py-2 !px-4 !text-xs"
              >
                {pick(UI.nav.contact, lang)}
              </Link>
              <button
                className="lg:hidden w-10 h-10 rounded-full border border-line/15 flex items-center justify-center"
                onClick={() => setOpen(true)}
                aria-label="Menu"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink lattice"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-sm font-semibold">Ashraf Turdialiyev</span>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-full border border-line/15 flex items-center justify-center"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="px-6 pt-6 flex flex-col">
              {[{ href: `/${lang}`, label: pick(UI.nav.home, lang) }, ...items, { href: `/${lang}/contact`, label: pick(UI.nav.contact, lang) }].map(
                (it, i) => (
                  <motion.div
                    key={it.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                  >
                    <Link
                      href={it.href}
                      className={`flex items-baseline gap-4 py-3.5 border-b border-line/10 font-display text-2xl font-medium ${
                        isActive(it.href) ? 'text-turq' : ''
                      }`}
                    >
                      <span className="text-[11px] font-mono text-mute">0{i + 1}</span>
                      {it.label}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
