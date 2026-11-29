'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import type { AwardView } from '@/lib/site-data';
import { KIND_LABEL, UI, pick } from '@/content/profile';

export default function AwardGallery({
  awards,
  locale,
  limit,
  showFilters = true,
}: {
  awards: AwardView[];
  locale: string;
  limit?: number;
  showFilters?: boolean;
}) {
  const [kind, setKind] = useState('ALL');
  const [active, setActive] = useState<number | null>(null);

  const kinds = useMemo(() => ['ALL', ...Array.from(new Set(awards.map((a) => a.kind)))], [awards]);
  const filtered = useMemo(() => {
    const list = kind === 'ALL' ? awards : awards.filter((a) => a.kind === kind);
    return limit ? list.slice(0, limit) : list;
  }, [awards, kind, limit]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? i : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, filtered.length]);

  const cur = active !== null ? filtered[active] : null;

  return (
    <div>
      {showFilters && kinds.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {kinds.map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`chip transition ${kind === k ? '!bg-turq !text-ink !border-turq' : 'hover:!border-turq/50'}`}
            >
              {pick(KIND_LABEL[k] || KIND_LABEL.OTHER, locale)}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
        {filtered.map((a, i) => (
          <button
            key={a.id}
            onClick={() => setActive(i)}
            className="group panel panel-hover overflow-hidden text-left w-full mb-5 break-inside-avoid block"
          >
            <div className="relative bg-panel2 overflow-hidden">
              <img
                src={a.thumb}
                alt={a.title}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute top-3 left-3 chip !bg-ink/80 backdrop-blur !text-fg">
                {pick(KIND_LABEL[a.kind] || KIND_LABEL.OTHER, locale)}
              </span>
              <span className="absolute top-3 right-3 font-mono text-[11px] px-2 py-1 rounded-full bg-ink/80 text-brass backdrop-blur">
                {a.year}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-[15px] font-semibold leading-snug group-hover:text-turq transition-colors">
                {a.title}
              </h3>
              <p className="mt-2 text-xs text-mute leading-relaxed line-clamp-2">{a.issuer}</p>
              {a.date && <p className="mt-3 text-[11px] font-mono text-brass">{a.date}</p>}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink/92 backdrop-blur-md flex flex-col"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4" onClick={(e) => e.stopPropagation()}>
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-semibold truncate">{cur.title}</p>
                <p className="text-xs text-mute truncate">
                  {cur.issuer}
                  {cur.date ? ` · ${cur.date}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {cur.pdf && (
                  <a
                    href={cur.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !py-2 !px-4 !text-xs"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF
                  </a>
                )}
                <button
                  onClick={() => setActive(null)}
                  className="w-10 h-10 rounded-full border border-line/20 flex items-center justify-center hover:border-turq"
                  aria-label={pick(UI.labels.close, locale)}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 relative flex items-center justify-center px-4 sm:px-16 pb-6" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setActive((active! - 1 + filtered.length) % filtered.length)}
                className="absolute left-2 sm:left-5 w-11 h-11 rounded-full border border-line/20 bg-ink/70 flex items-center justify-center hover:border-turq z-10"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <motion.img
                key={cur.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                src={cur.thumb}
                alt={cur.title}
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
              />
              <button
                onClick={() => setActive((active! + 1) % filtered.length)}
                className="absolute right-2 sm:right-5 w-11 h-11 rounded-full border border-line/20 bg-ink/70 flex items-center justify-center hover:border-turq z-10"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="panel p-10 text-center text-mute flex flex-col items-center gap-3">
          <Trophy className="w-6 h-6 text-turq" />
        </div>
      )}
    </div>
  );
}
