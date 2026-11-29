'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, FileText, Search, Award } from 'lucide-react';
import type { PubView } from '@/lib/site-data';
import { UI, pick } from '@/content/profile';

export default function ResearchList({
  items,
  locale,
  limit,
  searchable = true,
}: {
  items: PubView[];
  locale: string;
  limit?: number;
  searchable?: boolean;
}) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const f = s
      ? items.filter((p) => `${p.title} ${p.journal} ${p.authors} ${p.tags.join(' ')}`.toLowerCase().includes(s))
      : items;
    return limit ? f.slice(0, limit) : f;
  }, [items, q, limit]);

  return (
    <div>
      {searchable && (
        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Inflation, tax, bank…"
            className="w-full h-12 pl-11 pr-4 rounded-full bg-panel border border-line/15 text-sm focus:outline-none focus:border-turq placeholder:text-mute/70"
          />
        </div>
      )}

      <ol className="divide-y divide-line/10 border-y border-line/10">
        {list.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <li key={p.id} className="group">
              <div className="grid grid-cols-12 gap-4 sm:gap-6 py-7 sm:py-9 items-start">
                <div className="col-span-12 sm:col-span-2 flex sm:flex-col gap-3 sm:gap-1 items-baseline sm:items-start">
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-turq">{p.year}</span>
                  <span className="font-mono text-[11px] text-mute">№ {String(items.indexOf(p) + 1).padStart(2, '0')}</span>
                </div>

                <div className="col-span-12 sm:col-span-7">
                  <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug group-hover:text-turq transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-mute">{p.authors}</p>
                  <p className="mt-1 text-[13px] italic text-mute/90">{p.journal}</p>

                  {p.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="chip !text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {p.abstract && (
                    <div className="mt-4">
                      <p className={`text-sm leading-relaxed text-mute ${isOpen ? '' : 'line-clamp-2'}`}>{p.abstract}</p>
                      <button
                        onClick={() => setOpen(isOpen ? null : p.id)}
                        className="mt-1.5 text-xs font-semibold text-turq hover:underline"
                      >
                        {isOpen ? '−' : '+'} Abstract
                      </button>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {p.pdf && (
                      <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="btn-solid !py-2 !px-4 !text-xs">
                        <FileText className="w-3.5 h-3.5" /> {pick(UI.labels.readArticle, locale)}
                      </a>
                    )}
                    {p.doi && (
                      <a href={p.doi} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-4 !text-xs">
                        DOI <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {p.cert && (
                      <a href={p.cert} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-4 !text-xs">
                        <Award className="w-3.5 h-3.5 text-brass" /> {pick(UI.labels.certificateOfPub, locale)}
                      </a>
                    )}
                  </div>
                </div>

                {p.thumb && (
                  <a
                    href={p.pdf || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:block col-span-3 justify-self-end w-full max-w-[170px]"
                    aria-label={p.title}
                  >
                    <div className="rounded-xl overflow-hidden border border-line/10 shadow-lg bg-panel2 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                      <img src={p.thumb} alt="" loading="lazy" className="w-full h-auto block" />
                    </div>
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
