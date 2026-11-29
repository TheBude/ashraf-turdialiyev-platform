import React from 'react';

/** Compact hero used on inner pages. */
export default function PageHero({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative pt-36 sm:pt-44 pb-12 sm:pb-16 overflow-hidden">
      <div aria-hidden className="absolute inset-0 lattice opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -top-40 right-[-10%] w-[55vw] h-[55vw] rounded-full bg-turq/15 blur-[120px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-xs text-turq">{index}</span>
          <span className="h-px w-12 bg-turq/50" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-5xl">{title}</h1>
        {children && <div className="mt-8 max-w-3xl text-base sm:text-lg text-mute leading-relaxed">{children}</div>}
      </div>
    </section>
  );
}
