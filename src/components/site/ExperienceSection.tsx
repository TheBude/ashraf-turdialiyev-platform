import React from 'react';
import { ArrowUpRight, Landmark, Compass, Handshake, GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import { EXPERIENCE, UI, pick } from '@/content/profile';

const ICONS = { FINANCE: Landmark, GUIDE: Compass, INTL: Handshake, TEACH: GraduationCap } as const;

export default function ExperienceSection({ locale, index = '04' }: { locale: string; index?: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <Reveal>
        <SectionHeader index={index} eyebrow={pick(UI.nav.experience, locale)} title={pick(UI.sections.experience, locale)} />
      </Reveal>

      <div className="mt-16 space-y-6">
        {EXPERIENCE.map((x, i) => {
          const Icon = ICONS[x.type];
          return (
            <Reveal key={x.id} delay={0.04}>
              <article className="panel panel-hover overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl bg-turq/12 text-turq flex items-center justify-center bg-turq/10">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-xs text-mute">0{i + 1}</span>
                      </div>
                      <span className={`chip ${x.current ? '!text-turq !border-turq/40' : ''}`}>
                        {x.current && <span className="w-1.5 h-1.5 rounded-full bg-turq animate-pulse" />}
                        {pick(x.period, locale)}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug">{pick(x.org, locale)}</h3>
                    <p className="mt-5 text-[15px] leading-[1.8] text-mute">{pick(x.text, locale)}</p>
                    {x.link && (
                      <a
                        href={x.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-turq hover:underline self-start"
                      >
                        {x.link.label} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {x.images && x.images.length > 0 && (
                    <div
                      className={`lg:col-span-5 grid gap-px bg-line/10 ${
                        x.images.length === 1 ? 'grid-cols-1' : x.images.length === 2 ? 'grid-cols-2 lg:grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {x.images.map((src, k) => (
                        <div
                          key={src}
                          className={`relative overflow-hidden bg-panel2 ${
                            x.images!.length === 3 && k === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={src}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
