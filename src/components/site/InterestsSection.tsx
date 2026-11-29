import React from 'react';
import { BookOpen, Dumbbell } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { READING, SPORTS, UI, pick } from '@/content/profile';

export default function InterestsSection({ locale, index = '07' }: { locale: string; index?: string }) {
  return (
    <section className="relative border-y border-line/10 bg-panel/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Reveal>
          <SectionHeader index={index} eyebrow={pick(UI.nav.about, locale)} title={pick(UI.sections.interests, locale)} />
        </Reveal>

        {/* Reading */}
        <div className="mt-14 grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-7">
            <div className="panel p-8 sm:p-12 h-full flex flex-col justify-center">
              <BookOpen className="w-6 h-6 text-turq mb-6" />
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">{pick(READING.title, locale)}</h3>
              <p className="mt-5 text-[15px] sm:text-base leading-[1.85] text-mute">{pick(READING.text, locale)}</p>
              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-line/10">
                <div>
                  <div className="font-display text-3xl font-semibold text-turq">100+</div>
                  <div className="text-[10px] uppercase tracking-widest text-mute mt-1">{pick(UI.labels.books, locale)}</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-brass">40+</div>
                  <div className="text-[10px] uppercase tracking-widest text-mute mt-1">Audio · Mutolaa</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold">3</div>
                  <div className="text-[10px] uppercase tracking-widest text-mute mt-1">UZ · RU · EN</div>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-6">
            {READING.images.map((src, i) => (
              <Reveal key={src} delay={0.1 + i * 0.1}>
                <div className={`relative rounded-[28px] overflow-hidden border border-line/10 ${i === 0 ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[16/10]'}`}>
                  <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Sports */}
        <Reveal className="mt-20 flex items-center gap-3">
          <Dumbbell className="w-5 h-5 text-turq" />
          <h3 className="font-display text-xl sm:text-2xl font-semibold">{pick(SPORTS.title, locale)}</h3>
        </Reveal>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {SPORTS.items.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="panel panel-hover overflow-hidden h-full flex flex-col">
                {s.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-panel2">
                    <img src={s.image} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
                  </div>
                )}
                <div className="p-7 flex-1">
                  <div className="font-mono text-xs text-turq">0{i + 1}</div>
                  <h4 className="mt-2 font-display text-lg font-semibold">{pick(s.title, locale)}</h4>
                  <p className="mt-3 text-sm text-mute leading-relaxed">{pick(s.text, locale)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
