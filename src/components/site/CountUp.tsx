'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

export default function CountUp({
  value,
  suffix = '',
  decimals,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const d = decimals ?? (Number.isInteger(value) ? 0 : 1);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(v),
    });
    return () => c.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n.toFixed(d)}
      {suffix}
    </span>
  );
}
