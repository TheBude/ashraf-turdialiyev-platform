import React from 'react';
import { Laptop, Landmark, FileSignature, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { LANGUAGES, LANGUAGES_INTRO, QUALITIES, SKILLS, UI, pick } from '@/content/profile';

const SKILL_ICONS = [Laptop, Landmark, FileSignature];

export default function SkillsSection({ locale, index = '06' }: { locale: string; index?: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <Reveal>
        <SectionHeader index={index} eyebrow={pick(UI.nav.about, locale)} title={pick(UI.sections.languages, locale)} />
      </Reveal>

      <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14">
        {/* languages */}
        <div className="lg:col-span-7">
          <Reveal>
            <h3 className="font-display text-xl font-semibold">{pick(UI.labels.langs, locale)}</h3>
            <p className="mt-3 text-sm sm:text-base text-mute leading-relaxed">{pick(LANGUAGES_INTRO, locale)}</p>
          </Reveal>

          <div className="mt-8 panel divide-y divide-line/10 overflow-hidden">
            {LANGUAGES.map((l, i) => (
              <Reveal key={i} delay={i * 0.05} className="p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg font-semibold">{pick(l.name, locale)}</span>
                  <span className="font-display text-sm font-semibold text-turq px-3 py-1 rounded-full bg-turq/10">{pick(l.level, locale)}</span>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-line/10 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-turq to-brass" style={{ width: `${l.pct}%` }} />
                </div>
                <p className="mt-3 text-xs sm:text-[13px] text-mute leading-relaxed">{pick(l.note, locale)}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* skills */}
        <div className="lg:col-span-5 space-y-5">
          <Reveal>
            <h3 className="font-display text-xl font-semibold">{pick(UI.labels.tech, locale)}</h3>
          </Reveal>
          {SKILLS.map((s, i) => {
            const Icon = SKILL_ICONS[i];
            return (
              <Reveal key={i} delay={i * 0.07}>
                <div className="panel panel-hover p-6 flex gap-4">
                  <span className="w-11 h-11 shrink-0 rounded-2xl bg-turq/10 text-turq flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-[15px] font-semibold">{pick(s.title, locale)}</h4>
                    <p className="mt-1.5 text-sm text-mute leading-relaxed">{pick(s.text, locale)}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.2}>
            <div className="rounded-[28px] border border-brass/30 bg-brass/5 p-6 flex gap-4">
              <span className="w-11 h-11 shrink-0 rounded-2xl bg-brass/15 text-brass flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-display text-[15px] font-semibold">{pick(UI.labels.qualities, locale)}</h4>
                <p className="mt-1.5 text-sm text-mute leading-relaxed">{pick(QUALITIES, locale)}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
