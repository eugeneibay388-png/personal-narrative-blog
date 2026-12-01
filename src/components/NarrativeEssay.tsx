import {useEffect, useState} from 'react';
import {CHAPTERS, IMAGES} from '../data/narrative';
import {EditorialImage} from './EditorialImage';

interface NarrativeEssayProps {
  onInspectImage: (src: string, alt: string, caption?: string) => void;
}

export function NarrativeEssay({onInspectImage}: NarrativeEssayProps) {
  const [activeChapter, setActiveChapter] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      {rootMargin: '-25% 0px -60% 0px', threshold: 0.05}
    );

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="narrative"
      className="border-b border-zinc-200 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 70%: Narrative Prose Column */}
          <article className="lg:col-span-8">
            <div className="max-w-2xl">
              {/* Chapter 01 */}
              <div id="chapter-1" className="scroll-mt-24">
                <p className="text-xs font-medium text-zinc-500">
                  01. Preparation
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Three Days Before Kickoff
                </h2>

                <div className="mt-6 space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-zinc-950">
                    The story I want to share is about the Mobile Legends
                    tournament during our school intramurals—how we managed to
                    pull off a win in our very first game and then lose the
                    second one in a way none of us expected. I chose to write
                    this memory down because it remains both unforgettable and
                    hard to believe at the same time.
                  </p>
                  <p>
                    Three days before the tournament began, we set out to gather
                    the strongest five-player lineup we could possibly put
                    together—players who could actually carry us to the trophy.
                    Every single role had a clear purpose: a Core who had the
                    instinct and mechanics to turn a losing game upside down, a
                    Gold Laner we could trust to stay steady and carry when the
                    match stretched into the late game, and an EXP Laner tough
                    enough to disrupt and disturb the enemy frontline.
                  </p>
                  <p>
                    Behind them stood a Mage who could constantly poke from
                    distance and unload burst damage in teamfights. And taking
                    the Roamer slot was me, locking in Tank Johnson—ready to
                    drive across the map, track down isolated targets, and
                    deliver a massive stun the moment our car collided with the
                    enemy line.
                  </p>
                </div>
              </div>

              <hr className="my-12 border-zinc-200" />

              {/* Chapter 02 */}
              <div id="chapter-2" className="scroll-mt-24">
                <p className="text-xs font-medium text-zinc-500">
                  02. Opening Match
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Game One: The Four-Man Crash Into the Semifinals
                </h2>

                <div className="mt-6 space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p>
                    When Game 1 started, nothing came easy. We struggled heavily
                    through the early game, losing map control and absorbing
                    constant pressure as the opposing squad pushed their lead.
                    Sitting there on the bleachers with our phones warm in our
                    hands, we knew one bad clash would end our run before it
                    even began.
                  </p>
                  <p>
                    Instead of forcing desperate fights, we waited for one clean
                    opening. As the match tightened, I ignited Johnson&apos;s
                    ultimate and sped across the map, scanning for their
                    formation. The moment I saw four enemy players grouped
                    tightly together, I steered straight into them—connecting a
                    clean four-man stun that froze their entire squad in place.
                  </p>
                </div>

                <EditorialImage
                  src={IMAGES.johnsonComeback}
                  alt="Tank Johnson in Mobile Legends charging forward with shield and wrench raised"
                  figureNumber="Fig. 02"
                  caption="Johnson — my roamer pick who landed the four-man stun that turned Game 1 around."
                  className="my-8"
                  imgClassName="aspect-video object-cover object-center"
                  onInspect={onInspectImage}
                />

                <div className="space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p>
                    Our Core did not waste a second. Following up immediately on
                    the impact, he unleashed his full burst damage onto the
                    stunned targets and eliminated all four of them. That single
                    play flipped the entire match on its head. Riding that
                    momentum, we marched down the lane, closed out the comeback
                    victory, and officially stepped into the semifinals.
                  </p>
                </div>

                <blockquote className="my-10 border-y border-zinc-200 py-7">
                  <p className="font-editorial text-xl italic leading-relaxed text-zinc-900 sm:text-2xl">
                    “We were so excited after Game 1 that we could barely wait
                    for the second match to start—never imagining how fast
                    everything was about to fall apart.”
                  </p>
                </blockquote>
              </div>

              {/* Chapter 03 */}
              <div id="chapter-3" className="scroll-mt-24">
                <p className="text-xs font-medium text-zinc-500">
                  03. Semifinals
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Game Two: The Basketball Conflict &amp; Unexpected Swap
                </h2>

                <div className="mt-6 space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p>
                    The excitement from our semifinals berth vanished almost
                    immediately. Right before Game 2 began, our lineup suddenly
                    became unstable: our Mage user had to leave the tournament
                    area because he was scheduled to play basketball for the
                    intramurals. At the same time, our reliable Gold Laner was
                    swapped out for our backup player.
                  </p>
                  <p>
                    We still stepped into the second game hoping we could adapt
                    and hold the line together. What none of us expected was
                    that the swap would become the exact reason we lost. From
                    the early game all the way into the late game, our backup
                    Gold Laner kept getting caught and fed kills to the enemy
                    team.
                  </p>
                </div>

                <EditorialImage
                  src={IMAGES.basketballCourt}
                  alt="Basketball dropping through a rim and net under gymnasium spotlights"
                  figureNumber="Fig. 03"
                  caption="Intramurals basketball pulled our Mage away from the squad right as Game 2 began."
                  className="my-8 max-w-md"
                  imgClassName="aspect-square object-cover object-center"
                  onInspect={onInspectImage}
                />

                <div className="space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p>
                    Every death handed the opposing squad more gold, higher
                    levels, and sharper items. No matter how hard I tried to
                    rotate as Johnson or how cleanly our remaining starters
                    tried to defend, the gap grew too wide. Dealing with an
                    over-fed enemy lineup in every clash became nearly
                    impossible—and just like that, our semifinals run ended in
                    defeat.
                  </p>
                </div>
              </div>

              <hr className="my-12 border-zinc-200" />

              {/* Chapter 04 */}
              <div id="chapter-4" className="scroll-mt-24">
                <p className="text-xs font-medium text-zinc-500">
                  04. Reflection
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Why That Day Still Stays With Me
                </h2>

                <div className="mt-6 space-y-5 text-[16px] leading-[1.78] text-zinc-700">
                  <p>
                    Even now, I still cannot forget what happened that day. Going
                    from the rush of an impossible Game 1 comeback straight into
                    such a sudden, lopsided Game 2 defeat was deeply
                    disappointing and genuinely hard to accept.
                  </p>
                  <p>
                    When you spend three days carefully building the right five
                    players—trusting each person&apos;s lane, timing, and
                    instincts—you picture losing only in a fair, hard-fought
                    war. Having our rhythm broken by outside schedules and an
                    unexpected lineup collapse left a sting that stayed long
                    after the intramurals ended. Yet that contrast—between the
                    best four-man crash I ever landed and the hardest loss we
                    took—is exactly why this memory still lives so vividly.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Right 30%: Sticky Editorial Index & Margin Notes */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-900">
                  Chapters in This Narrative
                </h3>
                <nav aria-label="Story chapters" className="mt-4 space-y-1">
                  {CHAPTERS.map((chapter) => {
                    const isActive = activeChapter === chapter.id;
                    return (
                      <a
                        key={chapter.id}
                        href={`#${chapter.id}`}
                        className={`block rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                          isActive
                            ? 'bg-white text-zinc-950 shadow-xs ring-1 ring-zinc-200'
                            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isActive ? 'text-blue-700 font-medium' : 'text-zinc-400'
                            }`}
                          >
                            {chapter.index}
                          </span>
                          <span className="text-sm font-medium leading-snug">
                            {chapter.title}
                          </span>
                        </div>
                        <p className="mt-1 pl-6 text-xs leading-relaxed text-zinc-500">
                          {chapter.subtitle}
                        </p>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <p className="text-xs font-semibold text-zinc-900">
                  Margin Note · Why Tank Johnson?
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  In a five-man squad built around a high-damage Core and a
                  late-game Gold Laner, Johnson isn&apos;t picked for solo
                  kills—he&apos;s picked to cross the map in seconds and force
                  the exact teamfight angle your carries need.
                </p>
                <div className="mt-4 border-t border-zinc-100 pt-3 flex items-center justify-between text-xs text-zinc-500">
                  <span>Game 1 Impact</span>
                  <span className="font-mono font-medium tabular-nums text-zinc-900">
                    4 Enemies Stunned
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
