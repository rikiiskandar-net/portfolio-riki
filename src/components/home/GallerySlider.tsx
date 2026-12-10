'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

const GALLERY_ITEMS = [
  { id: 1, label: 'Frame 01', caption: 'Morning Light', bg: 'from-cyan-500/20 to-slate-900' },
  { id: 2, label: 'Frame 02', caption: 'Workspace', bg: 'from-slate-800 to-slate-950' },
  { id: 3, label: 'Frame 03', caption: 'Street Walk', bg: 'from-rose-500/20 to-slate-900' },
  { id: 4, label: 'Frame 04', caption: 'Coffee & Notes', bg: 'from-teal-500/20 to-slate-900' },
  { id: 5, label: 'Frame 05', caption: 'Late Night', bg: 'from-indigo-500/20 to-slate-950' },
  { id: 6, label: 'Frame 06', caption: 'Weekend', bg: 'from-sky-500/20 to-slate-900' },
  { id: 7, label: 'Frame 07', caption: 'Architecture', bg: 'from-slate-700/40 to-slate-950' },
];

export function GallerySlider() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollByDirection(dir: 'left' | 'right') {
    if (!scrollRef.current) return;
    const offset = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  }

  return (
    <div className="relative">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
            Gallery
          </span>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Moments & Frames
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByDirection('left')}
            aria-label="Scroll gallery left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('right')}
            aria-label="Scroll gallery right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 1 row, 5 visible on desktop, horizontally scrollable */}
      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {GALLERY_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`group relative aspect-[3/4] w-[46%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.bg} p-4 sm:w-[31%] lg:w-[calc(20%-9.6px)]`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex justify-end">
                <span className="rounded-full bg-white/10 p-1.5 text-slate-200 backdrop-blur-md">
                  <ImageIcon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B1120]/75 px-3 py-2 backdrop-blur-md">
                <p className="text-[11px] font-medium text-white">
                  {item.caption}
                </p>
                <p className="text-[10px] text-slate-400">{item.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
