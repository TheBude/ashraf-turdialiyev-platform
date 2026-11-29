import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Languages } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import AwardGallery from './AwardGallery';
import { IELTS, LANG_CERTS_TEXT, LANG_CERTS_TITLE, UI, pick } from '@/content/profile';
import { getAwards } from '@/lib/site-data';

const BANDS: { key: 'listening' | 'reading' | 'writing' | 'speaking'; label: string }[] = [
  { key: 'listening', label: 'Listening' },
  { key: 'reading', label: 'Reading' },
  { key: 'writing', label: 'Writing' },
  { key: 'speaking', label: 'Speaking' },
];

export function IeltsCard({ locale }: { locale: string }) {
  return (
    <div className="panel relative overflow-hidden p-7 sm:p-10">
      <div aria-hidden className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-turq/20 blur-[90px]" />
      <div className="relative grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-4">
          <p className="eyebrow">IELTS Academic</p>
          <div className="mt-3 flex items-end gap-3">
            <span className="font-display text-7xl sm:text-8xl font-bold leading-none text-turq">{IELTS.overall.toFixed(1)}</span>
            <span className="mb-2 chip !text-fg">CEFR {IELTS.cefr}</span>
          </div>
          <p className="mt-3 text-xs text-mute font-mono">{pick(IELTS.date, locale)}</p>
        </div>

        <div className="md:col-span-5 space-y-3.5">
          {BANDS.map((b) => (
            <div key={b.key}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-mute font-semibold tracking-wide">{b.label}</span>
                <span className="font-display font-semibold">{IELTS[b.key].toFixed(1)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-line/10 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-turq to-brass" style={{ width: `${(IELTS[b.key] / 9) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <a
            href="/documents/awards/ielts-trf.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl overflow-hidden border border-line/10 shadow-lg bg-panel2 hover:-translate-y-1 transition-transform"
            aria-label="IELTS Test Report Form"
          >
            <img src="/documents/thumbs/ielts-trf.webp" alt="IELTS Test Report Form" loading="lazy" className="w-full h-auto block" />
          </a>
          <a href="/documents/awards/ielts-trf.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline !text-xs !py-2.5 justify-center">
            <Download className="w-3.5 h-3.5" /> {pick(UI.labels.openPdf, locale)}
          </a>
        </div>
      </div>
    </div>
  );
}

export default async function AchievementsSection({
  locale,
  full = false,
  index = '03',
}: {
  locale: string;
  full?: boolean;
  index?: string;
}) {
  const awards = await getAwards(locale);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <Reveal>
        <SectionHeader index={index} eyebrow={pick(UI.nav.achievements, locale)} title={pick(UI.sections.achievements, locale)} />
      </Reveal>

      <Reveal className="mt-12 flex items-start gap-4 max-w-3xl">
        <span className="mt-1 w-10 h-10 shrink-0 rounded-2xl bg-turq/10 text-turq flex items-center justify-center">
          <Languages className="w-5 h-5" />
        </span>
        <p className="text-base sm:text-lg leading-relaxed">
          <strong className="font-display font-semibold">{pick(LANG_CERTS_TITLE, locale)}:</strong>{' '}
          <span className="text-mute">{pick(LANG_CERTS_TEXT, locale)}</span>
        </p>
      </Reveal>

      <Reveal className="mt-8" delay={0.05}>
        <IeltsCard locale={locale} />
      </Reveal>

      <div className="mt-14">
        <AwardGallery awards={awards} locale={locale} limit={full ? undefined : 6} showFilters={full} />
      </div>

      {!full && (
        <Reveal className="mt-10 flex justify-center">
          <Link href={`/${locale}/certificates`} className="btn-outline">
            {pick(UI.labels.viewAll, locale)} ({awards.length}) <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Reveal>
      )}
    </section>
  );
}
