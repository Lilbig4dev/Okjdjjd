import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Info,
  X,
  ClipboardList,
  BookOpen,
  SlidersHorizontal,
  Users,
} from 'lucide-react';

export interface BasketballSiteProps {
  onUnlock: () => void;
}

interface Drill {
  id: string;
  title: string;
  category: 'Shooting' | 'Offense' | 'Defense' | 'Transition' | 'Ball Handling';
  level: 'High School' | 'Collegiate' | 'Pro / Elite';
  duration: string;
  players: string;
  intensity: 'Medium' | 'High' | 'Game Speed';
  tagline: string;
  image?: string;
  overview: string;
  setup: string[];
  execution: string[];
  coachingPoints: string[];
  variations: string;
}

interface TacticalGuide {
  id: string;
  code: string;
  title: string;
  summary: string;
  readTime: string;
  topic: string;
  intro: string;
  principles: { heading: string; detail: string }[];
  checklist: string[];
}

const BASKETBALL_DRILLS: Drill[] = [
  {
    id: 'steve-nash-shooting',
    title: 'Steve Nash 20-Min Elite Shooting Circuit',
    category: 'Shooting',
    level: 'Collegiate',
    duration: '20 mins',
    players: '1-2 Players',
    intensity: 'Game Speed',
    tagline:
      'High-volume game-speed jumper progression through 5 perimeter spots and deceleration pull-ups.',
    image: '/src/assets/images/drill_shooting_workout_1797123561113.jpg',
    overview:
      'Developed by two-time MVP Steve Nash, this workout stresses continuous motion, quick rhythm footwork (1-2 and hop), and elevating on tired legs across all 5 primary shooting spots.',
    setup: [
      'Position 5 spots along the arc: Left corner, left wing, top of key, right wing, right corner.',
      'One shooter, one rebounder/passer with two basketballs.',
    ],
    execution: [
      'Round 1: Spot-up catch and shoot — 5 makes per spot (25 total makes).',
      'Round 2: One-dribble pull-ups going right, followed by one-dribble pull-ups going left — 4 makes per spot (20 makes).',
      'Round 3: Step-back deceleration counter jumpers from elbows and wings (15 makes).',
      'Finish: 10 consecutive free throws at 80%+ threshold.',
    ],
    coachingPoints: [
      'Keep hips dropped before receiving the pass; catch on the dip to conserve upward momentum.',
      'Footwork must be quiet and balanced — avoid drifting forward on perimeter release.',
      'Maintain follow-through wrist snap until the ball hits the cylinder.',
    ],
    variations: 'Add a trailing contest defender closing out with high hands on the catch.',
  },
  {
    id: 'spain-pnr',
    title: 'Spain Pick-and-Roll Secondary Screen Scheme',
    category: 'Offense',
    level: 'Pro / Elite',
    duration: '15 mins',
    players: '5 Players',
    intensity: 'Game Speed',
    tagline:
      'The modern European set creating an impossible defensive dilemma for drop-coverage centers.',
    image: '/src/assets/images/tactical_playbook_board_1797123561501.jpg',
    overview:
      'Also known as the Stack Pick & Roll, Spain action pairs an initial high ball screen with an immediate back-screen on the screening big man’s defender, obliterating standard drop and hedge defenses.',
    setup: [
      'Point Guard (1) at top of key with the ball.',
      'Center (5) sets high ball screen at 28 feet.',
      'Shooting Guard (2) sets up behind the roll line to back-screen 5’s defender.',
    ],
    execution: [
      '1 uses 5’s screen to turn the corner downhill toward the paint.',
      'As 5 rolls toward the rim, 2 suddenly sets a firm blind back-screen on defender X5.',
      '2 then flares directly out to the top of key or opposite wing for a wide-open catch-and-shoot 3.',
      '1 reads the drop: either finish at rim, lob to rolling 5, or skip to pop shooter 2.',
    ],
    coachingPoints: [
      'The back-screen angle must prevent X5 from dropping back into the paint.',
      'Guard 1 must hold their dribble and engage the primary rim protector before triggering the pass.',
      'Spacing in the corners must remain motionless to keep baseline helpers honest.',
    ],
    variations: 'Run as a quick-hitter out of side-out-of-bounds (SLOB) or after an angled drag screen.',
  },
  {
    id: 'continuous-transition',
    title: '3-on-2 to 2-on-1 Continuous Fast Break',
    category: 'Transition',
    level: 'High School',
    duration: '18 mins',
    players: '9-15 Players',
    intensity: 'High',
    tagline:
      'High-octane full-court transition drill developing defensive communication and lane spacing.',
    image: '/src/assets/images/hero_basketball_court_1797123559902.jpg',
    overview:
      'A staple transition drill across college basketball. Teaches offense how to exploit numbers advantages with wide lane running and quick kick-out passes while drilling tandem defensive communication.',
    setup: [
      'Two defenders set up in tandem (top and bottom of paint) on one end.',
      'Three offensive players attack downhill in transition from opposite baseline.',
      'Remaining players wait along sidelines at half court in pairs.',
    ],
    execution: [
      'Offense attacks 3-on-2 with middle ball-handler and two wide rim runners.',
      'On a shot attempt or turnover, whichever offensive player takes the shot or turns it over must sprint back on defense.',
      'The other two players become the defenders in a 2-on-1 sprint returning the opposite direction.',
      'Continuous rotation allows relentless high-tempo full-court conditioning.',
    ],
    coachingPoints: [
      'In 3-on-2, pass early before reaching the 3-point line to force top defender to commit.',
      'Tandem defense: Top defender halts ball, bottom defender covers first pass and communicates switch.',
      'Never give up a straight-line layup; force a contested perimeter shot.',
    ],
    variations: 'Limit offense to maximum 3 passes or a 7-second shot clock.',
  },
  {
    id: 'shell-drill-defense',
    title: '4-Man Defensive Shell: Gap Help & Closeouts',
    category: 'Defense',
    level: 'Collegiate',
    duration: '20 mins',
    players: '8 Players',
    intensity: 'High',
    tagline:
      'The gold standard for establishing man-to-man team positioning, ball-you-man triangle, and rotations.',
    overview:
      'Builds foundational team defense habits: jumping to the ball on every pass, positioning one pass away in the gap, and establishing weak-side help at the midpoint line.',
    setup: [
      '4 offensive perimeter players spaced around arc (two wings, two slots).',
      '4 defenders matched up inside the 3-point line.',
    ],
    execution: [
      'Phase 1: Pass-only. Offense swings the ball rapidly around the perimeter; defense jumps to ball, gap, and help-line.',
      'Phase 2: One-dribble drive into the gap. On-ball defender slides while help defender shows chest and stunt-recovers.',
      'Phase 3: Live play with 12-second shot clock. Defense must earn 3 stops in a row to rotate out.',
    ],
    coachingPoints: [
      'Every defender must verbally call out "BALL", "GAP", or "HELP" with authority.',
      'Closeouts must feature chop-steps with high contest hand and dropped hips to prevent blow-bys.',
      'Weak-side defenders must have two feet inside the paint with vision on both man and ball.',
    ],
    variations: 'Add skip passes across the diagonal to test cross-court emergency closeouts.',
  },
  {
    id: 'steph-curry-relocation',
    title: 'Steph Curry 5-Spot Relocation & Conditioning',
    category: 'Shooting',
    level: 'Pro / Elite',
    duration: '15 mins',
    players: '1-3 Players',
    intensity: 'Game Speed',
    tagline:
      'High-intensity perimeter relocation shooting mimicking off-ball flare cuts and baseline sprints.',
    overview:
      'Focuses on the art of shooting with an elevated heart rate. Rather than static spot-up jumpers, the shooter must sprint to relocate around screens, plant their inside foot, and square their shoulders instantly.',
    setup: [
      'Two cones placed on the wings, one at the nail, two in the corners.',
      'Shooter begins under the rim, sprint out around wing cone to receive pass.',
    ],
    execution: [
      'Shooter sprints around cone 1, catches, squares in air, and fires.',
      'Immediately follows through, taps the painted circle, and sprints to opposite corner.',
      'Target: 50 makes in under 8 minutes with sub-35% fatigue degradation.',
    ],
    coachingPoints: [
      'Dip the basketball simultaneously with the plant foot strike for maximum elastic energy.',
      'Shoulders should remain relaxed and square to the target; avoid leaning back on deep attempts.',
    ],
    variations: 'Include pump-fake, side-dribble escape into a 15-foot mid-range jumper.',
  },
  {
    id: 'horns-flare-slip',
    title: 'Horns Set: Flare & Slip Option Series',
    category: 'Offense',
    level: 'Collegiate',
    duration: '15 mins',
    players: '5 Players',
    intensity: 'Game Speed',
    tagline:
      'A versatile high-post two-big alignment that exploits defensive switching and overplaying.',
    overview:
      'Horns spacing opens up wide driving lanes down the middle of the floor while providing immediate flare-screen looks for your premier 3-point sniper.',
    setup: [
      'Point Guard (1) brings ball up center.',
      'Bigs (4 & 5) occupy the high elbows on either side of free-throw line.',
      'Wings (2 & 3) in deep corners for floor balance.',
    ],
    execution: [
      '1 initiates by engaging 4’s elbow screen.',
      'As 1 comes off 4, 5 unexpectedly sprints across to set a flare screen for 4 on the weakside.',
      'Simultaneously, 5 slips hard to the rim if both defenders switch onto 4.',
    ],
    coachingPoints: [
      'The screener must make genuine shoulder contact with the defender.',
      'Point guard must keep head up and deliver zip passes off the live dribble.',
    ],
    variations: 'Horns "Down" where bigs set down-screens for corner wings curling to the top.',
  },
  {
    id: 'two-ball-handle-lab',
    title: 'Kyrie Irving Two-Ball Handle & Rhythm Lab',
    category: 'Ball Handling',
    level: 'High School',
    duration: '12 mins',
    players: '1 Player',
    intensity: 'Medium',
    tagline:
      'Stationary and moving dual-ball pound series isolating fingertip dexterity and weak-hand mastery.',
    overview:
      'Develops supreme hand-eye coordination, balance, and fingertip tactile sensitivity so dribbling becomes a subconscious instinct in high-pressure games.',
    setup: [
      'One athlete with two official regulation size-7 basketballs.',
      'Free-throw lane or half-court space.',
    ],
    execution: [
      'Part 1 (Stationary): 50 simultaneous high pounds, 50 alternating low ankle-height micro-pounds.',
      'Part 2 (Crossovers): One ball crosses over low in front while the other pushes behind the back simultaneously.',
      'Part 3 (Moving): Full court glide dribble maintaining identical bounce tempo with both hands.',
    ],
    coachingPoints: [
      'Keep chest tall and eyes focused on the rim or coach; never look down at the basketballs.',
      'Pound the ball with enough force that it returns to hand level without pulling upward.',
    ],
    variations: 'Wear heavy leather resistance gloves or blinders for amplified neurological adaptation.',
  },
  {
    id: 'diamond-press',
    title: 'Full-Court 1-2-1-1 Diamond Trap Architecture',
    category: 'Defense',
    level: 'Collegiate',
    duration: '22 mins',
    players: '10 Players',
    intensity: 'High',
    tagline:
      'High-pressure turnover-generation system forcing sideline speed traps and frantic passes.',
    overview:
      'An aggressive full-court trapping scheme designed to turn games around in 3-minute runs by trapping the inbounder and baiting errant overhead skip passes.',
    setup: [
      'Top of diamond (1) on the inbounds passer.',
      'Wings (2 and 3) positioned on the free-throw line extended.',
      'Midpoint interceptor (4) at center circle; Goalie (5) protecting the rim.',
    ],
    execution: [
      'Allow inbound pass to corner or wing, then 1 and on-ball wing sprint to form a clamp trap.',
      'Trappers keep hands high and wide without reaching or fouling.',
      'Center safety 4 reads the passer’s eyes and intercepts floated lob passes.',
    ],
    coachingPoints: [
      'Never foul in the trap; the trap’s job is simply to force a 5-second violation or panicked throw.',
      'Goalie 5 must always stay between the deepest offensive player and the basket.',
    ],
    variations: 'Run as a 2-2-1 soft containment zone when protecting a fourth-quarter lead.',
  },
];

