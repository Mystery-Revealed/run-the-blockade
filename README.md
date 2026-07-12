# Run the Blockade

**Unit 5 · 7th Grade Texas History · Civil War and Reconstruction (1861–1876)**

A browser strategy game for the classroom. Everyone plays the same young Texas
**cotton freight agent** from 1861 to 1865, moving cotton out and medicine in while
the Union blockade seals the coast — down the long **Cotton Road** to neutral
Mexico, or on desperate night runs past the warships. Six phases × two graded
actions = **12 graded actions**, 8–10 minutes.

The core teaching idea is geography: with the coast blockaded, Texas became the
Confederacy's **"back door,"** and cotton flowed overland to **Matamoros, Mexico** —
a neutral port the Union couldn't close. The three Texas battles the TEKS name
(**Galveston, Sabine Pass, Palmito Ranch**) each swing a door on the map open or
shut. Students learn the map *by using it*.

**Tone (please read).** This game teaches Texas's strategic role; it does **not**
celebrate the Confederate cause. The player is a working agent, not a hero of
secession. The cotton economy at its center **was built on the labor of enslaved
people** — the game says so plainly (TEKS 7.5A) and every run ends at **Galveston
on June 19, 1865: Juneteenth.**

- **TEKS:** 7.5A (slavery's central role), 7.5B (Galveston, Sabine Pass, Palmito
  Ranch), 7.5C (effects of the war); skills 7.8C, 7.20B, 7.21.
- **Reading level:** everything a student sees is written at a 5th-grade level.

## Architecture

Same shared, server-authoritative Socket.IO engine as *Survive the Season*,
*Claim the Land*, and *Hold the Line* — reused here in **single-role solo mode**.

- `server/` — Node + Express + Socket.IO (ESM). All truth (answer key, scoring,
  turn-lock, session state) lives here, in memory only. No database, no accounts.
  The game content is one adapter: `server/src/games/runTheBlockade.js`, built on
  the reusable `_stepGame.js` factory.
- `client/` — React 18 + Vite. Student game at `/`, Teacher Command Center at
  `/#teacher`. The new UI is `components/shared/RouteMap.jsx` — an interactive
  Gulf-and-border map whose doors open and shut as the war moves.
- **Meters:** Cotton 📦 · Supplies ⚕️ · Crew ❤️ (each 0–100, start 50). **Freight
  Score** = their sum (max 300) → three ending tiers, then the shared Juneteenth
  debrief.

Session data is deliberately disposable: it is deleted on **End Session**, after
an idle sweep, or on server restart. The teacher's **PDF export** is the only
lasting record.

## Local development

```bash
npm install          # cascades to server/ and client/ (exFAT-safe: no workspaces)
npm run build        # builds the client into client/dist
npm start            # serves the built client + Socket.IO on http://localhost:4300
npm test             # runs the server test suite (content balance + lifecycle)
```

The student page is `http://localhost:4300/`; the Teacher Command Center is
`http://localhost:4300/#teacher`.

## Deploy (GitHub → Render → Wix)

- `render.yaml` is a ready Render blueprint (one free web service, name
  `run-the-blockade`, `npm install && npm run build` → `node server/src/index.js`).
- Render injects `PORT`; local dev falls back to `4300`.
- Embed the two routes on Wix: the student `/` on the public page, the
  `/#teacher` route on a password-protected page.

## Content & tests

The full content bank (six phases, every choice, feedback, and the debrief) lives
in `runTheBlockade.js`. `npm test` pins the history: an all-right run reaches
"Master of the Back Door" at 100% accuracy; an all-wrong run lands at "A Hard
Trade" at 0%; Galveston's door flips twice and Brownsville's once; and the honest
line about slavery appears in the first event card.
