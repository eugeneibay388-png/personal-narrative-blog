import {useState} from 'react';
import {TURNING_POINTS, TurningPoint} from '../data/narrative';

type GameFilter = 'all' | 'Game 1' | 'Game 2';

function getOutcomeText(outcome: TurningPoint['outcome']) {
  switch (outcome) {
    case 'Victory':
      return {label: 'Victory · Semifinals', className: 'text-emerald-700'};
    case 'Defeat':
      return {label: 'Defeat · Eliminated', className: 'text-red-700'};
    case 'Turning Point':
      return {label: 'Decisive Comeback', className: 'text-blue-700'};
    default:
      return {label: 'Pressure / Shift', className: 'text-amber-700'};
  }
}

export function MatchLog() {
  const [filter, setFilter] = useState<GameFilter>('all');

  const visiblePoints =
    filter === 'all'
      ? TURNING_POINTS
      : TURNING_POINTS.filter((item) => item.game === filter);

  return (
    <section
      id="match-log"
      className="border-b border-zinc-200 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-500">
              Chronological Breakdown
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Match Turning Points
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Five moments that separated our Game 1 comeback from our Game 2
              collapse.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter turning points by match"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1 shrink-0"
          >
            {(['all', 'Game 1', 'Game 2'] as GameFilter[]).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                onClick={() => setFilter(option)}
                className={`h-9 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  filter === option
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {option === 'all' ? 'All Moments' : option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
          {visiblePoints.map((item) => {
            const outcomeMeta = getOutcomeText(item.outcome);
            return (
              <div
                key={item.step}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="flex items-center gap-4 md:col-span-3">
                  <span className="font-mono text-sm font-medium tabular-nums text-zinc-400">
                    {item.step}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-zinc-950">
                      {item.game}
                    </div>
                    <div className="text-xs text-zinc-500">{item.phase}</div>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-editorial text-lg font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {item.detail}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <span className={`text-xs font-semibold ${outcomeMeta.className}`}>
                    {outcomeMeta.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
