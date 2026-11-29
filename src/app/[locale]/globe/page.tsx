import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/page-seo';
import GlobeEmbed from '@/components/site/GlobeEmbed';
import SectionHeader from '@/components/site/SectionHeader';
import { getGlobeLocations } from '@/lib/globe-data';
import { COUNTRIES, TRAVEL_TITLE, UI, pick } from '@/content/profile';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, 'globe');
}

export default async function GlobePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const locations = await getGlobeLocations();

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader index="3D" eyebrow={pick(UI.nav.globe, locale)} title={pick(TRAVEL_TITLE, locale)}>
          <p className="text-mute max-w-2xl">{pick(UI.labels.mapHint, locale)}</p>
        </SectionHeader>

        <div className="mt-10">
          <GlobeEmbed locations={locations} height="h-[78svh] min-h-[520px]" showSidebar />
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {COUNTRIES.map((c) => (
            <span key={c.code} className="inline-flex items-center gap-2.5 pl-3 pr-4 py-2 rounded-full bg-panel border border-line/10 text-sm font-semibold">
              <span className="text-xl leading-none">{c.flag}</span>
              {pick(c.name, locale)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
