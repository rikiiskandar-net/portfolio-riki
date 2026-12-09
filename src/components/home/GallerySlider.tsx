'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

const GALLERY_ITEMS = [
  { id: 1, label: 'Frame 01', caption: 'Morning Light', bg: 'from-sky-100 to-blue-50' },
  { id: 2, label: 'Frame 02', caption: 'Workspace', bg: 'from-neutral-200 to-stone-100' },
  { id: 3, label: 'Frame 03', caption: 'Street Walk', bg: 'from-amber-100 to-orange-50' },
  { id: 4, label: 'Frame 04', caption: 'Coffee & Notes', bg: 'from-emerald-100 to-teal-50' },
  { id: 5, label: 'Frame 05', caption: 'Late Night', bg: 'from-indigo-100 to-slate-100' },
  { id: 6, label: 'Frame 06', caption: 'Weekend', bg: 'from-rose-100 to-pink-50' },
  { id: 7, label: 'Frame 07', caption: 'Architecture', bg: 'from-zinc-200 to-neutral-100' },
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
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#007AFF]">
            Gallery
          </span>
          <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
            Moments & Frames
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByDirection('left')}
            aria-label="Scroll gallery left"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm ring-1 ring-black/[0.08] transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('right')}
            aria-label="Scroll gallery right"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1D1D1F] shadow-sm ring-1 ring-black/[0.08] transition-transform hover:scale-105 active:scale-95"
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
            className={`group relative aspect-[3/4] w-[46%] shrink-0 snap-start overflow-hidden rounded-2xl bg-gradient-to-br ${item.bg} p-4 ring-1 ring-black/[0.06] sm:w-[31%] lg:w-[calc(20%-9.6px)]`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex justify-end">
                <span className="rounded-full bg-white/75 p-1.5 text-[#1D1D1F] backdrop-blur-md">
                  <ImageIcon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="rounded-xl bg-white/80 px-3 py-2 backdrop-blur-md">
                <p className="text-[11px] font-medium text-[#1D1D1F]">
                  {item.caption}
                </p>
                <p className="text-[10px] text-[#6E6E73]">{item.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
