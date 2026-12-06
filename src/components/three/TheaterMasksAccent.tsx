'use client';

import dynamic from 'next/dynamic';
import { Sparkles } from 'lucide-react';

const TheaterMasksCanvas = dynamic(() => import('./TheaterMasksCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-full border border-gold-500/20 bg-crimson-950/40">
      <div className="flex flex-col items-center gap-2 text-gold-300/70">
        <Sparkles className="h-6 w-6 animate-pulse" />
        <span className="text-xs uppercase tracking-[0.25em]">Trupa Absolut</span>
      </div>
    </div>
  ),
});

export function TheaterMasksAccent({
  variant = 'duet',
  className = '',
}: {
  variant?: 'duet' | 'comedy' | 'tragedy';
  className?: string;
}) {
  return <TheaterMasksCanvas variant={variant} className={className} />;
}
