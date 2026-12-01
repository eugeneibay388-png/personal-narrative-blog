import {useState} from 'react';
import {SQUAD_ROLES, SquadRole} from '../data/narrative';

type RosterView = 'game1' | 'game2';

function getStatusDisplay(
  status: SquadRole['game1Status'] | SquadRole['game2Status']
) {
  switch (status) {
    case 'Author':
      return {label: 'Author · Roamer', tone: 'text-blue-700'};
    case 'Departed':
      return {label: 'Left for Basketball', tone: 'text-amber-700'};
    case 'Swapped':
      return {label: 'Swapped to Backup', tone: 'text-red-700'};
    default:
      return {label: 'Starter Active', tone: 'text-emerald-700'};
  }
}

export function SquadLineup() {
  const [rosterView, setRosterView] = useState<RosterView>('game1');

  return (
    <section
      id="lineup"
      className="border-b border-zinc-200 bg-zinc-50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-500">
              Five-Player Composition
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              The Squad We Built vs. The Lineup That Played Game Two
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Toggle between our original five gathered three days before the
              tournament and the unstable roster forced into the semifinals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select tournament match lineup"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={rosterView === 'game1'}
              onClick={() => setRosterView('game1')}
              className={`h-9 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                rosterView === 'game1'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Game 1 · Original Five
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={rosterView === 'game2'}
              onClick={() => setRosterView('game2')}
              className={`h-9 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                rosterView === 'game2'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Game 2 · Semifinals Swap
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SQUAD_ROLES.map((member, index) => {
            const status =
              rosterView === 'game1' ? member.game1Status : member.game2Status;
            const note =
              rosterView === 'game1' ? member.game1Note : member.game2Note;
            const statusMeta = getStatusDisplay(status);
            const isDisrupted =
              rosterView === 'game2' &&
              (status === 'Departed' || status === 'Swapped');

            return (
              <div
                key={member.role}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
                  isDisrupted
                    ? 'border-red-200 bg-white'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-zinc-400 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className={`font-medium ${statusMeta.tone}`}>
                      {statusMeta.label}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-xl font-semibold text-zinc-950">
                    {member.role}
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                    <span>{member.lane}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-zinc-700">
                      {member.heroFocus}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
