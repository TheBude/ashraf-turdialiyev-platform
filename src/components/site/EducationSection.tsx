import React from 'react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { EDUCATION, UI, pick } from '@/content/profile';

export default function EducationSection({ locale, index = '02' }: { locale: string; index?: string }) {
  return (
    <section className="relative border-y border-line/10 bg-panel/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Reveal>
          <SectionHeader index={index} eyebrow={pick(UI.nav.about, locale)} title={pick(UI.sections.education, locale)} />
        </Reveal>

        <div className="mt-16 relative">
          {/* spine */}
          <div aria-hidden className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-turq via-line/20 to-transparent" />

          <ol className="space-y-12 sm:space-y-16">
            {EDUCATION.map((e) => (
              <Reveal as="li" key={e.id} className="relative pl-10 sm:pl-16">
                <span
                  className={`absolute left-0 sm:left-2 top-1.5 w-[23px] h-[23px] rounded-full border-2 ${
                    e.current ? 'border-turq bg-turq/20' : 'border-line/30 bg-ink'
                  } flex items-center justify-center`}
                >
                  {e.current && <span className="w-2 h-2 rounded-full bg-turq" />}
                </span>

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-4">
                    <span className="chip !text-turq !border-turq/40">{pick(e.period, locale)}</span>
                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold leading-snug">{pick(e.org, locale)}</h3>
                    {e.logo && (
                      <img
                        src={e.logo}
                        alt=""
                        className="mt-5 w-20 h-20 rounded-full object-contain bg-white p-1 ring-1 ring-line/10"
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[15px] sm:text-base leading-[1.8] text-mute">{pick(e.text, locale)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
