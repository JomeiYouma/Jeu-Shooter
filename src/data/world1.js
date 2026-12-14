/**
 * ═══════════════════════════════════════════════════════════════
 *  WORLD 1  —  Levels of the first world
 * ═══════════════════════════════════════════════════════════════
 *
 *  In `enemies`: `type` = index in enemyTypes.js
 */
import Level from '../classes/Level.js'
import World from '../classes/World.js'

const world1 = new World({
  name: 'Monde 1 — Fuite vers la base',
  nameKey: 'world.world1_name',
  levels: [
    // ── Level 1: Warm-up ───────────────────────────────────
    new Level({
      levelNo: 1,
      type: 'attack',
      enemies: [
        { timeOfEntry: 1, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 2.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 4, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 0 },
      ],
      amountOfItems: 6,
      amountOfObstacles: 2,
      rarity: 'common',
    }),

    // ── Level 2: First soldiers ───────────────────────────
    new Level({
      levelNo: 2,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 1.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 3, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 4, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 6, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 7.5, positionOfEntry: 'random', type: 0 },
      ],
      amountOfItems: 7,
      amountOfObstacles: 3,
      rarity: 'common',
    }),

    // ── Level 3: Bonus ───────────────────────────────────────
    new Level({
      levelNo: 3,
      type: 'bonus',
      enemies: [],
      amountOfItems: 5,
      amountOfObstacles: 4,
      rarity: 'rare',
    }),

    // ── Level 4: Raiders & soldiers ────────────────────────
    new Level({
      levelNo: 4,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 1, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 4.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 3,
      rarity: 'common',
    }),

    // ── Level 5: Mixed assault ───────────────────────────────
    new Level({
      levelNo: 5,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 1.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 2.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 4.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 6, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 7, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 6,
      amountOfObstacles: 4,
      rarity: 'rare',
    }),

    // ── Level 6: Snipers & bombers ──────────────────────────
    new Level({
      levelNo: 6,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 200, type: 6 },
        { timeOfEntry: 1, positionOfEntry: 700, type: 6 },
        { timeOfEntry: 2, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 4.5, positionOfEntry: 450, type: 6 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 7, positionOfEntry: 'random', type: 0 },
      ],
      amountOfItems: 6,
      amountOfObstacles: 4,
      rarity: 'rare',
    }),

    // ── Level 7: Bonus ───────────────────────────────────────
    new Level({
      levelNo: 7,
      type: 'bonus',
      enemies: [],
      amountOfItems: 10,
      amountOfObstacles: 5,
      rarity: 'epic',
    }),

    // ── Level 8: Turrets & tanks ─────────────────────────────
    new Level({
      levelNo: 8,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 300, type: 7 },
        { timeOfEntry: 1.5, positionOfEntry: 600, type: 7 },
        { timeOfEntry: 2.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 4, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 6, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 7, positionOfEntry: 450, type: 7 },
        { timeOfEntry: 8, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 6,
      amountOfObstacles: 5,
      rarity: 'rare',
    }),

    // ── Level 9: Total chaos ────────────────────────────────
    new Level({
      levelNo: 9,
      type: 'attack',
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 1, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 1.5, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 2.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3, positionOfEntry: 'random', type: 7 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 4, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 4.5, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 5, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 7.5, positionOfEntry: 'random', type: 7 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 6,
      rarity: 'epic',
    }),

    // ── Level 10: Boss ───────────────────────────────────────
    new Level({
      levelNo: 10,
      type: 'boss',
      enemies: [
        { timeOfEntry: 1, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 2, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3, positionOfEntry: 450, type: 3 },
        { timeOfEntry: 6, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 8, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 10, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 12, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 9,
      amountOfObstacles: 3,
      rarity: 'epic',
    }),

    // ════════════════════════════════════════════════════════
    //  ACT II — After the boss: difficulty steps up
    //  (each level uses enemyScale -> HP / damage / speed ×)
    // ════════════════════════════════════════════════════════

    // ── Level 11: Heavy restart ──────────────────────────────
    new Level({
      levelNo: 11,
      type: 'attack',
      enemyScale: 1.3,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 1.2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 2.2, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 3.2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 4.2, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 5.2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 6.2, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 7.2, positionOfEntry: 'random', type: 0 },
      ],
      amountOfItems: 7,
      amountOfObstacles: 4,
      rarity: 'rare',
    }),

    // ── Level 12: Raider pack ────────────────────────────────
    new Level({
      levelNo: 12,
      type: 'attack',
      enemyScale: 1.5,
      enemies: [
        { timeOfEntry: 0.3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 0.8, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 1.3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 2.3, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 3.0, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3.8, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 4.8, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 5.8, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 6.8, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 4,
      rarity: 'rare',
    }),

    // ── Level 13: Bonus (epic rewards) ───────────────────────
    new Level({
      levelNo: 13,
      type: 'bonus',
      enemies: [],
      amountOfItems: 8,
      amountOfObstacles: 5,
      rarity: 'epic',
    }),

    // ── Level 14: Heavy ambush ──────────────────────────────
    new Level({
      levelNo: 14,
      type: 'attack',
      enemyScale: 1.7,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 200, type: 2 },
        { timeOfEntry: 1.5, positionOfEntry: 700, type: 2 },
        { timeOfEntry: 2.5, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 4.5, positionOfEntry: 450, type: 5 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 7.5, positionOfEntry: 'random', type: 5 },
      ],
      amountOfItems: 7,
      amountOfObstacles: 5,
      rarity: 'rare',
    }),

    // ── Level 15: Sniper crossfire ──────────────────────────
    new Level({
      levelNo: 15,
      type: 'attack',
      enemyScale: 1.9,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 150, type: 6 },
        { timeOfEntry: 0.8, positionOfEntry: 750, type: 6 },
        { timeOfEntry: 2.0, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 3.0, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 4.0, positionOfEntry: 300, type: 6 },
        { timeOfEntry: 4.5, positionOfEntry: 600, type: 6 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 6.5, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 7.5, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 5,
      rarity: 'epic',
    }),

    // ── Level 16: Turret fortress ───────────────────────────
    new Level({
      levelNo: 16,
      type: 'attack',
      enemyScale: 2.1,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 200, type: 7 },
        { timeOfEntry: 1.0, positionOfEntry: 700, type: 7 },
        { timeOfEntry: 2.5, positionOfEntry: 450, type: 7 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 4.0, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 5.0, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 6.0, positionOfEntry: 300, type: 7 },
        { timeOfEntry: 6.5, positionOfEntry: 600, type: 7 },
        { timeOfEntry: 7.5, positionOfEntry: 'random', type: 2 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 6,
      rarity: 'epic',
    }),

    // ── Level 17: Bonus (legendary rewards) ──────────────────
    new Level({
      levelNo: 17,
      type: 'bonus',
      enemies: [],
      amountOfItems: 10,
      amountOfObstacles: 6,
      rarity: 'legendary',
    }),

    // ── Level 18: Firestorm ──────────────────────────────────
    new Level({
      levelNo: 18,
      type: 'attack',
      enemyScale: 2.4,
      enemies: [
        { timeOfEntry: 0.3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 0.8, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 1.3, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 1.8, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 2.3, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 2.8, positionOfEntry: 'random', type: 7 },
        { timeOfEntry: 3.5, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 4.2, positionOfEntry: 'random', type: 0 },
        { timeOfEntry: 4.8, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 6.2, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 7.0, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 7.8, positionOfEntry: 'random', type: 7 },
      ],
      amountOfItems: 9,
      amountOfObstacles: 6,
      rarity: 'epic',
    }),

    // ── Level 19: Final boss vanguard ───────────────────────
    new Level({
      levelNo: 19,
      type: 'attack',
      enemyScale: 2.7,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 200, type: 7 },
        { timeOfEntry: 1.0, positionOfEntry: 700, type: 7 },
        { timeOfEntry: 2.0, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 3.0, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 4.0, positionOfEntry: 150, type: 6 },
        { timeOfEntry: 4.5, positionOfEntry: 750, type: 6 },
        { timeOfEntry: 5.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 6.0, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 7.0, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 8.0, positionOfEntry: 'random', type: 1 },
      ],
      amountOfItems: 8,
      amountOfObstacles: 6,
      rarity: 'legendary',
    }),

    // ── Level 20: Final boss ─────────────────────────────────
    new Level({
      levelNo: 20,
      type: 'boss',
      enemyScale: 3.0,
      enemies: [
        { timeOfEntry: 0.5, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 1.2, positionOfEntry: 'random', type: 4 },
        { timeOfEntry: 2.0, positionOfEntry: 'random', type: 1 },
        { timeOfEntry: 3.0, positionOfEntry: 450, type: 3 },
        { timeOfEntry: 6.0, positionOfEntry: 'random', type: 7 },
        { timeOfEntry: 8.0, positionOfEntry: 'random', type: 6 },
        { timeOfEntry: 10.0, positionOfEntry: 'random', type: 5 },
        { timeOfEntry: 12.0, positionOfEntry: 'random', type: 2 },
        { timeOfEntry: 14.0, positionOfEntry: 'random', type: 7 },
        { timeOfEntry: 16.0, positionOfEntry: 'random', type: 4 },
      ],
      amountOfItems: 10,
      amountOfObstacles: 4,
      rarity: 'legendary',
    }),
  ],
})

export default world1
