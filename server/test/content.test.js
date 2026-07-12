// content.test.js — sanity + historical-balance checks on the Run the Blockade
// content bank (spec §9).
import test from 'node:test';
import assert from 'node:assert/strict';
import game, { PHASES, NODES, MARKERS, DOORS_BY_PHASE, freightScore, endingFor } from '../src/games/runTheBlockade.js';

test('six phases, each with an event and two graded steps (3 choices: right/partial/wrong)', () => {
  assert.equal(PHASES.length, 6, 'phase count');
  for (const [i, ph] of PHASES.entries()) {
    assert.ok(ph.title && ph.date && ph.event && ph.image, `phase ${i} metadata`);
    assert.equal(ph.steps.length, 2, `phase ${i} has 2 steps`);
    for (const [j, step] of ph.steps.entries()) {
      assert.ok(step.kind === 'map' || step.kind === 'decision', `phase ${i} step ${j} kind`);
      assert.ok(step.prompt?.length > 5, `phase ${i} step ${j} prompt`);
      const verdicts = step.choices.map((c) => c.verdict).sort();
      assert.deepEqual(verdicts, ['partial', 'right', 'wrong'], `phase ${i} step ${j} verdicts`);
      for (const c of step.choices) {
        assert.ok(c.label?.length > 5 && c.feedback?.length > 10, `phase ${i} step ${j} choice text`);
        if (c.position) assert.ok(NODES[c.position], `phase ${i} step ${j} position ${c.position}`);
        if (c.marker) assert.ok(MARKERS[c.marker], `phase ${i} step ${j} marker ${c.marker}`);
      }
      // Every 'map' step must have at least one placeable (right) node so the
      // route map is genuinely interactive.
      if (step.kind === 'map') {
        assert.ok(step.choices.some((c) => c.verdict === 'right' && c.position), `phase ${i} step ${j} right map choice has a position`);
        // Positioned choices in a map step must use DISTINCT nodes — otherwise
        // tapping a shared node on the map would be ambiguous.
        const nodes = step.choices.map((c) => c.position).filter(Boolean);
        assert.equal(new Set(nodes).size, nodes.length, `phase ${i} step ${j} map nodes are distinct`);
      }
    }
  }
  // 12 graded actions total; several are map actions so the route map matters.
  const steps = PHASES.flatMap((p) => p.steps);
  assert.equal(steps.length, 12, '12 graded actions');
  const mapSteps = steps.filter((s) => s.kind === 'map').length;
  assert.ok(mapSteps >= 4, `${mapSteps} map actions — the route map is used across phases`);
});

test('Matamoros is flagged as the neutral back door (the teachable pattern)', () => {
  assert.equal(NODES.matamoros.back, true);
});

test('the three TEKS battles swing the doors: Galveston flips twice, Brownsville once', () => {
  assert.equal(DOORS_BY_PHASE.length, 6, 'door state for every phase');
  // Galveston: open (1861) → blocked/Union (Oct 1862) → open/Texan (Jan 1863).
  assert.equal(DOORS_BY_PHASE[0].galveston, 'open');
  assert.equal(DOORS_BY_PHASE[1].galveston, 'blocked');
  assert.equal(DOORS_BY_PHASE[2].galveston, 'open');
  // Brownsville: open until it falls in Nov 1863, then blocked the rest of the war.
  assert.equal(DOORS_BY_PHASE[2].brownsville, 'open');
  assert.equal(DOORS_BY_PHASE[3].brownsville, 'blocked');
  // Sabine Pass is held from Dowling's stand on; Matamoros is always neutral.
  assert.equal(DOORS_BY_PHASE[3].sabinePass, 'held');
  for (const d of DOORS_BY_PHASE) assert.equal(d.matamoros, 'neutral', 'Matamoros never closes');
});

// --- Playthrough helpers (drive the adapter directly, no GameManager) --------

function playRun(pick) {
  const state = game.initMatch();
  for (let step = 0; step < game.totalActions; step++) {
    game.chapterEvent(state);           // idempotent per phase; safe to call each step
    const res = game.resolve(state, 'agent', pick(state));
    assert.ok(!res.error, `step ${step} failed: ${res.error}`);
  }
  return game.report(state);
}

const rightMove = (state) => game.aiMove(state);

function wrongMove(state) {
  const ss = state.sides.agent;
  const cursor = ss.cursor;
  const step = PHASES[Math.floor(cursor / 2)].steps[cursor % 2];
  const wrongReal = step.choices.findIndex((c) => c.verdict === 'wrong');
  return { kind: step.kind, choiceIndex: ss.shuffles[cursor].indexOf(wrongReal) };
}

test('all-right run: 100% accuracy and "Master of the Back Door"', () => {
  const report = playRun(rightMove);
  const you = report.perSide.agent;
  assert.equal(you.accuracy, 100);
  assert.ok(you.score >= 210, `freight score ${you.score} should be high`);
  assert.equal(you.ending.key, 'master');
  assert.ok(you.debrief.includes('Juneteenth'), 'debrief ends at Juneteenth');
});

test('all-wrong run: 0% accuracy and "A Hard Trade"', () => {
  const report = playRun(wrongMove);
  const you = report.perSide.agent;
  assert.equal(you.accuracy, 0);
  assert.ok(you.score < 150, `freight score ${you.score} should be low`);
  assert.equal(you.ending.key, 'hard');
});

test('freight-score tiers: master ≥ 210, wagons 150–209, hard < 150', () => {
  assert.equal(endingFor(300).key, 'master');
  assert.equal(endingFor(210).key, 'master');
  assert.equal(endingFor(180).key, 'wagons');
  assert.equal(endingFor(150).key, 'wagons');
  assert.equal(endingFor(100).key, 'hard');
  assert.equal(freightScore({ cotton: 50, supplies: 50, crew: 50 }), 150);
});

test('the honest line about slavery appears up front (7.5A)', () => {
  // Spec §10: name slavery plainly in the intro / first event card.
  assert.match(PHASES[0].event, /enslaved people/);
});

test('map placements write markers into the route map state', () => {
  const state = game.initMatch();
  // Phase 1 step 1 is a map action; play it right (the Cotton Road to Matamoros).
  game.chapterEvent(state);
  const res = game.resolve(state, 'agent', game.aiMove(state));
  assert.equal(res.kind, 'map');
  assert.ok(res.placed, 'a marker was placed');
  const node = res.placed.position;
  assert.equal(node, 'matamoros', 'the right route stages at the neutral back door');
  assert.ok(state.map.positions[node].markers.length >= 1, 'marker recorded on the map');
});

test('currentPrompt never leaks the answer key', () => {
  const state = game.initMatch();
  game.chapterEvent(state);
  const prompt = game.currentPrompt(state);
  assert.ok(prompt.choices.length === 3);
  for (const c of prompt.choices) {
    // Map choices are objects {label, position, marker}; decisions are strings.
    if (typeof c === 'object') {
      assert.ok(!('verdict' in c) && !('feedback' in c) && !('effects' in c), 'no answer key on map choice');
    }
  }
});
