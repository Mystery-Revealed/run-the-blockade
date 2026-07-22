// runTheBlockade.js — Unit 5 game adapter: "Run the Blockade" (SOLO only).
// Everyone plays the same young Texas cotton freight agent, 1861–1865. Six
// phases × 2 graded actions = 12 graded actions.
//
// Tone (spec §0, §10): this teaches Texas as the Confederacy's "back door," it
// does NOT celebrate the Confederate cause. The player is a working freight
// agent trying to move goods and keep people safe — never a hero of secession.
// The cotton economy was built on the labor of enslaved people; the game says so
// plainly (7.5A) and the story ends at Galveston on June 19, 1865: Juneteenth.
//
// THE ANSWER KEY LIVES HERE, ON THE SERVER (verdicts/effects/feedback). The
// factory ships labels only; the client submits { kind, choiceIndex }.
// Student-facing text is written at a 5th grade reading level.

import { createStepGame } from './_stepGame.js';

// ---------------------------------------------------------------------------
// Board metadata (shipped to clients at match:begin — display info only)
// ---------------------------------------------------------------------------

export const METERS = {
  cotton:   { name: 'Cotton',   icon: 'cotton',   blurb: 'Bales you moved to market.' },
  supplies: { name: 'Supplies', icon: 'supplies', blurb: 'Medicine, tools, and goods you brought home.' },
  crew:     { name: 'Crew',     icon: 'crew',     blurb: 'The safety and trust of your teamsters and boat crews.' },
};

// The nodes on the Gulf-and-border route map (spec §3.1). `back` marks Matamoros
// as the neutral back door — the teachable idea a smart agent notices.
export const NODES = {
  galveston:  { name: 'Galveston',  sub: 'the great port' },
  houston:    { name: 'Houston',    sub: 'inland warehouses' },
  sabinePass: { name: 'Sabine Pass', sub: 'the eastern door' },
  kingRanch:  { name: 'King Ranch', sub: 'Cotton Road waypoint' },
  brownsville:{ name: 'Brownsville', sub: 'the river crossing' },
  matamoros:  { name: 'Matamoros',  sub: 'neutral Mexico', back: true },
  laredo:     { name: 'Laredo',     sub: 'upriver crossing' },
  eaglePass:  { name: 'Eagle Pass', sub: 'upriver crossing' },
  gulf:       { name: 'The Gulf',   sub: 'sea-run lanes' },
};

// Marker glyphs the route map can draw for a placement.
export const MARKERS = {
  wagon: { name: 'Cotton wagons' },
  sloop: { name: 'Blockade runner' },
  depot: { name: 'Staged cotton' },
};

// Door states per phase (spec §5, §9). The map reads doorsByPhase[phaseIndex] to
// draw which routes are open or shut as the war moves. Galveston flips twice
// (open → Union → Texan); Brownsville flips once (open → closed). Matamoros is
// always neutral — the one door the blockade can never close. Any node not
// listed for a phase draws as a plain, open route.
//   'open'      — a working Confederate route
//   'blocked'   — closed / Union-held
//   'neutral'   — Matamoros: outside the blockade's reach, always open
//   'held'      — defended and held (Sabine Pass after Dowling's stand)
//   'blockade'  — the Gulf sea lanes, always watched by Union patrols
export const DOORS_BY_PHASE = [
  // Phase 1 — 1861: the coast goes dark
  { galveston: 'open',    brownsville: 'open',    matamoros: 'neutral', gulf: 'blockade' },
  // Phase 2 — Oct 1862: Galveston falls to the Union
  { galveston: 'blocked', brownsville: 'open',    matamoros: 'neutral', gulf: 'blockade' },
  // Phase 3 — Jan 1863: Magruder retakes Galveston; Texan the rest of the war
  { galveston: 'open',    brownsville: 'open',    matamoros: 'neutral', gulf: 'blockade' },
  // Phase 4 — Sep–Nov 1863: Sabine Pass holds; Brownsville falls, road shifts upriver
  { galveston: 'open',    brownsville: 'blocked', matamoros: 'neutral', gulf: 'blockade', sabinePass: 'held', laredo: 'open', eaglePass: 'open' },
  // Phase 5 — 1864: the long grind
  { galveston: 'open',    brownsville: 'blocked', matamoros: 'neutral', gulf: 'blockade', laredo: 'open', eaglePass: 'open' },
  // Phase 6 — May–June 1865: the last door opens (Juneteenth)
  { galveston: 'open',    brownsville: 'blocked', matamoros: 'neutral', gulf: 'blockade', laredo: 'open', eaglePass: 'open' },
];

