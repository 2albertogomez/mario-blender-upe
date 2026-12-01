import React from 'react';
import { Maximize2 } from 'lucide-react';

interface MediaSlotProps {
  title: string;
  caption?: string;
  imageUrl: string;
  aspectRatio?: '16/9' | '4/3';
  onZoom?: (url: string, alt: string) => void;
}

export const MediaSlot: React.FC<MediaSlotProps> = ({
  title,
  caption,
  imageUrl,
  aspectRatio = '4/3',
  onZoom,
}) => {
  return (
    <figure className="m-0">
      <div
        className={`group relative w-full overflow-hidden rounded-xl border border-[#E5E0D5] bg-[#18181B] dark:border-[#27272A] ${
          aspectRatio === '16/9' ? 'aspect-video' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onClick={() => onZoom?.(imageUrl, title)}
          className="h-full w-full cursor-zoom-in object-cover transition-transform duration-200 group-hover:scale-[1.01]"
        />
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(imageUrl, title)}
            className="no-print absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-[#111113]/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#111113] cursor-pointer"
            aria-label={`Ampliar ${title}`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Ampliar
          </button>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2 font-editorial text-xs italic text-[#57534E] dark:text-[#A1A1AA]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
