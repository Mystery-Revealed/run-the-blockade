// games/index.js — registry of playable games. GameManager looks games up here,
// keeping the engine reusable across Texas History units.

import runTheBlockade from './runTheBlockade.js';

export const GAMES = {
  [runTheBlockade.id]: runTheBlockade,
};

export function getGame(id) {
  return GAMES[id] || null;
}