interface PlaybookScheme {
  id: string;
  shortName: string;
  name: string;
  category: string;
  tempo: string;
  description: string;
  readSummary: string;
  positions: {
    label: string;
    role: string;
    step1: { x: number; y: number };
    step2: { x: number; y: number };
    step3: { x: number; y: number };
  }[];
  ballPos: {
    step1: { x: number; y: number };
    step2: { x: number; y: number };
    step3: { x: number; y: number };
  };
  notes: string[];
}

const PLAYBOOK_SCHEMES: PlaybookScheme[] = [
  {
    id: 'spain-pnr-play',
    shortName: 'Spain PnR',
    name: 'Stack Spain Pick & Roll',
    category: 'Modern NBA Motion',
    tempo: 'Half-Court Strike',
    description: 'High ball screen with weakside shooter back-screening the roll big man.',
    readSummary:
      'If defense drops, PG pulls up. If defense blitzes, 5 rolls for alley-oop or 2 catches wide-open 3.',
    positions: [
      { label: '1', role: 'Point Guard', step1: { x: 50, y: 78 }, step2: { x: 42, y: 60 }, step3: { x: 38, y: 44 } },
      { label: '2', role: 'Shooter (Backscreen)', step1: { x: 48, y: 55 }, step2: { x: 50, y: 48 }, step3: { x: 74, y: 75 } },
      { label: '3', role: 'Corner Spacer', step1: { x: 12, y: 80 }, step2: { x: 10, y: 82 }, step3: { x: 10, y: 82 } },
      { label: '4', role: 'Dunkers Spot', step1: { x: 88, y: 80 }, step2: { x: 86, y: 78 }, step3: { x: 84, y: 45 } },
      { label: '5', role: 'Primary Screener', step1: { x: 56, y: 72 }, step2: { x: 52, y: 52 }, step3: { x: 50, y: 28 } },
    ],
    ballPos: {
      step1: { x: 50, y: 76 },
      step2: { x: 42, y: 58 },
      step3: { x: 50, y: 30 },
    },
    notes: [
      'Screen angle must be steep to drive ballhandler downhill toward their dominant hand.',
      'Back-screener 2 must make solid body contact before popping outside the arc.',
      'Weakside 4 and 3 freeze their defenders along the baseline.',
    ],
  },
  {
    id: 'horns-flare-play',
    shortName: 'Horns Flare',
    name: 'Horns High Flare & Slip Action',
    category: 'Spacing & Pace',
    tempo: 'Early Clock Quick-Hitter',
    description: 'Double elbow alignment leading to simultaneous flare screen and rim slip.',
    readSummary:
      'Exploits switching defense by catching the hedging center out of recovery position.',
    positions: [
      { label: '1', role: 'Lead Guard', step1: { x: 50, y: 82 }, step2: { x: 34, y: 68 }, step3: { x: 30, y: 55 } },
      { label: '2', role: 'Corner Sniper', step1: { x: 12, y: 84 }, step2: { x: 14, y: 84 }, step3: { x: 15, y: 70 } },
      { label: '3', role: 'Wing Cutter', step1: { x: 88, y: 84 }, step2: { x: 86, y: 80 }, step3: { x: 82, y: 62 } },
      { label: '4', role: 'Elbow Flare Big', step1: { x: 36, y: 56 }, step2: { x: 58, y: 64 }, step3: { x: 70, y: 74 } },
      { label: '5', role: 'Elbow Screener / Slip', step1: { x: 64, y: 56 }, step2: { x: 54, y: 62 }, step3: { x: 50, y: 25 } },
    ],
    ballPos: {
      step1: { x: 50, y: 80 },
      step2: { x: 34, y: 66 },
      step3: { x: 70, y: 72 },
    },
    notes: [
      'Elbow bigs must flash hard to the nail to create wide driving lanes.',
      'If defender X5 helps early on the drive, 5 immediately slips to the rim for uncontested finish.',
      'Shooter 4 has green light on the flare catch.',
    ],
  },
  {
    id: 'hammer-corner-3',
    shortName: 'Hammer Corner 3',
    name: 'Hammer Weakside Corner 3 Action',
    category: 'San Antonio Classic',
    tempo: 'Late Clock Execution',
    description: 'Baseline drive with a blind pin-down screen for a pinpoint corner 3-pointer.',
    readSummary:
      'Made famous by Gregg Popovich. Defensive rotation naturally collapses toward ball, leaving corner unprotected.',
    positions: [
      { label: '1', role: 'Penetrator', step1: { x: 30, y: 72 }, step2: { x: 22, y: 50 }, step3: { x: 22, y: 25 } },
      { label: '2', role: 'Corner Shooter', step1: { x: 72, y: 65 }, step2: { x: 80, y: 74 }, step3: { x: 90, y: 86 } },
      { label: '3', role: 'Hammer Screener', step1: { x: 58, y: 45 }, step2: { x: 76, y: 60 }, step3: { x: 84, y: 68 } },
      { label: '4', role: 'Top Safety', step1: { x: 50, y: 84 }, step2: { x: 50, y: 82 }, step3: { x: 48, y: 78 } },
      { label: '5', role: 'Trail Big', step1: { x: 38, y: 45 }, step2: { x: 40, y: 38 }, step3: { x: 45, y: 30 } },
    ],
    ballPos: {
      step1: { x: 30, y: 70 },
      step2: { x: 22, y: 48 },
      step3: { x: 90, y: 84 },
    },
    notes: [
      'Ballhandler 1 must drive aggressively to the baseline to draw both help defenders.',
      'Screener 3 sets the pin-down screen on defender X2 just as 1 hits the baseline.',
      'The pass is a high-velocity drift pass delivered just past the backboard stanchion.',
    ],
  },
];

