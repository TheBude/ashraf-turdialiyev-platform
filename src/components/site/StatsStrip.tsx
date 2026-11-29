import React from 'react';
import CountUp from './CountUp';
import Reveal from './Reveal';
import { HIGHLIGHT_STATS, UI, pick } from '@/content/profile';

export default function StatsStrip({ locale }: { locale: string }) {
  return (
    <section className="border-y border-line/10 bg-panel/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-line/10">
        {HIGHLIGHT_STATS.map((s, i) => (
          <Reveal key={i} delay={i * 0.06} className="py-8 sm:py-10 px-4 sm:px-6">
            <div className="font-display text-4xl sm:text-5xl font-semibold text-fg">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-mute">{pick(s.label, locale)}</div>
          </Reveal>
        ))}
        <Reveal delay={0.24} className="py-8 sm:py-10 px-4 sm:px-6">
          <div className="font-display text-4xl sm:text-5xl font-semibold text-turq">#1</div>
          <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-mute">{pick(UI.labels.place1, locale)}</div>
        </Reveal>
        <Reveal delay={0.3} className="py-8 sm:py-10 px-4 sm:px-6">
          <div className="font-display text-4xl sm:text-5xl font-semibold text-turq">8×</div>
          <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-mute">{pick(UI.labels.bestStudent, locale)}</div>
        </Reveal>
      </div>
    </section>
  );
}
