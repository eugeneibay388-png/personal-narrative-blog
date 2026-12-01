import {useEffect} from 'react';
import {X} from 'lucide-react';

interface LightboxModalProps {
  image: {
    src: string;
    alt: string;
    caption?: string;
  } | null;
  onClose: () => void;
}

export function LightboxModal({image, onClose}: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-3">
          <p className="truncate text-xs font-medium text-zinc-300">
            {image.caption || image.alt}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex max-h-[calc(90vh-56px)] items-center justify-center bg-black p-3 sm:p-6">
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
