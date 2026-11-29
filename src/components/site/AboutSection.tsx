import React from 'react';
import { MapPin, CalendarDays } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { ABOUT, UI, pick } from '@/content/profile';

export default function AboutSection({ locale }: { locale: string }) {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <Reveal>
        <SectionHeader index="01" eyebrow={pick(UI.nav.about, locale)} title={pick(UI.sections.about, locale)} />
      </Reveal>

      <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="text-2xl sm:text-[2rem] leading-[1.45] font-semibold tracking-tight text-fg">
            {pick(ABOUT[0], locale)}
          </p>
        </Reveal>

        <div className="lg:col-span-5 space-y-6">
          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-mute leading-relaxed">{pick(ABOUT[1], locale)}</p>
          </Reveal>

          <Reveal delay={0.2} className="grid grid-cols-2 gap-3">
            <div className="panel p-5">
              <CalendarDays className="w-4 h-4 text-turq mb-3" />
              <div className="font-display text-lg font-semibold">15.07.2004</div>
              <div className="text-xs text-mute mt-1">Sazag‘on, Nurobod, Samarqand</div>
            </div>
            <div className="panel p-5">
              <MapPin className="w-4 h-4 text-turq mb-3" />
              <div className="font-display text-lg font-semibold">Samarqand</div>
              <div className="text-xs text-mute mt-1">O‘zbekiston</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