const TACTICAL_GUIDES: TacticalGuide[] = [
  {
    id: 'drop-coverage-guide',
    code: 'GUIDE 01',
    title: 'Solving Modern Drop Coverage in the Pick-and-Roll',
    summary:
      'How guards can use snake dribbles, deceleration stops, and pocket passes when opposing centers protect the rim in deep drop positioning.',
    readTime: '12 min read',
    topic: 'NCAA Offensive Tactics',
    intro:
      'Deep drop coverage concedes the mid-range window while sealing off the paint and roll lane. Beating it requires controlling the trailing guard on your hip before forcing the center to make an early vertical commitment.',
    principles: [
      {
        heading: '1. Hostage / Jail Dribble Control',
        detail:
          'Turn the corner tightly off the screener’s shoulder and immediately veer back into the trailing defender’s path to put them on your hip ("in jail").',
      },
      {
        heading: '2. Snake Dribble Across the Nail',
        detail:
          'When the dropping center angles toward the strong-side elbow, cross laterally toward the middle of the lane to force the big to flip their hips twice.',
      },
      {
        heading: '3. Floater vs. Pocket Pass Read',
        detail:
          'Watch the drop big’s heels: if their heels drop past the dotted line, rise for a balanced 10-foot floater; if they step up, fire a low bounce pocket pass to the short roll.',
      },
    ],
    checklist: [
      'Screen angle set flat toward the sideline to widen the snake lane.',
      'Weak-side tag defender occupied by a 40%+ corner shooter.',
      'Guard keeps dribble alive into the paint rather than picking up at the elbow.',
    ],
  },
  {
    id: 'transition-defense-guide',
    code: 'GUIDE 02',
    title: 'Five Non-Negotiable Rules of Team Transition Defense',
    summary:
      'Protecting against leak-outs, organizing the retreat tandem, stopping the ball before the 3-point line, and loading to the level of the ball.',
    readTime: '8 min read',
    topic: 'Defensive Systems',
    intro:
      'Elite half-court defenses still bleed points when transition rules are vague. Assign clear responsibilities before the shot goes up so all five players react without hesitation.',
    principles: [
      {
        heading: '1. Immediate Safety Trigger',
        detail:
          'The designated safety sprints back past the free-throw line the instant the shot leaves the shooter’s hand — never watching flight trajectory.',
      },
      {
        heading: '2. Protect the Rim First, Ball Second',
        detail:
          'First defender back owns the paint circle; second defender stops the ball outside the arc before matching up to specific jerseys.',
      },
      {
        heading: '3. Point and Communicate Cross-Matches',
        detail:
          'Loudly point to the nearest threat ("I got ball!", "I got left wing!") rather than chasing your original assignment across the floor.',
      },
    ],
    checklist: [
      'Zero straight-line rim runs allowed in the first 4 seconds of possession.',
      'Ball stopped above the break to neutralize drag-screen momentum.',
      'Weak-side trailers sprint to the nail before fanning out to shooters.',
    ],
  },
  {
    id: 'jump-shot-biomechanics-guide',
    code: 'GUIDE 03',
    title: 'Biomechanical Efficiency in the Jump Shot Catch',
    summary:
      'Examining lower-half energy transfer, early hand preparation, and consistent release apex height for youth and varsity athletes.',
    readTime: '10 min read',
    topic: 'Biomechanics Lab',
    intro:
      'Most shooting misses happen before the ball even rises past the waist. Clean energy transfer begins in the final two steps into the catch.',
    principles: [
      {
        heading: '1. Hips Loaded Before Ball Arrival',
        detail:
          'Drop hips and load the ankles while the pass is in mid-air so the catch flows directly into upward extension without a wasted pause.',
      },
      {
        heading: '2. Seamless One-Motion Lift',
        detail:
          'Synchronize knee extension with elbow elevation so the basketball moves upward in one fluid path rather than hitching at the forehead.',
      },
      {
        heading: '3. Consistent Guide-Hand Separation',
        detail:
          'Keep the off-hand thumb quiet through the release window so horizontal spin stays pure and arc stays repeatable at 45–50 degrees.',
      },
    ],
    checklist: [
      'Feet land balanced and shoulder-width with subtle natural turn toward shooting hip.',
      'Eyes lock onto the back rim hook before catching the pass.',
      'Hold follow-through goose-neck until the shot clears the net.',
    ],
  },
];

