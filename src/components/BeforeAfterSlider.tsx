import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { BeforeAfterItem } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
  disclaimerNote: string;
}

export function BeforeAfterSlider({ item, disclaimerNote }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <article className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 overflow-hidden shadow-sm">
      <div className="relative aspect-[4/3] w-full overflow-hidden select-none">
        <ResilientImage
          src={item.afterImage}
          alt={`${item.title} — Après`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={item.beforeImage}
            alt={`${item.title} — Avant`}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#F7F3EE] shadow pointer-events-none"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#14202b] text-[#F7F3EE] border-2 border-[#F7F3EE] flex items-center justify-center shadow">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Comparer avant et après pour ${item.title}`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="p-5 space-y-1.5">
        <p className="text-xs text-[#8C6A40] font-medium">{item.category}</p>
        <h3 className="font-serif text-xl font-semibold text-[#14202b]">{item.title}</h3>
        <p className="text-sm text-[#14202b]/75">{item.note}</p>
        <p className="text-xs text-[#14202b]/60 pt-1">{disclaimerNote}</p>
      </div>
    </article>
  );
}
