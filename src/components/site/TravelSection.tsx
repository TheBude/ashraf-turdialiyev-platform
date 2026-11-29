import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import GlobeEmbed from './GlobeEmbed';
import { COUNTRIES, TRAVEL_GALLERY, TRAVEL_TEXT, TRAVEL_TITLE, UI, pick } from '@/content/profile';
import { getGlobeLocations } from '@/lib/globe-data';

export default async function TravelSection({
  locale,
  index = '08',
  withGlobe = true,
  withLink = true,
}: {
  locale: string;
  index?: string;
  withGlobe?: boolean;
  withLink?: boolean;
}) {
  const locations = withGlobe ? await getGlobeLocations() : [];

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Reveal>
          <SectionHeader index={index} eyebrow={pick(UI.nav.travel, locale)} title={pick(TRAVEL_TITLE, locale)} />
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-8 lg:gap-14">
          {TRAVEL_TEXT.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-[15px] sm:text-base leading-[1.85] text-mute">{pick(t, locale)}</p>
            </Reveal>
          ))}
        </div>

        {/* countries */}
        <Reveal className="mt-12">
          <p className="eyebrow mb-4">{pick(UI.labels.visited, locale)}</p>
          <div className="flex flex-wrap gap-2.5">
            {COUNTRIES.map((c) => (
              <span key={c.code} className="inline-flex items-center gap-2.5 pl-3 pr-4 py-2 rounded-full bg-panel border border-line/10 text-sm font-semibold hover:border-turq/60 transition">
                <span className="text-xl leading-none">{c.flag}</span>
                {pick(c.name, locale)}
              </span>
            ))}
          </div>
        </Reveal>

        {/* photo strip */}
        <div className="mt-14 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-2">
          {TRAVEL_GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.06} className="snap-start shrink-0">
              <figure className={`relative overflow-hidden rounded-[26px] border border-line/10 ${i % 2 ? 'mt-8' : ''} w-[230px] sm:w-[260px] aspect-[3/4]`}>
                <img src={g.src} alt={pick(g.caption, locale)} loading="lazy" className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-xs font-semibold tracking-wide">
                  {pick(g.caption, locale)}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Globe */}
        {withGlobe && (
          <div className="mt-24">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <Globe2 className="w-3.5 h-3.5" /> 3D
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl font-semibold">{pick(UI.nav.globe, locale)}</h3>
                <p className="mt-2 text-sm text-mute">{pick(UI.labels.mapHint, locale)}</p>
              </div>
              {withLink && (
                <Link href={`/${locale}/globe`} className="btn-outline self-start sm:self-auto">
                  {pick(UI.labels.exploreGlobe, locale)} <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </Reveal>
            <Reveal>
              <GlobeEmbed locations={locations} showSidebar={false} height="h-[480px] sm:h-[620px]" />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
