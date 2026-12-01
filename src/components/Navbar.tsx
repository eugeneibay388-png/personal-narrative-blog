import {useEffect, useState} from 'react';

interface NavbarProps {
  onContactClick: () => void;
}

export function Navbar({onContactClick}: NavbarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-6 sm:px-8">
        <a
          href="#top"
          className="font-editorial text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Eugene D. Ibay
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#narrative"
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 transition-colors duration-150"
          >
            The Story
          </a>
          <a
            href="#lineup"
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 transition-colors duration-150"
          >
            Lineup
          </a>
          <a
            href="#match-log"
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 transition-colors duration-150"
          >
            Match Log
          </a>
          <a
            href="#author"
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 transition-colors duration-150"
          >
            Author
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
          >
            Contact Eugene
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-zinc-100"
      >
        <div
          className="h-full bg-blue-700 transition-transform duration-150 ease-out origin-left"
          style={{transform: `scaleX(${progress / 100})`}}
        />
      </div>
    </header>
  );
}
