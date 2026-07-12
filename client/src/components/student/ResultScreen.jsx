// ResultScreen.jsx — every run ends at Galveston on June 19, 1865: Juneteenth.
// Two stories, in order: (1) how well you ran the trade (Freight Score + ending),
// (2) the score that matters to your teacher — accuracy — then the debrief that
// names slavery honestly and ends in freedom. Winning the trade was never the
// point; the biggest story is bigger than any score (spec §3.4, §10).

import { Art } from '../../services/assets.jsx';

const TIER_CLASS = { master: 'win', wagons: 'mid', hard: 'low' };

export default function ResultScreen({ state, dispatch }) {
  const end = state.matchEnd;
  const meta = end.meta || state.match?.begin?.meta;
  const you = end.you;
  const ending = you.ending;
  const score = you.score ?? 0;

  return (
    <div className="card result-screen">
      <div className="event-kicker">Galveston · June 19, 1865</div>
      <h1 className={`result-headline ${TIER_CLASS[ending.key] || 'mid'}`}>{ending.title}</h1>

      <Art name="ending.jpg" alt="The Galveston docks on Juneteenth, June 1865, as freedom is proclaimed" className="result-art" />

      <p className="fall-note">
        This game measured how well you moved goods and kept your people safe —
        but that was never the biggest story. The war ended, and on the Galveston
        docks <b>freedom was proclaimed for a quarter of a million enslaved Texans</b>.
        The trade you ran is placed honestly inside that story.
      </p>

      <div className="ending-block agent">
        <p>{ending.text}</p>
      </div>

      <div className="score-block" aria-label="Freight Score">
        <div className="score-head">
          <span className="score-title">📦 Freight Score</span>
          <span className="score-num">{score}<span className="muted"> / 300</span></span>
        </div>
        <span className="score-bar-track">
          <span className={`score-bar ${TIER_CLASS[ending.key] || 'mid'}`} style={{ width: `${Math.min(100, (score / 300) * 100)}%` }} />
        </span>
        <div className="meter-final-row">
          {Object.entries(you.meters || {}).map(([k, v]) => (
            <span key={k} className="meter-final">{meta?.meters?.[k]?.name || k}: <b>{v}</b></span>
          ))}
        </div>
      </div>

      <div className="accuracy-block">
        <div className="accuracy-number">{you.accuracy}%</div>
        <div>
          <b>Your accuracy — the score your teacher sees.</b>
          <p>How well your 12 calls matched what real Texas freight agents did. An agent who moves goods well <i>and</i> plays true to history scores highest.</p>
        </div>
      </div>

      <div className="debrief">
        <h3>What really happened</h3>
        <p>{you.debrief}</p>
      </div>

      <div className="btn-col">
        <button className="btn big" onClick={() => dispatch({ type: 'play-again' })}>
          Play again
        </button>
        <p className="replay-nudge muted">Try the routes you didn’t take.</p>
      </div>
    </div>
  );
}
