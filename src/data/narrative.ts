export interface ChapterMeta {
  id: string;
  index: string;
  title: string;
  subtitle: string;
}

export interface SquadRole {
  role: string;
  lane: string;
  heroFocus: string;
  game1Status: 'Active' | 'Author';
  game1Note: string;
  game2Status: 'Active' | 'Author' | 'Departed' | 'Swapped';
  game2Note: string;
}

export interface TurningPoint {
  step: string;
  game: 'Game 1' | 'Game 2';
  phase: string;
  title: string;
  detail: string;
  outcome: 'Victory' | 'Defeat' | 'Turning Point' | 'Warning';
}

export const IMAGES = {
  heroSquad: '/assets/aistudio/images__13__72959908.jpeg',
  johnsonComeback: '/assets/aistudio/cbftjkylc2ab1_03ae41a1.jpg',
  basketballCourt: '/assets/aistudio/images__14__ef35f63f.jpeg',
  authorPortrait: '/assets/aistudio/IMG_20261125_211412_227_5922ea35_5922ea35.jpg',
} as const;

export const AUTHOR_INFO = {
  name: 'Eugene D. Ibay',
  role: 'Student Writer & Roamer (Tank Johnson)',
  phone: '09851406677',
  email: 'eugeneibay388@gmail.com',
  instagramUrl: 'https://www.instagram.com/eug_baii',
  instagramHandle: '@eug_baii',
  facebookUrl: 'https://www.facebook.com/share/1JkzepWmfF/',
  facebookLabel: 'Eugene D. Ibay on Facebook',
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-1',
    index: '01',
    title: 'Three Days Before Kickoff',
    subtitle: 'Gathering the best five we could put together',
  },
  {
    id: 'chapter-2',
    index: '02',
    title: 'Game One: Four-Man Crash',
    subtitle: 'Struggling early, then finding the stun that sent us to the semifinals',
  },
  {
    id: 'chapter-3',
    index: '03',
    title: 'Game Two: The Sudden Swap',
    subtitle: 'Basketball schedules, a forced backup, and an unexpected collapse',
  },
  {
    id: 'chapter-4',
    index: '04',
    title: 'Why That Day Still Stays',
    subtitle: 'Accepting a loss that felt too sudden to forget',
  },
];

export const SQUAD_ROLES: SquadRole[] = [
  {
    role: 'Roamer (Tank)',
    lane: 'Map-Wide Rotation',
    heroFocus: 'Johnson',
    game1Status: 'Author',
    game1Note:
      'Played by me (Eugene). Patrolled lanes, absorbed early pressure, and landed the 4-enemy stun that flipped Game 1.',
    game2Status: 'Author',
    game2Note:
      'Played by me (Eugene). Tried to create map openings and rescue side lanes, but enemy snowball made engagements punishing.',
  },
  {
    role: 'Core (Jungler)',
    lane: 'Jungle & Objectives',
    heroFocus: 'High-Damage Assassin / Carry',
    game1Status: 'Active',
    game1Note:
      'Capable of turning any teamfight around. Followed up immediately on my 4-man stun with massive burst to wipe the enemy.',
    game2Status: 'Active',
    game2Note:
      'Still locked in for the semifinals, but faced heavy jungle invades once the enemy side lane started snowballing.',
  },
  {
    role: 'Gold Laner',
    lane: 'Gold Lane',
    heroFocus: 'Late-Game Marksman',
    game1Status: 'Active',
    game1Note:
      'Reliable late-game insurance who stayed disciplined through our rough early game and scaled cleanly for the win.',
    game2Status: 'Swapped',
    game2Note:
      'Swapped out for our backup player before Game 2. The backup got fed early through late game, giving enemies a massive gold lead.',
  },
  {
    role: 'Mid Laner (Mage)',
    lane: 'Mid Lane',
    heroFocus: 'Poke & Burst Mage',
    game1Status: 'Active',
    game1Note:
      'Controlled mid-lane waves with relentless poke and burst damage, keeping the enemy backline from stepping forward freely.',
    game2Status: 'Departed',
    game2Note:
      'Had to leave right after Game 1 to play in the school intramurals basketball game, destabilizing our team synergy.',
  },
  {
    role: 'EXP Laner',
    lane: 'EXP Lane',
    heroFocus: 'Frontline Disruptor',
    game1Status: 'Active',
    game1Note:
      'Constantly disturbed the enemy frontline and zoned out threats so our damage dealers had room to breathe.',
    game2Status: 'Active',
    game2Note:
      'Held the frontline as long as possible, though missing our original mid-lane poke and gold-lane pressure stretched every fight.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    step: '01',
    game: 'Game 1',
    phase: 'Early Game',
    title: 'Falling Behind Under Early Pressure',
    detail:
      'The opposing squad pressed hard out of the gate. We struggled to match their early skirmishes and had to play patiently from behind.',
    outcome: 'Warning',
  },
  {
    step: '02',
    game: 'Game 1',
    phase: 'Mid-to-Late Clash',
    title: 'The Four-Enemy Johnson Crash',
    detail:
      'Driving across the map in tank form, I caught four enemy heroes clustered together and connected the stun. Our Core unloaded high damage to eliminate them.',
    outcome: 'Turning Point',
  },
  {
    step: '03',
    game: 'Game 1',
    phase: 'Final Push',
    title: 'Comeback Sealed — Semifinals Bound',
    detail:
      'With four opponents down, we marched straight through their defenses and closed out Game 1, punching our ticket to the semifinals.',
    outcome: 'Victory',
  },
  {
    step: '04',
    game: 'Game 2',
    phase: 'Pre-Match Shuffle',
    title: 'Basketball Conflict & Backup Swap',
    detail:
      'Right before Game 2, our Mage had to leave for a basketball match and our reliable Gold Laner was replaced by our backup player.',
    outcome: 'Warning',
  },
  {
    step: '05',
    game: 'Game 2',
    phase: 'Early to Late Game',
    title: 'Snowballing From Early Deaths',
    detail:
      'Our backup player got fed repeatedly from early game into late game. Every attempt we made to contest objectives ran into an over-leveled enemy squad.',
    outcome: 'Defeat',
  },
];
