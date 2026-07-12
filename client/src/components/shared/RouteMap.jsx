// RouteMap.jsx — the interactive Gulf-and-border map (spec §3.1). Pure SVG, so it
// stays crisp at any size and is keyboard accessible. Nine nodes — ports, the
// Cotton Road waypoints, the neutral crossing at Matamoros, and the Gulf sea
// lanes — with roads, the Rio Grande, and sea lanes drawn between them.
//
// The teachable idea a smart agent notices: the blockade can shut a port, but it
// can never close neutral Matamoros — the back door. As the war moves, doors flip
// (Galveston open → Union → Texan; Brownsville open → closed); the current phase's
// door states come from meta.doorsByPhase[phaseIndex].
//
// Placement is server truth: markers render only from `map.positions`. The
// component holds no state; `eligible`/`selected`/`onSelect` are controlled by
// the parent (MatchView). Colorblind-safe: every door state has its own SHAPE and
// ICON, never color alone.

// Node layout (viewBox 0 0 520 400). x→east, y→south — roughly the real map:
// Sabine Pass & Galveston on the northeast coast, the Cotton Road running SW
// through the King Ranch to the Rio Grande, upriver crossings at Laredo/Eagle
// Pass, Matamoros across the river in Mexico, and the Gulf to the southeast.
const NODES = {
  sabinePass:  { x: 454, y: 104, lx: 454, ly: 128, anchor: 'middle' },
  houston:     { x: 346, y: 120, lx: 346, ly: 108, anchor: 'middle' },
  galveston:   { x: 400, y: 168, lx: 414, ly: 172, anchor: 'start' },
  gulf:        { x: 428, y: 300, lx: 428, ly: 324, anchor: 'middle' },
  kingRanch:   { x: 252, y: 232, lx: 266, ly: 236, anchor: 'start' },
  laredo:      { x: 122, y: 250, lx: 106, ly: 254, anchor: 'end' },
  eaglePass:   { x: 86,  y: 184, lx: 86,  ly: 170, anchor: 'middle' },
  brownsville: { x: 156, y: 322, lx: 156, ly: 344, anchor: 'middle' },
  matamoros:   { x: 110, y: 352, lx: 110, ly: 374, anchor: 'middle' },
};

// Draw order & types. 'road' = wagon road (Cotton Road), 'river' = the Rio Grande
// border, 'cross' = the neutral crossing into Mexico, 'sea' = a Gulf sea lane.
const EDGES = [
  ['galveston', 'houston', 'road'],
  ['houston', 'kingRanch', 'road'],
  ['kingRanch', 'brownsville', 'road'],
  ['kingRanch', 'laredo', 'road'],
  ['brownsville', 'laredo', 'river'],
  ['laredo', 'eaglePass', 'river'],
  ['brownsville', 'matamoros', 'cross'],
  ['galveston', 'gulf', 'sea'],
  ['sabinePass', 'gulf', 'sea'],
  ['gulf', 'matamoros', 'sea'],
];

const ORDER = ['sabinePass', 'houston', 'galveston', 'gulf', 'kingRanch', 'laredo', 'eaglePass', 'brownsville', 'matamoros'];