type SectionId = 'playbook' | 'drills' | 'workout-lab' | 'coaching-guides';

export function BasketballSite({ onUnlock }: BasketballSiteProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDrill, setSelectedDrill] = useState<Drill | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<TacticalGuide | null>(null);
  const [activePlay, setActivePlay] = useState<PlaybookScheme>(PLAYBOOK_SCHEMES[0]);
  const [playStep, setPlayStep] = useState<1 | 2 | 3>(1);
  const [activeTab, setActiveTab] = useState<SectionId>('playbook');

  // Workout calculator state
  const [calcPosition, setCalcPosition] = useState<'Guard' | 'Wing' | 'Post'>('Guard');
  const [calcDuration, setCalcDuration] = useState<number>(30);
  const [calcFocus, setCalcFocus] = useState<'Shooting' | 'Handle' | 'Defense'>('Shooting');

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileSearchInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedDrill) setSelectedDrill(null);
        else if (selectedGuide) setSelectedGuide(null);
        else if (mobileSearchOpen) setMobileSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDrill, selectedGuide, mobileSearchOpen]);

  const handleSearchCheck = (val: string) => {
    const cleaned = val.trim();
    if (cleaned === '5750') {
      onUnlock();
      return true;
    }
    return false;
  };

  const handleSearchChange = (next: string) => {
    setSearchQuery(next);
    if (next.trim() === '5750') {
      onUnlock();
    }
  };

  const scrollToSection = (id: SectionId) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (handleSearchCheck(searchQuery)) {
      return;
    }
    if (searchQuery.trim().length > 0) {
      setMobileSearchOpen(false);
      scrollToSection('drills');
    }
  };

  const filteredDrills = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return BASKETBALL_DRILLS.filter((drill) => {
      const matchesCat = selectedCategory === 'All' || drill.category === selectedCategory;
      const matchesText =
        q === '' ||
        drill.title.toLowerCase().includes(q) ||
        drill.tagline.toLowerCase().includes(q) ||
        drill.overview.toLowerCase().includes(q) ||
        drill.category.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [searchQuery, selectedCategory]);

  const workoutMetrics = useMemo(() => {
    const shotsPerMin = calcPosition === 'Guard' ? 9 : calcPosition === 'Wing' ? 8 : 7;
    const totalAttempts = calcDuration * shotsPerMin;
    const targetEfg =
      calcFocus === 'Shooting'
        ? calcPosition === 'Post'
          ? '74%'
          : '70%'
        : calcFocus === 'Handle'
        ? '66%'
        : '65%';
    return { shotsPerMin, totalAttempts, targetEfg };
  }, [calcDuration, calcFocus, calcPosition]);

  const categories = ['All', 'Shooting', 'Offense', 'Defense', 'Transition', 'Ball Handling'];
  const durationPresets = [15, 30, 45, 60];

  return (
    <div
      ref={scrollContainerRef}
      className="h-full w-full overflow-y-auto bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white relative scroll-smooth"
    >
      {/* ── Top Bar (Compact 56px mobile height, full desktop nav + search) ── */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto h-14 px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 shrink-0 text-left focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-md shadow-orange-600/30">
              CV
            </div>
            <span className="font-extrabold text-base sm:text-lg text-white font-['Barlow_Condensed',sans-serif] uppercase tracking-wider whitespace-nowrap">
              COURTVISION <span className="text-orange-500 font-semibold">HOOPS</span>
            </span>
          </button>

          {/* Zone 2: Desktop Nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection('playbook')}
              className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
            >
              Playbook Board
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('drills')}
              className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
            >
              Drills & Skills
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('workout-lab')}
              className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
            >
              Workout Planner
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('coaching-guides')}
              className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
            >
              Tactical Guides
            </button>
          </nav>

          {/* Zone 3: Desktop Header Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:block relative w-full max-w-xs lg:max-w-sm"
          >
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search drills, plays, schemes..."
                className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-lg pl-9 pr-16 py-1.5 text-xs text-slate-200 placeholder-slate-500 transition-all outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-14 p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* Zone 3 (Mobile): Clean 44x44 Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={mobileSearchOpen ? 'Close search' : 'Search drills and plays'}
            aria-expanded={mobileSearchOpen}
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-300 hover:text-white active:bg-slate-800/80 transition-colors"
          >
            {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Expandable Search Drawer */}
        {mobileSearchOpen && (
          <div className="md:hidden border-t border-slate-800/90 bg-slate-950 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search drills, plays, schemes..."
                  className="w-full min-h-[44px] bg-slate-900 border border-slate-700 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-xl pl-10 pr-9 py-2 text-base text-white placeholder-slate-400 outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-4 bg-orange-600 active:bg-orange-700 text-white text-sm font-semibold rounded-xl whitespace-nowrap shrink-0"
              >
                Go
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ── Main Content Container ── */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-4 pb-8 sm:py-8 flex flex-col gap-10 sm:gap-12">
        {/* ── Hero Section ── */}
        <section className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/hero_basketball_court_1797123559902.jpg"
              alt="Basketball Training Facility Court"
              className="w-full h-full object-cover object-center opacity-35 sm:opacity-40 brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/60 sm:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 px-4 py-6 sm:px-8 sm:py-10 md:px-12 md:py-14 max-w-3xl flex flex-col gap-4 sm:gap-6">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-orange-400 uppercase tracking-widest">
              <span>Coaching Repository</span>
              <span aria-hidden="true">·</span>
              <span>NBA & NCAA Standards</span>
            </div>

            <h1 className="text-[28px] leading-[1.08] sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-['Barlow_Condensed',sans-serif] uppercase text-balance">
              The Open Basketball Tactical & Player Development Hub
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Structured drill progressions, animated set-play diagrams, and game-speed workout routines engineered for high school, collegiate, and elite programs.
            </p>

            {/* Prominent Hero Search Input (16px on mobile to prevent iOS Safari zoom) */}
            <form onSubmit={handleSearchSubmit} className="mt-1 flex flex-col sm:flex-row gap-2.5 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search drills, plays, skills..."
                  className="w-full min-h-[48px] bg-slate-900/95 backdrop-blur border border-slate-700 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl pl-11 pr-10 py-3 text-base sm:text-sm text-white placeholder-slate-400 outline-none transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-orange-600/30 whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
              >
                <span>Find Resources</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Filter Prompts (Horizontally scrollable on narrow mobile screens) */}
            <div className="flex items-center gap-3 text-xs text-slate-400 overflow-x-auto [&::-webkit-scrollbar]:hidden pb-0.5 -mx-1 px-1">
              <span className="text-slate-500 whitespace-nowrap shrink-0">Popular:</span>
              {[
                { label: 'Shooting Routine', query: 'Shooting' },
                { label: 'Spain Pick & Roll', query: 'Spain' },
                { label: 'Shell Defense', query: 'Defense' },
                { label: 'Horns Sets', query: 'Horns' },
              ].map((item, idx) => (
                <React.Fragment key={item.label}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-700 shrink-0">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery(item.query);
                      scrollToSection('drills');
                    }}
                    className="py-1.5 text-slate-300 hover:text-orange-400 active:text-orange-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── Interactive Tactical Playbook Board ── */}
        <section id="playbook" className="scroll-mt-16 flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-orange-400 font-semibold uppercase tracking-wider">
                <span>Interactive Board</span>
                <span aria-hidden="true">·</span>
                <span>Visual Play Breakdown</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                CourtVision Playbook Engine
              </h2>
            </div>

            {/* Play selection tabs (Smooth horizontal scroll on mobile, touch-friendly) */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto [&::-webkit-scrollbar]:hidden">
              {PLAYBOOK_SCHEMES.map((play) => (
                <button
                  key={play.id}
                  type="button"
                  onClick={() => {
                    setActivePlay(play);
                    setPlayStep(1);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    activePlay.id === play.id
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 active:bg-slate-800'
                  }`}
                >
                  <span className="sm:hidden">{play.shortName}</span>
                  <span className="hidden sm:inline">{play.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left Court Canvas / SVG Representation */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center justify-between sm:justify-start gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 tracking-wide">
                    {activePlay.name}
                  </span>
                  <span className="hidden sm:inline text-xs text-slate-600">·</span>
                  <span className="text-xs text-orange-400 font-mono tabular-nums whitespace-nowrap shrink-0">
                    Phase {playStep}/3
                  </span>
                </div>

                {/* Step stepper buttons (Full width 3-col on mobile for easy thumb tapping) */}
                <div className="grid grid-cols-3 sm:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 w-full sm:w-auto">
                  {(
                    [
                      { step: 1, label: '1. Set' },
                      { step: 2, label: '2. Action' },
                      { step: 3, label: '3. Finish' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setPlayStep(item.step)}
                      className={`min-h-[38px] sm:min-h-[32px] px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                        playStep === item.step
                          ? 'bg-orange-600 text-white'
                          : 'text-slate-400 hover:text-white active:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Realistic Basketball Half-Court SVG with Animated Position Indicators */}
              <div className="relative aspect-[4/3] w-full bg-[#1e293b]/70 rounded-xl overflow-hidden border border-slate-800/80 shadow-inner">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-600">
                  {/* Half-Court Boundary */}
                  <rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" strokeWidth="1" />

                  {/* Key / Paint */}
                  <rect
                    x="35"
                    y="2"
                    width="30"
                    height="40"
                    fill="#0f172a"
                    fillOpacity="0.6"
                    stroke="currentColor"
                    strokeWidth="1"
                  />

                  {/* Free Throw Circle */}
                  <circle cx="50" cy="42" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
                  <line x1="36" y1="42" x2="64" y2="42" stroke="currentColor" strokeWidth="1" />

                  {/* Restricted Arc & Rim */}
                  <path d="M 44,2 A 6,6 0 0,0 56,2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle
                    cx="50"
                    cy="8"
                    r="2.8"
                    fill="#ea580c"
                    fillOpacity="0.3"
                    stroke="#ea580c"
                    strokeWidth="1"
                  />
                  <line x1="43" y1="4" x2="57" y2="4" stroke="#ffffff" strokeWidth="2" />

                  {/* 3-Point Line (Arc & Corners) */}
                  <line x1="8" y1="2" x2="8" y2="28" stroke="currentColor" strokeWidth="1" />
                  <line x1="92" y1="2" x2="92" y2="28" stroke="currentColor" strokeWidth="1" />
                  <path d="M 8,28 A 46,46 0 0,0 92,28" fill="none" stroke="currentColor" strokeWidth="1" />

                  {/* Half-Court Line & Center Circle */}
                  <line x1="2" y1="96" x2="98" y2="96" stroke="currentColor" strokeWidth="1" />
                  <path d="M 38,96 A 12,12 0 0,1 62,96" fill="none" stroke="currentColor" strokeWidth="1" />

                  {/* Dynamic Basketball Location */}
                  {(() => {
                    const b =
                      playStep === 1
                        ? activePlay.ballPos.step1
                        : playStep === 2
                        ? activePlay.ballPos.step2
                        : activePlay.ballPos.step3;
                    return (
                      <g className="transition-all duration-500 ease-out">
                        <circle cx={b.x} cy={b.y} r="2.8" fill="#f97316" stroke="#ffffff" strokeWidth="0.8" />
                        <text
                          x={b.x}
                          y={b.y + 1}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="2"
                          fontWeight="bold"
                        >
                          ●
                        </text>
                      </g>
                    );
                  })()}

                  {/* Player Nodes */}
                  {activePlay.positions.map((pos) => {
                    const coords =
                      playStep === 1 ? pos.step1 : playStep === 2 ? pos.step2 : pos.step3;
                    return (
                      <g key={pos.label} className="transition-all duration-500 ease-out">
                        <circle
                          cx={coords.x}
                          cy={coords.y}
                          r="4.2"
                          fill={pos.label === '1' ? '#ea580c' : '#2563eb'}
                          stroke="#ffffff"
                          strokeWidth="1.2"
                          className="drop-shadow-md"
                        />
                        <text
                          x={coords.x}
                          y={coords.y + 1.4}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="3.8"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {pos.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Court Legend + Next Phase Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-600 inline-block" />
                    <span>Ballhandler (1)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                    <span>Teammates (2-5)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 border border-white inline-block" />
                    <span>Ball</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayStep((prev) => ((prev % 3) + 1) as 1 | 2 | 3)}
                  className="min-h-[44px] sm:min-h-[36px] w-full sm:w-auto px-4 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-orange-400 hover:text-orange-300 font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Next Phase</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Playbook Detail & Coaching Notes */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-orange-400 uppercase tracking-wider">
                    {activePlay.category}
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">{activePlay.tempo}</span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{activePlay.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    {activePlay.description}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-1">
                    <Info className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>Primary Read & Advantage</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{activePlay.readSummary}</p>
                </div>

                {/* Player Responsibilities List */}
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Role Assignments
                  </span>
                  <div className="space-y-1.5">
                    {activePlay.positions.map((p) => (
                      <div
                        key={p.label}
                        className="flex items-center justify-between text-xs py-2 px-3 bg-slate-950/50 rounded-lg border border-slate-800/60"
                      >
                        <span className="font-bold text-orange-400 font-mono tabular-nums">
                          Spot {p.label}
                        </span>
                        <span className="text-slate-300 text-right">{p.role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tactical Execution Rules */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Key Execution Rules
                  </span>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed">
                    {activePlay.notes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-orange-500 font-bold">·</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <span className="text-slate-500 font-mono">
                  Playbook ID: #CV-{activePlay.id.slice(0, 5)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = ((playStep % 3) + 1) as 1 | 2 | 3;
                    setPlayStep(next);
                  }}
                  className="min-h-[44px] sm:min-h-[36px] w-full sm:w-auto px-4 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-100 rounded-xl font-semibold transition-colors tabular-nums"
                >
                  Advance Step ({playStep}/3)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Drills & Practice Repository Section ── */}
        <section id="drills" className="scroll-mt-16 flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-orange-400 font-semibold uppercase tracking-wider">
                <span>Skill Progression</span>
                <span aria-hidden="true">·</span>
                <span>Coaching Library</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                Standardized Drill Library
              </h2>
            </div>

            {/* Category Segmented Tabs (Horizontally scrollable on mobile) */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto [&::-webkit-scrollbar]:hidden">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 active:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Drill Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredDrills.map((drill) => (
              <button
                key={drill.id}
                type="button"
                onClick={() => setSelectedDrill(drill)}
                className="group text-left cursor-pointer bg-slate-900 border border-slate-800 hover:border-orange-500/50 active:scale-[0.99] rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between hover:shadow-xl hover:shadow-orange-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="w-full">
                  {/* Clean, unobstructed thumbnail */}
                  <div className="relative aspect-[16/10] w-full bg-slate-800 overflow-hidden">
                    {drill.image ? (
                      <img
                        src={drill.image}
                        alt={drill.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
                        <Activity className="w-10 h-10 text-slate-700 group-hover:text-orange-500/50 transition-colors" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-900/70 to-transparent" />
                  </div>

                  {/* Body Content with clean unboxed metadata */}
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider">
                      <span className="text-orange-400">{drill.category}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-400">{drill.level}</span>
                    </div>
                    <h3 className="font-bold text-base text-white group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug">
                      {drill.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {drill.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Footer with Meta */}
                <div className="w-full px-4 py-3 bg-slate-950/50 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {drill.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-500" />
                      {drill.players}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 text-orange-400 font-semibold group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                    <span>Plan</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredDrills.length === 0 && (
            <div className="p-8 sm:p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center gap-3">
              <Search className="w-8 h-8 text-slate-600" />
              <p className="text-base font-semibold text-slate-300">
                No basketball drills match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs text-slate-500 max-w-sm">
                Try searching for &ldquo;Shooting&rdquo;, &ldquo;Pick and roll&rdquo;, &ldquo;Defense&rdquo;, or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 min-h-[44px] px-5 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-xs font-semibold text-white rounded-xl transition-colors"
              >
                Reset Search
              </button>
            </div>
          )}
        </section>

        {/* ── Workout & Shootaround Calculator ── */}
        <section
          id="workout-lab"
          className="scroll-mt-16 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-slate-800 pb-5 sm:pb-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-orange-400 font-semibold uppercase tracking-wider">
                <span>Interactive Tool</span>
                <span aria-hidden="true">·</span>
                <span>Player Development</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                Game-Speed Workout Planner
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Configure your practice parameters to generate structured shooting targets, shot volume, and rep pacing.
              </p>
            </div>

            {/* Position Segmented Select (Full-width 3-col on mobile) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full md:w-auto">
              <span className="text-xs text-slate-400 font-medium">Position:</span>
              <div className="grid grid-cols-3 sm:flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800 w-full sm:w-auto">
                {(['Guard', 'Wing', 'Post'] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setCalcPosition(pos)}
                    className={`min-h-[40px] sm:min-h-[34px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                      calcPosition === pos
                        ? 'bg-orange-600 text-white'
                        : 'text-slate-400 hover:text-white active:bg-slate-800'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-5 sm:pt-6">
            {/* Control 1: Duration Presets + Slider */}
            <div className="flex flex-col gap-3.5 p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Workout Duration</span>
                <span className="text-xs font-bold text-orange-400 font-mono tabular-nums">
                  {calcDuration} Minutes
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {durationPresets.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setCalcDuration(mins)}
                    className={`min-h-[38px] text-xs font-semibold font-mono tabular-nums rounded-lg border transition-colors ${
                      calcDuration === mins
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={15}
                max={60}
                step={5}
                value={calcDuration}
                aria-label="Workout duration in minutes"
                onChange={(e) => setCalcDuration(Number(e.target.value))}
                className="w-full accent-orange-600 bg-slate-800 rounded-lg h-2.5 cursor-pointer"
              />
            </div>

            {/* Control 2: Skill Focus */}
            <div className="flex flex-col gap-3 p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-300">Skill Priority</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Shooting', 'Handle', 'Defense'] as const).map((focus) => (
                  <button
                    key={focus}
                    type="button"
                    onClick={() => setCalcFocus(focus)}
                    className={`min-h-[44px] py-2 text-xs font-semibold rounded-xl border transition-colors ${
                      calcFocus === focus
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {focus}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-400 leading-relaxed">
                {calcFocus === 'Shooting'
                  ? 'High-rep spot up, off-dribble, and stepback jump shots.'
                  : calcFocus === 'Handle'
                  ? 'Pressure crossovers, change-of-pace, and live paint reads.'
                  : 'Stance slide intervals, closeout recovery, and boxouts.'}
              </span>
            </div>

            {/* Generated Metric Targets */}
            <div className="p-4 bg-gradient-to-br from-orange-950/35 to-slate-950/80 rounded-xl border border-orange-800/40 flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-orange-400 uppercase tracking-widest">
                  Target Outcomes
                </span>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <span className="text-[11px] text-slate-400">Total Attempts</span>
                    <p className="text-xl sm:text-2xl font-black text-white font-mono tabular-nums mt-0.5">
                      {workoutMetrics.totalAttempts}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400">Target Efficiency</span>
                    <p className="text-xl sm:text-2xl font-black text-emerald-400 font-mono tabular-nums mt-0.5">
                      {workoutMetrics.targetEfg} eFG
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span className="tabular-nums">Pacing: ~{workoutMetrics.shotsPerMin} shots/min</span>
                <span className="text-orange-400 font-semibold whitespace-nowrap">
                  {calcPosition} Protocol
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tactical Coaching Articles (Interactive Cards) ── */}
        <section id="coaching-guides" className="scroll-mt-16 flex flex-col gap-5 sm:gap-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-orange-400 font-semibold uppercase tracking-wider">
              <span>Coaching Insights</span>
              <span aria-hidden="true">·</span>
              <span>Tactical Fundamentals</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
              Tactical Field Guides & Coaching Rules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TACTICAL_GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedGuide(guide)}
                className="group text-left p-5 bg-slate-900 border border-slate-800 hover:border-orange-500/50 active:scale-[0.99] rounded-2xl flex flex-col justify-between gap-4 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-orange-400 font-mono font-bold">{guide.code}</span>
                  <h3 className="font-bold text-base text-white group-hover:text-orange-400 transition-colors leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{guide.summary}</p>
                </div>
                <div className="w-full text-xs text-slate-500 font-medium pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <span>
                    {guide.readTime} · {guide.topic}
                  </span>
                  <span className="text-orange-400 font-semibold flex items-center gap-0.5 shrink-0">
                    Read
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* ── Quiet Footer (Extra bottom padding on mobile for bottom tab bar) ── */}
      <footer className="mt-8 sm:mt-14 bg-slate-950 border-t border-slate-800/80 px-4 md:px-8 pt-7 pb-24 md:py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
            <span className="font-bold text-slate-300 font-['Barlow_Condensed',sans-serif] uppercase tracking-wider">
              COURTVISION HOOPS
            </span>
            <span className="hidden sm:inline">·</span>
            <span>The Open Basketball Tactical & Player Development Hub</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span>FIBA / NCAA / NBA Dimensions</span>
            <span>·</span>
            <span>v4.2</span>
          </div>
        </div>
      </footer>

      {/* ── Mobile Bottom Tab Bar (Thumb-reachable 4-item navigation, md:hidden) ── */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur border-t border-slate-800/90 px-2 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-14 max-w-md mx-auto">
          {(
            [
              { id: 'playbook', label: 'Playbook', icon: ClipboardList },
              { id: 'drills', label: 'Drills', icon: Activity },
              { id: 'workout-lab', label: 'Workout', icon: SlidersHorizontal },
              { id: 'coaching-guides', label: 'Guides', icon: BookOpen },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-orange-400' : 'text-slate-400 active:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-semibold tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── Drill Detail Bottom Sheet (Mobile) / Modal (Desktop) ── */}
      {selectedDrill && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedDrill(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1 rounded-full bg-slate-700" />
            </div>

            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-3 px-5 sm:px-7 pt-3 sm:pt-6 pb-4 border-b border-slate-800/80 shrink-0">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-orange-400 font-semibold uppercase tracking-wider">
                  <span>{selectedDrill.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedDrill.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedDrill.duration}</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-white mt-1 leading-snug">
                  {selectedDrill.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDrill(null)}
                aria-label="Close drill plan"
                className="min-w-[44px] min-h-[44px] -mr-2 -mt-1 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-5 flex flex-col gap-5">
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                {selectedDrill.overview}
              </p>

              <div className="flex flex-col gap-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Court Setup & Equipment
                </h4>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc pl-4 leading-relaxed">
                  {selectedDrill.setup.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Step-by-Step Drill Progression
                </h4>
                <ol className="text-xs sm:text-sm text-slate-300 space-y-2 list-decimal pl-4 leading-relaxed">
                  {selectedDrill.execution.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-2 p-4 bg-orange-950/20 border border-orange-900/40 rounded-xl">
                <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Non-Negotiable Coaching Points</span>
                </h4>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 mt-1 pl-4 list-disc leading-relaxed">
                  {selectedDrill.coachingPoints.map((cue, idx) => (
                    <li key={idx}>{cue}</li>
                  ))}
                </ul>
              </div>

              {selectedDrill.variations && (
                <div className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  <span className="font-semibold text-slate-200">Variations & Counters: </span>
                  {selectedDrill.variations}
                </div>
              )}
            </div>

            {/* Sticky Bottom Action */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-slate-800 bg-slate-900/95 shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setSelectedDrill(null)}
                className="w-full sm:w-auto sm:ml-auto sm:flex min-h-[48px] sm:min-h-[40px] px-6 py-2.5 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-semibold text-sm sm:text-xs rounded-xl transition-colors items-center justify-center"
              >
                Close Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Tactical Guide Reader Bottom Sheet (Mobile) / Modal (Desktop) ── */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1 rounded-full bg-slate-700" />
            </div>

            <div className="flex items-start justify-between gap-3 px-5 sm:px-7 pt-3 sm:pt-6 pb-4 border-b border-slate-800/80 shrink-0">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-orange-400 font-mono font-bold uppercase tracking-wider">
                  <span>{selectedGuide.code}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-sans text-slate-400">{selectedGuide.topic}</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-white mt-1 leading-snug">
                  {selectedGuide.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label="Close tactical guide"
                className="min-w-[44px] min-h-[44px] -mr-2 -mt-1 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 sm:px-7 py-5 flex flex-col gap-5">
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                {selectedGuide.intro}
              </p>

              <div className="flex flex-col gap-3">
                {selectedGuide.principles.map((p) => (
                  <div
                    key={p.heading}
                    className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl flex flex-col gap-1.5"
                  >
                    <h4 className="text-sm font-bold text-white">{p.heading}</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 p-4 bg-orange-950/20 border border-orange-900/40 rounded-xl">
                <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Film Study Checklist</span>
                </h4>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 mt-1 pl-4 list-disc leading-relaxed">
                  {selectedGuide.checklist.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 sm:px-7 py-3.5 border-t border-slate-800 bg-slate-900/95 shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="w-full sm:w-auto sm:ml-auto sm:flex min-h-[48px] sm:min-h-[40px] px-6 py-2.5 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-semibold text-sm sm:text-xs rounded-xl transition-colors items-center justify-center"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
