/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {NarrativeEssay} from './components/NarrativeEssay';
import {SquadLineup} from './components/SquadLineup';
import {MatchLog} from './components/MatchLog';
import {AuthorContact} from './components/AuthorContact';
import {LightboxModal} from './components/LightboxModal';
import {ErrorBoundary} from './components/ErrorBoundary';

interface InspectedImage {
  src: string;
  alt: string;
  caption?: string;
}

export default function App() {
  const [inspectedImage, setInspectedImage] = useState<InspectedImage | null>(
    null
  );

  const handleContactClick = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <Navbar onContactClick={handleContactClick} />

      <main>
        <Hero
          onInspectImage={(src, alt, caption) =>
            setInspectedImage({src, alt, caption})
          }
        />

        <NarrativeEssay
          onInspectImage={(src, alt, caption) =>
            setInspectedImage({src, alt, caption})
          }
        />

        <SquadLineup />

        <MatchLog />

        <ErrorBoundary>
          <AuthorContact />
        </ErrorBoundary>
      </main>

      <footer className="border-t border-zinc-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
          <p>
            © 2026 Eugene D. Ibay · Personal Narrative · School Intramurals ML
            Tournament
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#narrative"
              className="hover:text-zinc-950 transition-colors"
            >
              The Story
            </a>
            <a href="#lineup" className="hover:text-zinc-950 transition-colors">
              Lineup
            </a>
            <a
              href="#match-log"
              className="hover:text-zinc-950 transition-colors"
            >
              Match Log
            </a>
            <a href="#top" className="hover:text-zinc-950 transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        image={inspectedImage}
        onClose={() => setInspectedImage(null)}
      />
    </div>
  );
}