// Small hand-drawn glyphs for each placed-marker type (22×22 box, drawn at origin).
function MarkerGlyph({ marker }) {
  if (marker === 'wagon') {
    // A freight wagon: a box on two wheels.
    return (
      <g>
        <rect x="3" y="5" width="12" height="7" rx="1.5" />
        <circle cx="6" cy="16" r="3" />
        <circle cx="14" cy="16" r="3" />
        <path d="M15,8 l4,2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  }
  if (marker === 'sloop') {
    // A blockade-runner: a hull with a sail.
    return (
      <g>
        <path d="M3,14 h15 l-2,4 h-11 z" />
        <path d="M10,3 v10" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10,4 l5,7 h-5 z" />
      </g>
    );
  }
  // depot — stacked cotton bales.
  return (
    <g>
      <rect x="3" y="11" width="6" height="6" rx="1" />
      <rect x="10" y="11" width="6" height="6" rx="1" />
      <rect x="6.5" y="4" width="6" height="6" rx="1" />
    </g>
  );
}

// Door-state badge: distinct SHAPE + ICON per state so it reads without color.
// Colors come from theme vars so the badge matches the rest of the game.
function Anchor() {
  // A little Union-navy anchor, centered on the origin.
  return (
    <g fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="0" cy="-4.6" r="1.7" />
      <path d="M0,-2.9 V5 M-3.7,1.3 a3.7,3.7 0 0 0 7.4,0 M-2.5,-1.2 h5" />
    </g>
  );
}
function DoorBadge({ state }) {
  if (state === 'neutral') {
    // Gold diamond + star: the port the blockade can never close.
    return (
      <g aria-hidden="true">
        <path d="M0,-9 L9,0 L0,9 L-9,0 Z" fill="var(--gold)" stroke="#fff" strokeWidth="1" />
        <path d="M0,-4.4 L1.3,-1.4 L4.6,-1.4 L2,0.6 L2.9,3.8 L0,1.9 L-2.9,3.8 L-2,0.6 L-4.6,-1.4 L-1.3,-1.4 Z" fill="#fff" />
      </g>
    );
  }
  if (state === 'blocked' || state === 'blockade') {
    // Union navy holds this door shut (port), or patrols this sea lane.
    return (
      <g aria-hidden="true">
        <circle r="9" fill={state === 'blocked' ? 'var(--red)' : 'var(--slate)'} stroke="#fff" strokeWidth="1" />
        <Anchor />
      </g>
    );
  }
  if (state === 'held') {
    // Navy shield: defended and held (Sabine Pass after Dowling's stand).
    return (
      <g aria-hidden="true">
        <circle r="9" fill="var(--accent)" stroke="#fff" strokeWidth="1" />
        <path d="M0,-5 L5,-3 V1 C5,4 2,5.6 0,6.6 C-2,5.6 -5,4 -5,1 V-3 Z" fill="#fff" />
      </g>
    );
  }
  // open — green circle + open gate (two posts, raised bar).
  return (
    <g aria-hidden="true">
      <circle r="9" fill="var(--green)" stroke="#fff" strokeWidth="1" />
      <g fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round">
        <path d="M-4,4 V-2 M4,4 V-2" />
        <path d="M-4.8,-2.6 L4.8,-2.6" />
      </g>
    </g>
  );
}

export default function RouteMap({
  meta,                 // { positions:{id:{name,sub,back}}, markers:{}, doorsByPhase:[] }
  map,                  // { positions: { id: { markers: [{ side, marker }] } } }
  phaseIndex = 0,       // current phase — selects which door states to draw
  eligible = [],        // node ids that are choices this step (highlighted)
  selected = null,      // node id currently picked
  onSelect,
}) {
  const nodesMeta = meta?.positions || {};
  const doors = meta?.doorsByPhase?.[phaseIndex] || {};
  const eligibleSet = new Set(eligible);
  const interactive = eligibleSet.size > 0;

  const line = (a, b) => ({ x1: NODES[a].x, y1: NODES[a].y, x2: NODES[b].x, y2: NODES[b].y });

  return (
    <svg
      className={`route-map ${interactive ? 'selectable' : ''}`}
      viewBox="0 0 520 400"
      role="group"
      aria-label="Map of the Texas coast and Rio Grande border with nine ports and crossings"
    >
      <defs>
        <filter id="mapShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#4a3a24" floodOpacity="0.28" />
        </filter>
        <pattern id="waves" width="22" height="12" patternUnits="userSpaceOnUse">
          <path d="M0,6 q5.5,-5 11,0 t11,0" fill="none" className="wave-stroke" />
        </pattern>
      </defs>

      {/* land (parchment) fills the frame; the Gulf washes in from the southeast */}
      <rect x="0" y="0" width="520" height="400" className="map-land" rx="12" />
      <path d="M520,150 C440,175 430,235 452,300 C470,360 500,380 520,400 L520,150 Z" className="map-water" />
      <path d="M520,150 C440,175 430,235 452,300 C470,360 500,380 520,400 L520,150 Z" fill="url(#waves)" opacity="0.5" />
      <text x="486" y="228" className="water-label" textAnchor="middle" transform="rotate(-24 486 228)">Gulf of Mexico</text>

      {/* Mexico, across the Rio Grande in the southwest */}
      <path d="M0,270 C60,285 110,320 150,400 L0,400 Z" className="map-mexico" />
      <text x="46" y="392" className="mexico-label" textAnchor="middle">MEXICO</text>

      {/* routes */}
      <g className="edges">
        {EDGES.map(([a, b, type], i) => {
          const l = line(a, b);
          return <line key={i} {...l} className={`edge edge-${type}`} />;
        })}
      </g>

      {/* nodes */}
      {ORDER.map((id) => {
        const p = NODES[id];
        const info = nodesMeta[id] || { name: id };
        const state = doors[id];
        const markers = map?.positions?.[id]?.markers || [];
        const isEligible = eligibleSet.has(id);
        const isSelected = selected === id;

        const cls = [
          'node',
          info.back ? 'back-door' : '',
          isEligible ? 'clickable' : '',
          isSelected ? 'selected' : '',
        ].filter(Boolean).join(' ');

        return (
          <g key={id} className="node-group">
            {/* selection / eligibility halo */}
            {(isEligible || isSelected) && (
              <circle cx={p.x} cy={p.y} r="16" className={`node-halo ${isSelected ? 'selected' : 'eligible'}`} />
            )}

            {/* the city dot */}
            <circle cx={p.x} cy={p.y} r="7.5" className={cls} filter="url(#mapShadow)"
                    role={isEligible ? undefined : 'img'} aria-label={isEligible ? undefined : info.name} />

            {/* door-state badge, tucked up-right of the dot */}
            {state && (
              <g transform={`translate(${p.x + 12}, ${p.y - 12})`}>
                <DoorBadge state={state} />
              </g>
            )}

            {/* label */}
            <text x={p.lx} y={p.ly} textAnchor={p.anchor} className={`node-label ${info.back ? 'back-door' : ''}`}>
              {info.name}
            </text>

            {/* placed markers, in a small row under the dot */}
            {markers.slice(0, 4).map((m, i) => (
              <g key={i} className="marker" transform={`translate(${p.x - 22 + i * 12}, ${p.y + 10})`} aria-hidden="true">
                <circle cx="6" cy="6" r="8" className="marker-halo" />
                <g className="marker-glyph" transform="translate(-5,-5) scale(0.5)"><MarkerGlyph marker={m.marker} /></g>
              </g>
            ))}
            {markers.length > 4 && (
              <text x={p.x + 26} y={p.y + 16} textAnchor="start" className="marker-more">+{markers.length - 4}</text>
            )}

            {/* generous transparent hit target LAST so it sits on top of the dot,
                halo, and label and actually receives taps (only when eligible) */}
            {isEligible && (
              <circle
                cx={p.x} cy={p.y} r="24" className="node-hit"
                role="button" tabIndex={0}
                aria-label={`${info.name}${info.sub ? ` (${info.sub})` : ''}. Press Enter to choose this route.`}
                onClick={() => onSelect?.(id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(id); } }}
              />
            )}
          </g>
        );
      })}

      {/* compass */}
      <g transform="translate(30,362)" className="map-compass" aria-hidden="true">
        <circle r="14" />
        <path d="M0,-11 L3.5,0 L0,11 L-3.5,0 Z" />
        <text y="-17" textAnchor="middle">N</text>
      </g>
    </svg>
  );
}

export { MarkerGlyph, DoorBadge };
