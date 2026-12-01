import {useState} from 'react';
import {Maximize2, ImageOff} from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  className?: string;
  imgClassName?: string;
  onInspect?: (src: string, alt: string, caption?: string) => void;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  className = '',
  imgClassName = '',
  onInspect,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        {hasError ? (
          <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 p-8 text-center">
            <ImageOff className="h-6 w-6 text-zinc-400" aria-hidden="true" />
            <p className="font-editorial text-sm font-medium text-zinc-700">
              {alt}
            </p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`block w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              onInspect ? 'group-hover:scale-[1.015]' : ''
            } ${imgClassName}`}
          />
        )}

        {onInspect && !hasError && (
          <button
            type="button"
            onClick={() => onInspect(src, alt, caption)}
            aria-label={`Inspect ${alt}`}
            className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="whitespace-nowrap">Inspect</span>
          </button>
        )}
      </div>

      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 flex items-baseline gap-2 text-xs leading-relaxed text-zinc-500">
          {figureNumber && (
            <span className="font-mono text-[11px] font-medium text-zinc-700 shrink-0">
              {figureNumber}
            </span>
          )}
          {caption && <span className="font-editorial italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
