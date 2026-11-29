import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Quote, Trophy, Users, BookMarked } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ResearchList from './ResearchList';
import {
  ORCID,
  ORCID_URL,
  RESEARCH_INTRO,
  RESEARCH_POINTS,
  RESEARCH_TOPIC,
  UI,
  pick,
} from '@/content/profile';
import { getPublications } from '@/lib/site-data';

const POINT_ICONS = [Trophy, Users, BookMarked];

export default async function ResearchSection({
  locale,
  full = false,
  index = '05',
}: {
  locale: string;
  full?: boolean;
  index?: string;
}) {
  const pubs = await getPublications();

  return (
    <section className="relative border-y border-line/10 bg-panel/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Reveal>
          <SectionHeader index={index} eyebrow={pick(UI.nav.research, locale)} title={pick(UI.sections.research, locale)} />
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="text-base sm:text-lg leading-[1.85] text-mute">{pick(RESEARCH_INTRO, locale)}</p>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <a
              href={ORCID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="panel panel-hover flex items-center justify-between gap-4 p-6 group"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-[#A6CE39] text-white font-bold flex items-center justify-center text-sm">iD</span>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-mute">ORCID ID</div>
                  <div className="font-mono text-sm sm:text-base font-semibold">{ORCID}</div>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-mute group-hover:text-turq transition" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {RESEARCH_POINTS.map((p, i) => {
            const Icon = POINT_ICONS[i];
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div className="panel p-7 h-full">
                  <Icon className="w-5 h-5 text-turq mb-5" />
                  <h3 className="font-display text-lg font-semibold">{pick(p.title, locale)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{pick(p.text, locale)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8">
          <div className="relative overflow-hidden rounded-[28px] border border-turq/30 bg-gradient-to-br from-turq/15 via-turq/5 to-transparent p-8 sm:p-12">
            <Quote aria-hidden className="absolute -top-2 right-6 w-28 h-28 text-turq/10" />
            <p className="eyebrow">{pick(UI.labels.currentTopic, locale)}</p>
            <p className="mt-4 text-xl sm:text-3xl font-semibold tracking-tight leading-snug max-w-4xl relative">{pick(RESEARCH_TOPIC, locale)}</p>
          </div>
        </Reveal>

        <div className="mt-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow">{pick(UI.labels.original, locale)}</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                {pick(UI.labels.articles, locale)} <span className="text-turq">({pubs.length})</span>
              </h3>
            </div>
            {!full && (
              <Link href={`/${locale}/research`} className="btn-outline hidden sm:inline-flex">
                {pick(UI.labels.viewAll, locale)} <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <ResearchList items={pubs} locale={locale} limit={full ? undefined : 4} searchable={full} />

          {!full && (
            <div className="mt-8 flex justify-center sm:hidden">
              <Link href={`/${locale}/research`} className="btn-outline">
                {pick(UI.labels.viewAll, locale)} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