const START_METERS = { cotton: 50, supplies: 50, crew: 50 };

// ---------------------------------------------------------------------------
// PHASES — the full content bank (spec §4). Each phase: an event card + 2 graded
// steps. A step is 'map' (choose a route/staging point — right choice carries a
// node position + marker) or 'decision' (answer the moment).
// ✅ right (+1) · ⚠️ partial (+0.5) · ❌ wrong (0).
// ---------------------------------------------------------------------------

export const PHASES = [
  // ---- Phase 1 — 1861: "The Coast Goes Dark" ----
  {
    title: 'The Coast Goes Dark', date: '1861', image: 'event_blockade.jpg',
    event: 'War has come, and Union warships now guard the Texas coast. Your warehouse is full of cotton — cotton that was planted and picked by enslaved people, whose freedom is the biggest story of this war. The family firm’s wagons are ready. Which way?',
    steps: [
      {
        kind: 'map',
        prompt: 'Choose your main route.',
        hint: 'A blockade seals the sea. But it cannot close a neutral country.',
        choices: [
          { label: 'Night runs from the small bays in shallow boats.',
            verdict: 'partial', effects: { cotton: 5, crew: -5 }, position: 'gulf', marker: 'sloop',
            feedback: 'Some runners got through — some didn’t. A risky sideline, not a plan.' },
          { label: 'The Cotton Road south — through the King Ranch to Matamoros, in neutral Mexico.',
            verdict: 'right', effects: { cotton: 10, crew: 5 }, position: 'matamoros', marker: 'wagon',
            feedback: 'The blockade can’t close a neutral port. Slow, dusty, and steady — this road becomes Texas’s back door.' },
          { label: 'A bold daylight sail straight out of Galveston.',
            verdict: 'wrong', effects: { cotton: -10, crew: -10 }, position: 'galveston', marker: 'sloop',
            feedback: 'Straight into the blockade’s arms. Ships and crews were lost this way.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'What do you carry home from Matamoros first?',
        choices: [
          { label: 'Half needful goods, half fancy goods to sell high.',
            verdict: 'partial', effects: { supplies: 5 },
            feedback: 'Profit is tempting. But every crate of silk is a crate of medicine left behind.' },
          { label: 'Luxury goods only — the money is better.',
            verdict: 'wrong', effects: { supplies: -10, crew: -5 },
            feedback: 'Some traders did exactly this, and people learned not to trust them.' },
          { label: 'Medicine, tools, and cloth — the things Texas can’t make.',
            verdict: 'right', effects: { supplies: 15 },
            feedback: 'Runners who hauled needful things kept towns and farms alive.' },
        ],
      },
    ],
  },

  // ---- Phase 2 — October 1862: "Galveston Falls" ----
  {
    title: 'Galveston Falls', date: 'Oct 1862', image: 'event_galveston.jpg',
    event: 'Word races up the coast: Union forces have taken Galveston, the biggest port in Texas. Your cotton is stacked on wharves and in warehouses.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Your first move when the news lands?',
        choices: [
          { label: 'Reroute everything overland and warn the other agents on the road.',
            verdict: 'right', effects: { cotton: 10, crew: 5 },
            feedback: 'Fast, calm, and generous with the truth — the mark of an agent people trust.' },
          { label: 'Wait in port for more news.',
            verdict: 'partial', effects: { cotton: -5 },
            feedback: 'Waiting feels safe. Meanwhile your cotton sits where the enemy can reach it.' },
          { label: 'Keep sailing into Galveston as if nothing changed.',
            verdict: 'wrong', effects: { cotton: -15, crew: -10 },
            feedback: 'Sailing into a captured port hands the Union your ship, your cargo, and your crew.' },
        ],
      },
      {
        kind: 'map',
        prompt: 'Where do you stage your cotton now?',
        hint: 'Cotton that is moving inland is cotton the enemy can’t seize.',
        choices: [
          { label: 'Pull it inland to the Houston warehouses, then send it south by wagon.',
            verdict: 'right', effects: { cotton: 10 }, position: 'houston', marker: 'depot',
            feedback: 'Inland and moving — exactly right. Houston’s rail and roads fed the Cotton Road all war.' },
          { label: 'Hide it in coves and barns along the coast.',
            verdict: 'partial', effects: { cotton: 5, crew: -5 },
            feedback: 'Hidden cotton is safe cotton — until it molds, burns, or is found.' },
          { label: 'Leave the bales on the Galveston wharves.',
            verdict: 'wrong', effects: { cotton: -15 }, position: 'galveston', marker: 'depot',
            feedback: 'Stacked in enemy hands. That cotton is gone.' },
        ],
      },
    ],
  },

  // ---- Phase 3 — January 1, 1863: "Cotton Goes to War" ----
  {
    title: 'Cotton Goes to War', date: 'Jan 1, 1863', image: 'event_cottonclad.jpg',
    event: 'Before dawn on New Year’s Day, General Magruder strikes to take Galveston back. His secret weapon: river steamers armored with stacked cotton bales — cottonclads. His officers ask the agents for bales.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Lend your cotton to armor the gunboats?',
        choices: [
          { label: 'Lend a few, keep most for market.',
            verdict: 'partial', effects: { crew: 5 },
            feedback: 'Half-help is better than none, but the crews noticed who held back.' },
          { label: 'Yes — stack the bales high and wish the crews luck.',
            verdict: 'right', effects: { crew: 10, cotton: -5, supplies: 5 },
            feedback: 'Cotton bales stopped bullets on the Bayou City and Neptune. Galveston was retaken and stayed Texan the rest of the war — your bales helped.' },
          { label: 'Refuse — cotton is money.',
            verdict: 'wrong', effects: { crew: -10 },
            feedback: 'The battle was won without you, and everyone knew it.' },
        ],
      },
      {
        kind: 'map',
        prompt: 'Galveston is Texan again. How do you use it?',
        hint: 'Two open doors beat one. But the blockade came right back.',
        choices: [
          { label: 'Land route only — the sea is never worth it.',
            verdict: 'partial', effects: { cotton: 5 }, position: 'kingRanch', marker: 'wagon',
            feedback: 'Safe, but you leave the fast runs to bolder agents.' },
          { label: 'Abandon the Cotton Road — everything by sea now.',
            verdict: 'wrong', effects: { cotton: -10, crew: -5 }, position: 'gulf', marker: 'sloop',
            feedback: 'The blockade tightened again within days. All-sea was a trap.' },
          { label: 'Careful night runs from Galveston — while the Cotton Road keeps rolling.',
            verdict: 'right', effects: { cotton: 10, supplies: 5 }, position: 'galveston', marker: 'sloop',
            feedback: 'Two doors are better than one. The blockade came right back, so night runs stayed careful — but the road never stopped.' },
        ],
      },
    ],
  },

  // ---- Phase 4 — September–November 1863: "The Doors Hold and a Door Closes" ----
  {
    title: 'The Doors Hold and a Door Closes', date: 'Sep–Nov 1863', image: 'event_sabine.jpg',
    event: 'At Sabine Pass, Lieutenant Dick Dowling and about 47 men face a Union invasion fleet. Then, in November, Union troops land at Brownsville to cut the Cotton Road itself.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The fort at Sabine Pass asks for powder and supplies. Do you help?',
        choices: [
          { label: 'Send what you can spare, no more.',
            verdict: 'partial', effects: { crew: 5 },
            feedback: 'Every keg helped, but half-measures are remembered as half-measures.' },
          { label: 'Stay clear — battles are not your business.',
            verdict: 'wrong', effects: { crew: -10 },
            feedback: 'An agent who only takes from the road earns no friends on it.' },
          { label: 'Rush wagons of powder and food to Fort Griffin.',
            verdict: 'right', effects: { supplies: -5, crew: 10, cotton: 5 },
            feedback: 'Dowling’s forty-seven turned back a fleet carrying thousands — the doors of East Texas stayed shut to invasion. Your wagons were part of that story.' },
        ],
      },
      {
        kind: 'map',
        prompt: 'Brownsville has fallen. The crossing is blocked. What now?',
        hint: 'The Union closed one gate. A long river has more than one.',
        choices: [
          { label: 'Shift the wagon trains upriver — cross at Laredo and Eagle Pass.',
            verdict: 'right', effects: { cotton: 15 }, position: 'laredo', marker: 'wagon',
            feedback: 'Exactly what the real Cotton Road did. The Union closed one gate; Texans opened two more.' },
          { label: 'Pay Mexican teamsters to smuggle small loads through.',
            verdict: 'partial', effects: { cotton: 5, supplies: -5 }, position: 'matamoros', marker: 'wagon',
            feedback: 'It worked in trickles — slow and costly.' },
          { label: 'Try to fight the wagons through at Brownsville.',
            verdict: 'wrong', effects: { cotton: -10, crew: -15 }, position: 'brownsville', marker: 'wagon',
            feedback: 'Freight wagons don’t win battles. People get hurt this way.' },
        ],
      },
    ],
  },

  // ---- Phase 5 — 1864: "The Long Grind" ----
  {
    title: 'The Long Grind', date: '1864', image: 'event_grind.jpg',
    event: 'The war drags. The road south is hot, the teams are worn thin, and in Matamoros a stranger with Northern manners offers gold for word about your routes.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Drought on the Cotton Road; the oxen are failing.',
        choices: [
          { label: 'Buy fresh Mexican teams at steep prices.',
            verdict: 'partial', effects: { supplies: -10, cotton: 5 },
            feedback: 'Money can fix it — this time.' },
          { label: 'Rest the teams, travel in the cool of night, and stage water at the King Ranch.',
            verdict: 'right', effects: { crew: 10, cotton: 5 },
            feedback: 'The road’s veterans moved like desert travelers. Slow is smooth; smooth is fast.' },
          { label: 'Push the teams through the heat.',
            verdict: 'wrong', effects: { crew: -15, cotton: -5 },
            feedback: 'Dead oxen move no cotton. The road was littered with the proof.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'The stranger offers double gold for your route schedules.',
        choices: [
          { label: 'String him along with false routes.',
            verdict: 'partial', effects: { crew: 5, supplies: 5 },
            feedback: 'A dangerous game for a freight agent — clever, but one slip costs everything.' },
          { label: 'Refuse, warn your partners, and change the schedules.',
            verdict: 'right', effects: { crew: 10 },
            feedback: 'Trust is the only cargo you can’t replace.' },
          { label: 'Take the gold — just once.',
            verdict: 'wrong', effects: { crew: -15, cotton: -10 },
            feedback: 'Sold routes mean captured wagons and jailed friends. Once is all it takes.' },
        ],
      },
    ],
  },

  // ---- Phase 6 — May–June 1865: "The Last Door Opens" ----
  {
    title: 'The Last Door Opens', date: 'May–Jun 1865', image: 'event_juneteenth.jpg',
    event: 'Astonishing news, weeks old: General Lee surrendered in April. Yet near Brownsville, at Palmito Ranch, soldiers fight the war’s last land battle — after the war is already decided. Your wagons are still on the road.',
    steps: [
      {
        kind: 'decision',
        prompt: 'What do you do with the freight business now?',
        choices: [
          { label: 'One last big run — prices are still high.',
            verdict: 'partial', effects: { cotton: 5, crew: -10 },
            feedback: 'Some tried it. With battles like Palmito Ranch still flaring, “one last run” cost some men everything, for a cause already finished.' },
          { label: 'Walk away and let the crews fend for themselves.',
            verdict: 'wrong', effects: { crew: -15 },
            feedback: 'Abandoning the people who hauled for you through four years of war — that stain doesn’t wash.' },
          { label: 'Stand down. Sell the last cotton honestly, pay every teamster in full.',
            verdict: 'right', effects: { crew: 15, supplies: 5 },
            feedback: 'The war is over. The agents remembered kindly were the ones who paid fair to the last man.' },
        ],
      },
      {
        kind: 'map',
        prompt: 'Bring your people home. Choose the final road.',
        hint: 'The biggest news the island ever carried is waiting at one of these doors.',
        choices: [
          { label: 'North through Galveston — settle the accounts and release the crews with their pay.',
            verdict: 'right', effects: { crew: 10 }, position: 'galveston', marker: 'wagon',
            feedback: 'You stand on the Galveston docks in June 1865 as General Granger’s soldiers come ashore — and hear freedom proclaimed for a quarter of a million enslaved Texans. Juneteenth. The biggest news the island ever carried.' },
          { label: 'Stay in Matamoros and trade on.',
            verdict: 'partial', effects: { supplies: 5, crew: -5 }, position: 'matamoros', marker: 'wagon',
            feedback: 'Some agents never came home. The story went on without them.' },
          { label: 'Scatter — every man for himself.',
            verdict: 'wrong', effects: { crew: -10 },
            feedback: 'Four years of trust, dissolved in a day.' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Endings & debrief. Freight Score = cotton + supplies + crew (max 300). Every
// run ends with the shared Juneteenth debrief (spec §3.4, §10).
// ---------------------------------------------------------------------------

export const ENDINGS = {
  master: { key: 'master', title: 'Master of the Back Door',
            text: 'You read the map better than the blockade could. Cotton moved, medicine came home, and your crews trusted you to the last mile. When the Union closed a door, you had already opened two more.' },
  wagons: { key: 'wagons', title: 'The Wagons Got Through',
            text: 'It was never easy, but the wagons kept rolling and your people got through. You made the same hard trade thousands of real Texans made — and mostly made it well.' },
  hard:   { key: 'hard',   title: 'A Hard Trade',
            text: 'The road took more than it gave. Cotton was lost, crews were worn thin, and the blockade won more rounds than you did. The agents who lasted read the map, kept their word, and cared for their teams — the trade was unforgiving of anything less.' },
};

export const DEBRIEF =
  'The war ended in the spring of 1865. Near Brownsville, men still fought and died at Palmito Ranch — the war’s last land battle — weeks after Lee had already surrendered, because news traveled so slowly. Then, on June 19, 1865, General Gordon Granger landed at Galveston and read the order freeing every enslaved person in Texas: about 250,000 people, two and a half years after the Emancipation Proclamation. We call that day Juneteenth. The cotton you hauled through four years of war was planted and picked by enslaved people. Their freedom is the biggest story of this war — and it began on the Galveston docks where your last road ended.';

// Freight Score = sum of the three meters (max 300).
export function freightScore(meters) {
  return (meters.cotton || 0) + (meters.supplies || 0) + (meters.crew || 0);
}

// Ending tier from the final Freight Score (spec §3.4).
export function endingFor(score) {
  if (score >= 210) return ENDINGS.master;
  if (score >= 150) return ENDINGS.wagons;
  return ENDINGS.hard;
}

export default createStepGame({
  id: 'run-the-blockade',
  title: 'Run the Blockade',
  side: 'agent',                  // everyone plays the same agent — one class group
  startMeters: () => ({ ...START_METERS }),
  phases: PHASES,
  meta: { meters: METERS, positions: NODES, markers: MARKERS, doorsByPhase: DOORS_BY_PHASE },
  scoreMeters: freightScore,
  endingFor,
  debrief: DEBRIEF,
});
