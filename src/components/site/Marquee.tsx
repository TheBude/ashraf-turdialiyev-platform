import React from 'react';

export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee overflow-hidden border-b border-line/10 py-5 select-none" aria-hidden>
      <div className="marquee-track gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl sm:text-4xl font-semibold whitespace-nowrap">
            <span className={i % 2 ? 'outline-text' : ''}>{t}</span>
            <span className="text-turq text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
