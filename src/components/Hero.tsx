import {ArrowDownRight} from 'lucide-react';
import {IMAGES} from '../data/narrative';
import {EditorialImage} from './EditorialImage';

interface HeroProps {
  onInspectImage: (src: string, alt: string, caption?: string) => void;
}

const SUMMARY_METRICS = [
  {
    label: 'Preparation',
    value: '3 Days',
    note: 'Before intramurals kickoff',
  },
  {
    label: 'My Role',
    value: 'Tank Johnson',
    note: 'Roamer · Map stun initiator',
  },
  {
    label: 'Game 1 Outcome',
    value: 'Victory',
    note: '4-enemy stun into Semifinals',
  },
  {
    label: 'Game 2 Outcome',
    value: 'Defeat',
    note: 'Mid departed · Backup swapped',
  },
];

export function Hero({onInspectImage}: HeroProps) {
  return (
    <section id="top" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 sm:px-8 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <span>Personal Narrative</span>
                <span aria-hidden="true">·</span>
                <span>School Intramurals</span>
                <span aria-hidden="true">·</span>
                <span>Mobile Legends Tournament</span>
              </div>

              <h1 className="mt-5 font-editorial text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:leading-[1.08]">
                Four Stuns to the Semifinals, One Swap to Heartbreak
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Three days before our school intramurals Mobile Legends tournament,
                we built the strongest five-man squad we could imagine. We fought
                our way out of an early Game 1 hole to reach the semifinals—only
                to watch everything unravel in Game 2 in a way none of us saw coming.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-900">
                    By Eugene D. Ibay
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>4 min read</span>
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href="#narrative"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Read the Narrative</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#match-log"
                    className="inline-flex h-11 items-center px-2 text-sm font-medium text-zinc-700 underline-offset-4 whitespace-nowrap shrink-0 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Match Log
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.heroSquad}
              alt="Mobile Legends: Bang Bang squad artwork featuring heroes lined up for battle"
              figureNumber="Fig. 01"
              caption="Mobile Legends: Bang Bang — the battleground of our school intramurals tournament."
              className="h-full flex flex-col"
              imgClassName="aspect-video lg:h-full lg:min-h-[340px] object-cover object-center"
              onInspect={onInspectImage}
            />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {SUMMARY_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 ${
                idx >= 2 ? 'sm:border-t sm:border-zinc-200 lg:border-t-0' : ''
              }`}
            >
              <dt className="text-xs font-medium text-zinc-500">{item.label}</dt>
              <dd className="mt-1 font-editorial text-xl font-semibold tabular-nums text-zinc-950">
                {item.value}
              </dd>
              <dd className="mt-0.5 text-xs text-zinc-600">{item.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
