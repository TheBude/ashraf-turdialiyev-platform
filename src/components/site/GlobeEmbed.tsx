'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { GlobeLocationItem } from '@/components/globe/EarthGlobe3D';

const EarthGlobe3D = dynamic(() => import('@/components/globe/EarthGlobe3D'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center text-mute text-sm">…</div>,
});

/** Mounts the heavy WebGL globe only when it scrolls into view. */
export default function GlobeEmbed({
  locations,
  height = 'h-[560px] sm:h-[680px]',
  showSidebar = true,
}: {
  locations: GlobeLocationItem[];
  height?: string;
  showSidebar?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative w-full ${height} rounded-[32px] overflow-hidden border border-line/10 bg-[#050912]`}>
      {show && <EarthGlobe3D locations={locations} height="h-full" showControls showSidebar={showSidebar} />}
    </div>
  );
}
