# "Run the Blockade" — Build Specification
### Unit 5 Game · 7th Grade Texas History · Civil War and Reconstruction

**Purpose:** A build-ready spec to paste into Claude (Fable, Opus, Sonnet) to create the game, deploy on Render via GitHub, and embed in Wix. Same shared Socket.IO engine, Teacher Command Center, and workflow as your other games — this spec covers what's unique.

> **Reading-level rule:** 7th grade content at a **5th grade reading level** for everything the student sees. Does not apply to this spec.

> **Data method:** the **shared Socket.IO engine, solo mode** (server-authoritative, in-memory, no database). New adapter: `runTheBlockade.js`. Single role — everyone plays the same cotton agent — so the dashboard shows one class-wide accuracy group, like Hold the Line.

> **Tone — read before building.** This game teaches Texas's strategic role as the Confederacy's "back door" (your Unit 5 outline) — it does **not** celebrate the Confederate cause. The player is a working freight agent trying to keep people safe and supplies moving, not a hero of secession. The cotton economy at the game's center **was built on the labor of enslaved people** — the game says so plainly, and the story ends at **Galveston on June 19, 1865: Juneteenth**. TEKS 7.5A (slavery's central role) is honored, not dodged.

---

## 1. Game at a Glance

| Field | Value |
|---|---|
| **Title** | Run the Blockade |
| **Unit** | 5 — Civil War and Reconstruction (1861–1876) |
| **TEKS** | 7.5A (slavery's central role in Texas's involvement), 7.5B (Battle of Galveston, Sabine Pass, Palmito Ranch), 7.5C (effects of the war). Skills: 7.8C / 7.21 (geography's effect on events), 7.20B |
| **Role** | A young Texas **cotton freight agent**, 1861–1865 (everyone plays the same role) |
| **Type** | Solo strategy — **hybrid: a clickable Gulf-and-border route map + decisions** — 6 phases × 2 actions = **12 graded actions** |
| **Playtime** | 8–10 minutes |
| **Platform / tracking** | Shared engine solo mode; Command Center with class-wide accuracy; session-only data |
| **Art style** | Semi-realistic / cinematic |

**One-sentence pitch:** The Union navy has sealed the Texas coast — as a young freight agent you must move cotton out and medicine in, choosing between the long dusty Cotton Road to Mexico and desperate night runs past the blockade, while the war's great battles decide which doors stay open.

**The core teaching idea:** Geography made Texas the Confederacy's **"back door"**: with the coast blockaded, cotton flowed overland to **Matamoros, Mexico** — a neutral port the Union couldn't close — and war supplies flowed back. The three Texas battles the TEKS names (**Galveston, Sabine Pass, Palmito Ranch**) each swing a door in this game open or shut. Students learn the map *by using it*.

**Winning vs. history:** the meters measure how well you moved goods and kept your people safe; **accuracy** measures how historically sound your choices were. The debrief is bigger than both: the war ends, and at Galveston on June 19, 1865, freedom is proclaimed for 250,000 enslaved Texans — the trade you ran is placed honestly inside that story.

---

## 2. Historical Content Bank

From your Unit 5 outline (blockade, back door, the three battles, Juneteenth) plus supporting detail.

### 2.1 The blockade and the back door
- **1861:** the Union navy blockades the Confederate coast, including Texas ports, to choke off cotton exports and war imports.
- **The Cotton Road:** wagon trains hauled cotton south — through inland towns and the **King Ranch** (a famous waypoint) — to the Rio Grande, crossing to **Matamoros, Mexico**. Mexico was neutral, so European ships loaded cotton there freely. Back came medicine, tools, cloth, coffee, and weapons.
- **Sea runs:** fast shallow steamers slipped out of Texas bays at night. Profitable, dangerous, often caught.
- **October 1862:** Union forces seize **Galveston**, Texas's biggest port.
- **January 1, 1863 — Battle of Galveston:** General **John B. Magruder** retakes the city. Two river steamers — the *Bayou City* and *Neptune* — are armored with **stacked cotton bales** ("cottonclads") and carry the fight to Union warships. Galveston stays Confederate for the rest of the war.
- **September 8, 1863 — Battle of Sabine Pass:** Lieutenant **Dick Dowling** and about 47 men at little Fort Griffin turn back a Union invasion fleet carrying thousands — one of the most lopsided defensive wins of the war.
- **Late 1863:** Union troops occupy **Brownsville** to cut the Cotton Road — so the wagons simply shift upriver, crossing at **Laredo** and **Eagle Pass**. The back door stays open.
- **May 12–13, 1865 — Battle of Palmito Ranch:** near Brownsville, the war's **last land battle** is fought — more than a month **after** Lee surrendered. News traveled slowly; men died after the war was decided.
- **June 19, 1865 — Juneteenth:** General **Gordon Granger** lands at Galveston and proclaims freedom for the enslaved people of Texas — two and a half years after the Emancipation Proclamation.

### 2.2 Vocabulary (define on first use)
- **Blockade** — warships sealing a coast so trade can't get through.
- **Blockade runner** — a fast ship that sneaks past the blockade.
- **Neutral** — a country not taking sides in a war (Mexico).
- **Cottonclad** — a gunboat armored with stacked cotton bales.
- **Teamster** — a worker who drives freight wagons.

---

## 3. Core Mechanics

### 3.1 The route map (interactive layer)
A stylized map of the Texas coast and border with clickable nodes and routes:
- **Galveston** (great port; hands change twice) · **Houston** (inland warehouses, rail) · **Sabine Pass** (the eastern door) · **King Ranch** (Cotton Road waypoint) · **Brownsville ⇄ Matamoros** (the neutral crossing) · **Laredo / Eagle Pass** (upriver crossings) · **the open Gulf** (sea-run lanes).
Map actions ask the player to **choose a route or staging point**; the map shows wagons 🐂, ships ⛵, Union patrols ⚓, and which doors are currently open or shut as the war moves. Colorblind-safe: icons and patterns, not color alone.

### 3.2 Meters (each 0–100, start 50)
- **Cotton** 📦 — bales successfully moved to market.
- **Supplies** ⚕️ — medicine, tools, and goods brought home.
- **Crew** ❤️ — the safety and trust of your teamsters and boat crews.

### 3.3 Structure — 6 phases (1861–1865)
Each phase: event card (Fable-written, cinematic image) → **one map action + one decision** → feedback with the history. **12 graded actions**; right = 1, partial = 0.5, wrong = 0; accuracy server-side.

### 3.4 Endings
**Freight Score** = Cotton + Supplies + Crew → three tiers ("Master of the Back Door" / "The Wagons Got Through" / "A Hard Trade") — then the shared **debrief**: Palmito Ranch's too-late battle, the blockade's end, and **Juneteenth at Galveston** — with the honest line that the cotton wealth of Texas was built on the labor of enslaved people, whose freedom this day proclaimed. Replay nudge: "Try the routes you didn't take."

---

## 4. Reference Content — the Six Phases (complete)

Player-facing text at a 5th grade level. ✅ right · ⚠️ partial · ❌ wrong. Verdicts/effects are the server-side answer key.

### Phase 1 — 1861: "The Coast Goes Dark"
*Event:* War has come, and Union warships now guard the Texas coast. Your warehouse is full of cotton, and the family firm's wagons are ready. Which way?

**Map action — Choose your main route.**
- ✅ **The Cotton Road south — through the King Ranch to Matamoros, in neutral Mexico.** Cotton +10, Crew +5. *"The blockade can't close a neutral port. Slow, dusty, and steady — this road becomes Texas's back door."*
- ⚠️ **Night runs from the small bays in shallow boats.** Cotton +5, Crew −5. *"Some runners got through — some didn't. A risky sideline, not a plan."*
- ❌ **A bold daylight sail straight out of Galveston.** Cotton −10, Crew −10. *"Straight into the blockade's arms. Ships and crews were lost this way."*

**Decision — What do you carry home from Matamoros first?**
- ✅ **Medicine, tools, and cloth — the things Texas can't make.** Supplies +15. *"Runners who hauled needful things kept towns and farms alive."*
- ⚠️ **Half needful goods, half fancy goods to sell high.** Supplies +5. *"Profit is tempting. But every crate of silk is a crate of medicine left behind."*
- ❌ **Luxury goods only — the money is better.** Supplies −10, Crew −5. *"Some traders did exactly this, and people learned not to trust them."*

### Phase 2 — October 1862: "Galveston Falls"
*Event:* Word races up the coast: Union forces have taken Galveston, the biggest port in Texas. Your cotton is stacked on wharves and in warehouses.

**Decision — Your first move when the news lands?**
- ✅ **Reroute everything overland and warn the other agents on the road.** Cotton +10, Crew +5. *"Fast, calm, and generous with the truth — the mark of an agent people trust."*
- ⚠️ **Wait in port for more news.** Cotton −5. *"Waiting feels safe. Meanwhile your cotton sits where the enemy can reach it."*
- ❌ **Keep sailing into Galveston as if nothing changed.** Cotton −15, Crew −10. *"Sailing into a captured port hands the Union your ship, your cargo, and your crew."*

**Map action — Where do you stage your cotton now?**
- ✅ **Pull it inland to the Houston warehouses, then send it south by wagon.** Cotton +10. *"Inland and moving — exactly right. Houston's rail and roads fed the Cotton Road all war."*
- ⚠️ **Hide it in coves and barns along the coast.** Cotton +5, Crew −5. *"Hidden cotton is safe cotton — until it molds, burns, or is found."*
- ❌ **Leave the bales on the Galveston wharves.** Cotton −15. *"Stacked in enemy hands. That cotton is gone."*

### Phase 3 — January 1, 1863: "Cotton Goes to War"
*Event:* Before dawn on New Year's Day, General Magruder strikes to take Galveston back. His secret weapon: river steamers armored with stacked cotton bales — **cottonclads**. His officers ask the agents for bales.

**Decision — Lend your cotton to armor the gunboats?**
- ✅ **Yes — stack the bales high and wish the crews luck.** Crew +10, Cotton −5, Supplies +5. *"Cotton bales stopped bullets on the Bayou City and Neptune. Galveston was retaken and stayed Texan the rest of the war — your bales helped."*
- ⚠️ **Lend a few, keep most for market.** Crew +5. *"Half-help is better than none, but the crews noticed who held back."*
- ❌ **Refuse — cotton is money.** Crew −10. *"The battle was won without you, and everyone knew it."*

**Map action — Galveston is Texan again. How do you use it?**
- ✅ **Careful night runs from Galveston — while the Cotton Road keeps rolling.** Cotton +10, Supplies +5. *"Two doors are better than one. The blockade came right back, so night runs stayed careful — but the road never stopped."*
- ⚠️ **Land route only — the sea is never worth it.** Cotton +5. *"Safe, but you leave the fast runs to bolder agents."*
- ❌ **Abandon the Cotton Road — everything by sea now.** Cotton −10, Crew −5. *"The blockade tightened again within days. All-sea was a trap."*

### Phase 4 — September–November 1863: "The Doors Hold and a Door Closes"
*Event:* At Sabine Pass, Lieutenant Dick Dowling and about 47 men face a Union invasion fleet. Then, in November, Union troops land at Brownsville to cut the Cotton Road itself.

**Decision — The fort at Sabine Pass asks for powder and supplies. Do you help?**
- ✅ **Rush wagons of powder and food to Fort Griffin.** Supplies −5, Crew +10, Cotton +5. *"Dowling's forty-seven turned back a fleet carrying thousands — the doors of East Texas stayed shut to invasion. Your wagons were part of that story."*
- ⚠️ **Send what you can spare, no more.** Crew +5. *"Every keg helped, but half-measures are remembered as half-measures."*
- ❌ **Stay clear — battles are not your business.** Crew −10. *"An agent who only takes from the road earns no friends on it."*
*(Non-graphic: the battle is told through distance, smoke, and the astonishing result — not casualties.)*

**Map action — Brownsville has fallen. The crossing is blocked. What now?**
- ✅ **Shift the wagon trains upriver — cross at Laredo and Eagle Pass.** Cotton +15. *"Exactly what the real Cotton Road did. The Union closed one gate; Texans opened two more."*
- ⚠️ **Pay Mexican teamsters to smuggle small loads through.** Cotton +5, Supplies −5. *"It worked in trickles — slow and costly."*
- ❌ **Try to fight the wagons through at Brownsville.** Cotton −10, Crew −15. *"Freight wagons don't win battles. People get hurt this way."*

### Phase 5 — 1864: "The Long Grind"
*Event:* The war drags. The road south is hot, the teams are worn thin, and in Matamoros a stranger with Northern manners offers gold for information about your routes.

**Decision — Drought on the Cotton Road; the oxen are failing.**
- ✅ **Rest the teams, travel in the cool of night, and stage water at the King Ranch.** Crew +10, Cotton +5. *"The road's veterans moved like desert travelers. Slow is smooth; smooth is fast."*
- ⚠️ **Buy fresh Mexican teams at steep prices.** Supplies −10, Cotton +5. *"Money can fix it — this time."*
- ❌ **Push the teams through the heat.** Crew −15, Cotton −5. *"Dead oxen move no cotton. The road was littered with the proof."*

**Decision — The stranger offers double gold for your route schedules.**
- ✅ **Refuse, warn your partners, and change the schedules.** Crew +10. *"Trust is the only cargo you can't replace."*
- ⚠️ **String him along with false routes.** Crew +5, Supplies +5. *"A dangerous game for a freight agent — clever, but one slip costs everything."*
- ❌ **Take the gold — just once.** Crew −15, Cotton −10. *"Sold routes mean captured wagons and jailed friends. Once is all it takes."*

### Phase 6 — May–June 1865: "The Last Door Opens"
*Event:* Astonishing news, weeks old: General Lee surrendered in April. Yet near Brownsville, at Palmito Ranch, soldiers fight the war's last land battle — after the war is already decided. Your wagons are still on the road.

**Decision — What do you do with the freight business now?**
- ✅ **Stand down. Sell the last cotton honestly, pay every teamster in full.** Crew +15, Supplies +5. *"The war is over. The agents remembered kindly were the ones who paid fair to the last man."*
- ⚠️ **One last big run — prices are still high.** Cotton +5, Crew −10. *"Some tried it. With battles like Palmito Ranch still flaring, 'one last run' cost some men everything, for a cause already finished."*
- ❌ **Walk away and let the crews fend for themselves.** Crew −15. *"Abandoning the people who hauled for you through four years of war — that stain doesn't wash."*

**Map action — Bring your people home. Choose the final road.**
- ✅ **North through Galveston — settle the accounts and release the crews with their pay.** Crew +10. *"You stand on the Galveston docks in June 1865 as General Granger's soldiers come ashore — and hear freedom proclaimed for a quarter of a million enslaved Texans. Juneteenth. The biggest news the island ever carried."*
- ⚠️ **Stay in Matamoros and trade on.** Supplies +5, Crew −5. *"Some agents never came home. The story went on without them."*
- ❌ **Scatter — every man for himself.** Crew −10. *"Four years of trust, dissolved in a day."*

*(Ending computes the Freight Score → tier → shared Juneteenth debrief, Section 3.4.)*

---

## 5. Engine Integration

- **New adapter:** `server/src/games/runTheBlockade.js` — solo-only, **single variant** (`agent`), `totalActions: 12`, meters `{ cotton, supplies, crew }` start 50. Map-action choices carry a `position` (node/route id from Section 3.1) for the map markers, exactly like Hold the Line's.
- `mapInit()` returns the node graph (galveston, houston, sabinePass, kingRanch, brownsville, matamoros, laredo, eaglePass, gulf) with an `open` flag per door the phases flip (Galveston: open → Union → Texan; Brownsville: open → closed).
- Register in `games/index.js`; sessions use `{ gameId: 'run-the-blockade', mode: 'solo' }`. Everything else is stock engine.
- **Client:** route-map component (nodes, routes, wagon/ship markers, open/shut door states) + decision cards. The map is this build's main new UI work.

## 6. Visual & Audio Assets (Higgsfield MCP)

**Art direction:** *Semi-realistic cinematic historical illustration, Texas Gulf coast and border country, 1861–1865. Dignified, warm light, painterly. No battle gore, no glorification — working people, wagons, ships, weather. No text or logos. 16:9.*

| # | Asset | Prompt sketch |
|---|---|---|
| 1 | Title / hero | "A long cotton wagon train rolling south through brush country at golden hour, dust rising, riders alongside — vast and cinematic." |
| 2 | Route map (base) | "A stylized illustrated map of the Texas coast and Rio Grande border: Galveston, Houston, Sabine Pass, the King Ranch, Brownsville and Matamoros across the river, Laredo and Eagle Pass upriver, ship lanes in the Gulf. Warm parchment tones, clean and readable." |
| 3 | Phase 1 — blockade | "Distant Union warships on the horizon beyond a quiet Texas bay at dawn, a small sloop hiding among the reeds." |
| 4 | Phase 2 — Galveston falls | "Galveston wharves stacked with cotton bales under a gray sky, townsfolk hurrying, warships in the harbor — tension, no violence." |
| 5 | Phase 3 — cottonclads | "A river steamer armored with stacked cotton bales steaming into Galveston harbor before dawn, torchlight and smoke — dramatic, non-graphic." |
| 6 | Phase 4 — Sabine Pass / the road shifts | "A tiny earthen fort with a handful of gunners watching a fleet fill the pass, seen from far off through haze." |
| 7 | Phase 5 — the grind | "A worn wagon camp at night on the Cotton Road, teamsters resting oxen by firelight, endless dark brush country beyond." |
| 8 | Phase 6 — Juneteenth | "Galveston docks, June 1865: Union soldiers coming ashore as a diverse crowd — including Black Texans, men, women, and children — gathers with rising joy and hope. Respectful, luminous, historic." |
| 9 | Map icons | Flat vector: cotton wagon, sloop, Union patrol anchor, open/closed door badge. |
| 10 | *(Optional)* loop/ambience | Gulf wind, creaking wagons, distant gulls. Muted by default. |

*(Asset 8 is the most important image in the game — give it the most care.)*

## 7. Model Workflow

| Model | Use for |
|---|---|
| **Fable** | All event cards, choices, feedback, and the Juneteenth debrief — the tone here (working-people's view of a war, honest about slavery, ending in freedom) is the hardest writing in the four games. |
| **Opus** | The adapter, the route-map state (door open/shut flips per phase), map component wiring, Command Center check. |
| **Sonnet** | Map UI polish, art wiring, responsiveness, tests. |
| **Higgsfield** | Images per Section 6. |

Order: Fable content → Opus adapter + map → Higgsfield art → Sonnet polish → GitHub → Render → Wix (standard steps).

## 8. Teacher Command Center

Standard shared-engine Command Center. Single role → **one class-wide accuracy group** (like Hold the Line): *"Class — 24 students — 79% average."* PDF: Students table (Name · Status · Accuracy %) + class summary. Footer: "7th Grade Texas History · Run the Blockade · TEKS 7.5A, 7.5B." Session-only data; delete-on-end box; idle sweep.

## 9. Build Checklist & Test Plan (delta from the standard)

- [ ] All 12 actions filled in the adapter; map actions carry `position`; doors flip per phase (Galveston twice, Brownsville once)
- [ ] All-right = 100%; all-wrong = 0%; mixed = mid — verified server-side
- [ ] The three TEKS battles each appear at the right date and swing the map state
- [ ] Juneteenth debrief present in every ending tier; slavery named honestly in intro or debrief (7.5A)
- [ ] Non-graphic throughout; the player is an agent, not a soldier
- [ ] Standard items: reading level, art with alt text, responsive to 360 px, no browser storage, session-only data, PDF, end-session box

## 10. Teacher / Sensitivity Notes

- **Name slavery plainly (7.5A).** The intro or first event card should carry one honest line — e.g., *"The cotton in these wagons was planted and picked by enslaved people. Their story is the biggest one in this war, and it ends this game."* The debrief delivers on that promise at Juneteenth.
- **No Lost Cause framing.** The player never cheers secession; the Confederacy is the world the character works in, not a cause the game endorses. Feedback praises competence, honesty, and care for workers — never "the cause."
- **Palmito Ranch is the anti-war beat:** men died after the war was decided because news was slow. Let that land quietly.
- **Battles are told at a distance** — smoke, scale, astonishing results (Dowling's 47) — never casualties up close.
- **Mexico's role** is a geography lesson, not a loophole to admire: neutral ports were simply outside the blockade's legal reach — that's why the map mattered.

---
*Companion to Survive the Season, Claim the Land, Hold the Line, and President of the Republic. Shared engine (solo mode), same Command Center, same GitHub → Render → Wix workflow.*
