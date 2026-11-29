'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react';
import { UI, pick } from '@/content/profile';

export default function Hero({ locale }: { locale: string }) {
  const keywords = pick(UI.hero.focus, locale).split(' · ');

  return (
    <section className="relative min-h-[100svh] pt-32 sm:pt-36 overflow-hidden flex flex-col">
      {/* background */}
      <div aria-hidden className="absolute inset-0 lattice opacity-70 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-48 -right-40 w-[60vw] h-[60vw] rounded-full bg-turq/20 blur-[130px]" />
      <div aria-hidden className="absolute bottom-0 -left-40 w-[45vw] h-[45vw] rounded-full bg-brass/15 blur-[130px]" />

      <div className="relative flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center pb-16">
        {/* LEFT */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-turq pulse-ring" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-turq" />
            </span>
            <span className="eyebrow">{pick(UI.hero.eyebrow, locale)}</span>
          </motion.div>

          <h1 className="font-display font-bold leading-[0.92] tracking-tight text-[clamp(2.2rem,6.4vw,5.4rem)]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Ashraf
            </motion.span>
            <motion.span
              className="block outline-text"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              Turdialiyev
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 font-display text-xl sm:text-2xl font-medium text-fg"
          >
            {pick(UI.hero.role, locale)}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-3 max-w-xl text-sm sm:text-base text-mute leading-relaxed"
          >
            {pick(UI.hero.focus, locale)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href={`/${locale}/certificates`} className="btn-solid">
              {pick(UI.hero.ctaPrimary, locale)} <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link href={`/${locale}/globe`} className="btn-outline">
              <Globe2 className="w-4 h-4 text-turq" /> {pick(UI.hero.ctaSecondary, locale)}
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 order-1 lg:order-2 relative mx-auto w-full max-w-[380px] lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full">
            {/* rotating ring text */}
            <svg viewBox="0 0 200 200" className="absolute -inset-[12%] w-[124%] h-[124%] spin-slow text-fg/50" aria-hidden>
              <defs>
                <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text fontSize="7.2" letterSpacing="3.4" fill="currentColor" className="font-mono uppercase">
                <textPath href="#ring">{keywords.join('  ✦  ') + '  ✦  '}</textPath>
              </text>
            </svg>

            {/* arch frame */}
            <div className="absolute inset-[6%] rounded-t-full rounded-b-[2.2rem] overflow-hidden border border-line/15 bg-panel2 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
              <img
                src="/images/profile/portrait-lab.webp"
                alt="Ashraf Turdialiyev"
                className="w-full h-full object-cover object-top"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </div>

            {/* floating chips */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[-4%] top-[22%] bg-panel/90 backdrop-blur-xl border border-line/10 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="font-display text-2xl font-semibold text-turq leading-none">6.5</div>
              <div className="text-[10px] uppercase tracking-widest text-mute mt-1">IELTS · B2</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-[-3%] bottom-[26%] bg-panel/90 backdrop-blur-xl border border-line/10 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="font-display text-2xl font-semibold text-brass leading-none">15+</div>
              <div className="text-[10px] uppercase tracking-widest text-mute mt-1">{pick(UI.labels.articles, locale)}</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* NOW card + scroll cue */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-line/10 pt-6">
          <div className="flex items-start gap-4">
            <span className="chip !text-turq !border-turq/40 shrink-0">{pick(UI.hero.now, locale)}</span>
            <p className="text-sm text-fg/90 max-w-xl leading-snug">{pick(UI.hero.nowText, locale)}</p>
          </div>
          <a href="#about" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mute hover:text-turq transition">
            {pick(UI.hero.scroll, locale)} <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
