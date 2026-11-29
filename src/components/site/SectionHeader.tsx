import React from 'react';

export default function SectionHeader({
  index,
  eyebrow,
  title,
  children,
  align = 'left',
}: {
  index: string;
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`flex flex-col gap-5 ${align === 'center' ? 'items-center text-center' : ''}`}>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-turq">{index}</span>
        <span className="h-px w-12 bg-turq/50" />
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      </div>
      <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] max-w-4xl">{title}</h2>
      {children}
    </div>
  );
}
