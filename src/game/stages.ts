import {
  CollectibleDef,
  CrusherDef,
  EnemyDef,
  EnvironmentZoneDef,
  FallingTrapDef,
  JumpMarkerDef,
  PlatformDef,
  PopupSpikeDef,
  PortalDef,
  PortalTrapDef,
  RandomTrapZoneDef,
  SpikeDef,
  StageDefinition,
  WorldId,
} from './types';

const GROUND_Y = 196;
const GROUND_H = 44;

function coinLine(prefix: string, startX: number, y: number, count: number, gap = 22): CollectibleDef[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}_c${i + 1}`,
    kind: 'coin',
    x: startX + i * gap,
    y,
  }));
}

const CORE_CHAPTER_STAGES: StageDefinition[] = [
  // =========================================================================
  // ACT 1: CASTLE COURTYARD (Chapters 1 - 3)
  // =========================================================================
  {
    id: 'w1_s1',
    index: 1,
    world: 'meadows',
    worldCode: '1-1',
    name: 'Outer Castle Gates',
    subtitle: 'Breach the Courtyard Guards',
    storyChapter: 'Chapter 1: The Kidnapping',
    storySpeaker: 'Royal Messenger',
    storyLine:
      'Emergency! The Button Eater kidnapped Queen Pixelia! Castle soldiers & dragons block every gate—fight through with ONE BUTTON!',
    mechanicTag: 'Guards · Random Traps · Boss',
    width: 1960,
    height: 240,
    heroSpeed: 98,
    spawn: { x: 34, y: GROUND_Y - 18 },
    exit: { x: 1890, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1540,
    goldTime: 36,
    silverTime: 50,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 432, y: GROUND_Y, w: 300, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 732, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.34 },
      { id: 'p3', x: 778, y: GROUND_Y, w: 290, h: GROUND_H, kind: 'solid' },
      { id: 'p3_hi', x: 870, y: 152, w: 120, h: 16, kind: 'bridge' },
      { id: 'p4', x: 1124, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1520, y: GROUND_Y, w: 440, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 255, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 965, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 545, y: GROUND_Y - 8, w: 21, triggerRange: 92, randomChance: 1 },
      { id: 'ps2', x: 1240, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 645, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 135, maxX: 230, floorY: GROUND_Y, count: 1 },
      { minX: 1315, maxX: 1455, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 355, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 836, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.06 },
      { id: 'jm3', x: 1044, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm4', x: 1460, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 490, y: GROUND_Y - 22, patrolMinX: 455, patrolMaxX: 530, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 920, y: 152 - 22, hp: 1 },
      { id: 'e_sol2', kind: 'soldier', x: 1185, y: GROUND_Y - 22, patrolMinX: 1145, patrolMaxX: 1225, hp: 2 },
      {
        id: 'boss_1',
        kind: 'soldier',
        x: 1790,
        y: GROUND_Y - 22,
        patrolMinX: 1690,
        patrolMaxX: 1835,
        hp: 4,
        isBoss: true,
        bossName: 'CAPTAIN IRONHELM',
        specialAttack: 'spear_rush',
      },
    ],
    collectibles: [
      ...coinLine('w1s1_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 400, y: 132 },
      ...coinLine('w1s1_b', 575, 152, 4),
      { id: 's2', kind: 'star', x: 930, y: 118 },
      ...coinLine('w1s1_c', 1170, 156, 4),
      { id: 's3', kind: 'star', x: 1495, y: 132 },
      { id: 'h1', kind: 'heart', x: 1536, y: 168 },
    ],
    chickens: [{ id: 'ch1', x: 70, y: GROUND_Y - 14, quip: 'WATCH FOR POPUP TRAPS!' }],
    signs: [
      { id: 'sg1', x: 105, y: GROUND_Y - 18, text: 'TRAPS KILL INSTANTLY!' },
      { id: 'sg2', x: 1550, y: GROUND_Y - 18, text: 'COUNTER BOSS SPEARS!' },
    ],
  },

  {
    id: 'w1_s2',
    index: 2,
    world: 'meadows',
    worldCode: '1-2',
    name: 'Drawbridge Barracks',
    subtitle: 'Crossbow Ambush & Heavy Gates',
    storyChapter: 'Chapter 2: The Castle Garrison',
    storySpeaker: 'Hero',
    storyLine:
      'Royal archers and halberd soldiers hold the inner drawbridge! Reflect their arrows back and smash open the iron gate.',
    mechanicTag: 'Archers · Crates · Gate Boss',
    width: 2040,
    height: 240,
    heroSpeed: 100,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 1965, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1610,
    goldTime: 40,
    silverTime: 55,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: 'p1_cr', x: 460, y: GROUND_Y, w: 48, h: 16, kind: 'crumble', crumbleDelay: 0.34 },
      { id: 'p2', x: 508, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p2_hi', x: 640, y: 148, w: 120, h: 16, kind: 'bridge' },
      { id: 'p3', x: 922, y: GROUND_Y, w: 320, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1296, y: GROUND_Y, w: 280, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1590, y: GROUND_Y, w: 450, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 605, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1390, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 245, y: GROUND_Y - 8, w: 21, triggerRange: 92, randomChance: 1 },
      { id: 'ps2', x: 1125, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 775, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 95, randomChance: 1 },
      { id: 'ft2', x: 1465, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 95, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 220, floorY: GROUND_Y, count: 1 },
      { minX: 960, maxX: 1090, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 610, y: GROUND_Y - 22, w: 24, h: 22, boost: 1.08 },
      { id: 'jm2', x: 842, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm3', x: 1216, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [
      { id: 'c1', x: 315, y: GROUND_Y - 20, pushDistance: 58, switchX: 372, linkedGateId: 'g1' },
    ],
    levers: [{ id: 'lv1', x: 1030, y: GROUND_Y - 18, linkedGateId: 'g2' }],
    gates: [
      { id: 'g1', x: 416, y: GROUND_Y - 48, h: 48 },
      { id: 'g2', x: 1188, y: GROUND_Y - 48, h: 48 },
    ],
    portals: [],
    crushers: [],
    enemies: [
      { id: 'e_arc1', kind: 'archer', x: 695, y: 148 - 22, hp: 1 },
      { id: 'e_sol1', kind: 'soldier', x: 560, y: GROUND_Y - 22, patrolMinX: 525, patrolMaxX: 590, hp: 2 },
      { id: 'e_gob1', kind: 'goblin', x: 980, y: GROUND_Y - 18, patrolMinX: 940, patrolMaxX: 1020, hp: 2 },
      { id: 'e_arc2', kind: 'archer', x: 1345, y: GROUND_Y - 22, hp: 1 },
      {
        id: 'boss_2',
        kind: 'archer',
        x: 1875,
        y: GROUND_Y - 22,
        patrolMinX: 1840,
        patrolMaxX: 1900,
        hp: 5,
        isBoss: true,
        bossName: 'ROYAL MARKSMAN VEX',
        specialAttack: 'arrow_shot',
      },
    ],
    collectibles: [
      ...coinLine('w1s2_a', 140, 170, 4),
      { id: 's1', kind: 'star', x: 478, y: 134 },
      ...coinLine('w1s2_b', 655, 118, 4),
      { id: 's2', kind: 'star', x: 890, y: 130 },
      { id: 'sec1', kind: 'secret_button', x: 745, y: 112 },
      ...coinLine('w1s2_c', 1325, 152, 4),
      { id: 's3', kind: 'star', x: 1520, y: 144 },
      { id: 'h1', kind: 'heart', x: 1605, y: 168 },
    ],
    chickens: [{ id: 'ch2', x: 940, y: GROUND_Y - 14, quip: 'REFLECT ARROWS WITH ONE BUTTON!' }],
  },

  {
    id: 'w1_s3',
    index: 3,
    world: 'meadows',
    worldCode: '1-3',
    name: 'Courtyard Keep',
    subtitle: 'First Fire Dragon Guardian',
    storyChapter: 'Chapter 3: Dragon of the Keep',
    storySpeaker: 'Queen Pixelia (Echo)',
    storyLine:
      'Watch out! A young Fire Dragon with a roaring Flamethrower guards the Dungeon entrance—leap over its flames and counter!',
    mechanicTag: 'Flamethrower Dragon Boss',
    width: 2100,
    height: 240,
    heroSpeed: 102,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2025, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1660,
    goldTime: 42,
    silverTime: 58,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 434, y: GROUND_Y, w: 320, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 754, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.32 },
      { id: 'p3', x: 800, y: GROUND_Y, w: 340, h: GROUND_H, kind: 'solid' },
      { id: 'p3_hi', x: 920, y: 150, w: 120, h: 16, kind: 'bridge' },
      { id: 'p4', x: 1196, y: GROUND_Y, w: 410, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1640, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 545, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1320, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 270, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: 'ps2', x: 1045, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1485, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 670, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1410, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 240, floorY: GROUND_Y, count: 1 },
      { minX: 835, maxX: 990, floorY: GROUND_Y, count: 1 },
      { minX: 1225, maxX: 1305, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 356, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 886, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.08 },
      { id: 'jm3', x: 1114, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 490, y: GROUND_Y - 22, patrolMinX: 450, patrolMaxX: 530, hp: 2 },
      { id: 'e_dr1', kind: 'fire_dragon', x: 985, y: 126, patrolMinX: 920, patrolMaxX: 1060, hp: 2 },
      { id: 'e_sol2', kind: 'soldier', x: 1260, y: GROUND_Y - 22, patrolMinX: 1215, patrolMaxX: 1305, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1555, y: GROUND_Y - 22, hp: 1 },
      {
        id: 'boss_3',
        kind: 'fire_dragon',
        x: 1890,
        y: 138,
        patrolMinX: 1835,
        patrolMaxX: 1945,
        hp: 6,
        isBoss: true,
        bossName: 'EMBER DRAKE',
        specialAttack: 'flamethrower',
      },
    ],
    collectibles: [
      ...coinLine('w1s3_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 405, y: 130 },
      ...coinLine('w1s3_b', 935, 118, 4),
      { id: 's2', kind: 'star', x: 1166, y: 130 },
      { id: 'sec2', kind: 'secret_button', x: 990, y: 92 },
      ...coinLine('w1s3_c', 1350, 152, 4),
      { id: 's3', kind: 'star', x: 1560, y: 136 },
      { id: 'h1', kind: 'heart', x: 1658, y: 168 },
    ],
    chickens: [{ id: 'ch3', x: 64, y: GROUND_Y - 14, quip: 'JUMP OVER DRAGON FLAMETHROWERS!' }],
  },

  // =========================================================================
  // ACT 2: FROZEN DUNGEONS (Chapters 4 - 6)
  // =========================================================================
  {
    id: 'w2_s1',
    index: 4,
    world: 'factory',
    worldCode: '2-1',
    name: 'Frozen Crusher Vault',
    subtitle: 'Freeze Crushers & Ice Wyrms',
    storyChapter: 'Chapter 4: Into the Dungeons',
    storySpeaker: 'Hero',
    storyLine:
      'Down in the Frozen Dungeons! Giant iron crushers, dungeon guards, and Frost Wyrms shooting ice shards block the cellars.',
    mechanicTag: 'Freeze · Ice Dragon · Boss',
    width: 2140,
    height: 240,
    heroSpeed: 102,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2065, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1700,
    goldTime: 44,
    silverTime: 60,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 500, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 554, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'ice' },
      { id: 'p3_cr', x: 934, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.32 },
      { id: 'p3', x: 980, y: GROUND_Y, w: 350, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1384, y: GROUND_Y, w: 280, h: GROUND_H, kind: 'ice' },
      { id: 'p5_boss', x: 1680, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [{ id: 'sp1', x: 1125, y: GROUND_Y - 8, w: 21 }],
    popupSpikes: [
      { id: 'ps1', x: 410, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: 'ps2', x: 1475, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 645, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1235, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 125, maxX: 220, floorY: GROUND_Y, count: 1 },
      { minX: 730, maxX: 890, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 476, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1304, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 265, y: 92, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 122 },
      { id: 'cr2', x: 1030, y: 92, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 135 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 590, y: GROUND_Y - 22, patrolMinX: 565, patrolMaxX: 635, hp: 2 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 830, y: 124, patrolMinX: 760, patrolMaxX: 895, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1290, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_garg1', kind: 'gargoyle', x: 1550, y: 128, patrolMinX: 1495, patrolMaxX: 1620, hp: 2 },
      {
        id: 'boss_4',
        kind: 'goblin',
        x: 1945,
        y: GROUND_Y - 18,
        patrolMinX: 1845,
        patrolMaxX: 1995,
        hp: 6,
        isBoss: true,
        bossName: 'DUNGEON WARDEN GRIM',
        specialAttack: 'mace_charge',
      },
    ],
    collectibles: [
      ...coinLine('w2s1_a', 135, 168, 4),
      { id: 's1', kind: 'star', x: 522, y: 130 },
      ...coinLine('w2s1_b', 730, 152, 4),
      { id: 's2', kind: 'star', x: 1044, y: 134 },
      ...coinLine('w2s1_c', 1405, 158, 4),
      { id: 's3', kind: 'star', x: 1605, y: 134 },
      { id: 'h1', kind: 'heart', x: 1698, y: 168 },
    ],
  },

  {
    id: 'w2_s2',
    index: 5,
    world: 'factory',
    worldCode: '2-2',
    name: 'Glacier Garrison',
    subtitle: 'Soldiers, Low Pipes & Rolling Blades',
    storyChapter: 'Chapter 5: The Frozen Armory',
    storySpeaker: 'Royal Soldier (Defector)',
    storyLine:
      'Slide under frozen iron pipes, freeze rolling saw-bots, and defeat the Armored Gargoyle blocking the deep cells!',
    mechanicTag: 'Slide · Freeze · Gargoyle Boss',
    width: 2180,
    height: 240,
    heroSpeed: 104,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2105, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1740,
    goldTime: 45,
    silverTime: 62,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 580, h: GROUND_H, kind: 'ice' },
      { id: 'lc1', x: 240, y: GROUND_Y - 40, w: 92, h: 27, kind: 'low_ceiling' },
      { id: 'p2', x: 634, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p3_cr', x: 994, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.3 },
      { id: 'p3', x: 1040, y: GROUND_Y, w: 320, h: GROUND_H, kind: 'ice' },
      { id: 'lc2', x: 1120, y: GROUND_Y - 40, w: 88, h: 27, kind: 'low_ceiling' },
      { id: 'p4', x: 1414, y: GROUND_Y, w: 290, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1720, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'ice' },
    ],
    spikes: [{ id: 'sp1', x: 840, y: GROUND_Y - 8, w: 21 }],
    popupSpikes: [
      { id: 'ps1', x: 460, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: 'ps2', x: 1515, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 755, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1615, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 120, maxX: 205, floorY: GROUND_Y, count: 1 },
      { minX: 1235, maxX: 1340, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 556, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1334, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    slideZones: [
      { id: 'sz1', x: 200, y: GROUND_Y - 26, w: 48, h: 26 },
      { id: 'sz2', x: 1080, y: GROUND_Y - 26, w: 48, h: 26 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 675, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: 655, maxPos: 740, speed: 78 },
      { id: 'cr2', x: 1455, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 132 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 390, y: GROUND_Y - 22, patrolMinX: 350, patrolMaxX: 430, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 935, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 1265, y: 122, patrolMinX: 1210, patrolMaxX: 1320, hp: 2 },
      {
        id: 'boss_5',
        kind: 'gargoyle',
        x: 1965,
        y: 124,
        patrolMinX: 1870,
        patrolMaxX: 2020,
        hp: 6,
        isBoss: true,
        bossName: 'GARGOYLE LORD KRYO',
        specialAttack: 'dive_slam',
      },
    ],
    collectibles: [
      ...coinLine('w2s2_a', 250, GROUND_Y - 12, 4),
      { id: 's1', kind: 'star', x: 604, y: 132 },
      ...coinLine('w2s2_b', 875, 152, 4),
      { id: 's2', kind: 'star', x: 1150, y: GROUND_Y - 12 },
      { id: 'sec3', kind: 'secret_button', x: 1008, y: 132 },
      ...coinLine('w2s2_c', 1530, 152, 4),
      { id: 's3', kind: 'star', x: 1650, y: 132 },
      { id: 'h1', kind: 'heart', x: 1738, y: 168 },
    ],
  },

  {
    id: 'w2_s3',
    index: 6,
    world: 'factory',
    worldCode: '2-3',
    name: 'Frost Wyrm Sanctum',
    subtitle: 'Glacial Ice Dragon Boss',
    storyChapter: 'Chapter 6: The Frost Wyrm',
    storySpeaker: 'Glacial Frost Wyrm',
    storyLine:
      'No intruder leaves the Frozen Dungeons alive! Counter my Ice Shard barrages if you dare!',
    mechanicTag: 'Ice Shard Dragon Boss',
    width: 2220,
    height: 240,
    heroSpeed: 105,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2145, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1770,
    goldTime: 46,
    silverTime: 64,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'ice' },
      { id: 'p2', x: 474, y: GROUND_Y, w: 340, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 814, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.3 },
      { id: 'p3', x: 860, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'ice' },
      { id: 'p4_mv', x: 1270, y: 176, w: 72, h: 16, kind: 'moving', moveAxis: 'y', moveRange: 22, moveSpeed: 2.2 },
      { id: 'p5', x: 1392, y: GROUND_Y, w: 330, h: GROUND_H, kind: 'solid' },
      { id: 'p6_boss', x: 1750, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'ice' },
    ],
    spikes: [
      { id: 'sp1', x: 640, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1520, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 315, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: 'ps2', x: 995, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: 'ps3', x: 1645, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 540, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1125, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 125, maxX: 250, floorY: GROUND_Y, count: 1 },
      { minX: 1410, maxX: 1500, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 396, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1196, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm3', x: 1318, y: 154, w: 24, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 700, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 138 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 500, y: GROUND_Y - 22, patrolMinX: 480, patrolMaxX: 540, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 920, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 1085, y: 126, patrolMinX: 1020, patrolMaxX: 1165, hp: 2 },
      { id: 'e_sol2', kind: 'soldier', x: 1585, y: GROUND_Y - 22, patrolMinX: 1545, patrolMaxX: 1625, hp: 2 },
      {
        id: 'boss_6',
        kind: 'ice_dragon',
        x: 2010,
        y: 132,
        patrolMinX: 1945,
        patrolMaxX: 2055,
        hp: 7,
        isBoss: true,
        bossName: 'GLACIAL FROST WYRM',
        specialAttack: 'ice_shards',
      },
    ],
    collectibles: [
      ...coinLine('w2s3_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 446, y: 130 },
      ...coinLine('w2s3_b', 880, 152, 4),
      { id: 's2', kind: 'star', x: 1300, y: 122 },
      { id: 'sec4', kind: 'secret_button', x: 1298, y: 92 },
      ...coinLine('w2s3_c', 1425, 156, 4),
      { id: 's3', kind: 'star', x: 1680, y: 136 },
      { id: 'h1', kind: 'heart', x: 1768, y: 168 },
    ],
    chickens: [{ id: 'ch4', x: 490, y: GROUND_Y - 14, quip: 'COUNTER FROST SHARDS RIGHT BACK!' }],
  },

  // =========================================================================
  // ACT 3: DRAGON RAMPARTS (Chapters 7 - 9)
  // =========================================================================
  {
    id: 'w3_s1',
    index: 7,
    world: 'sandstorm',
    worldCode: '3-1',
    name: 'Sunlit Castle Ramparts',
    subtitle: 'Flamethrower Dragons & Pikemen',
    storyChapter: 'Chapter 7: Scaling the Ramparts',
    storySpeaker: 'Hero',
    storyLine:
      'Out of the dungeons onto the blazing castle walls! Fire Dragons swoop overhead with flamethrowers while royal pikemen charge!',
    mechanicTag: 'Fire Dragons · Soldiers · Boss',
    width: 2240,
    height: 240,
    heroSpeed: 106,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2165, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1790,
    goldTime: 46,
    silverTime: 64,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p1_cr', x: 420, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.3 },
      { id: 'p2', x: 466, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p3', x: 882, y: GROUND_Y, w: 340, h: GROUND_H, kind: 'solid' },
      { id: 'p3_hi', x: 965, y: 150, w: 130, h: 16, kind: 'bridge' },
      { id: 'p4', x: 1278, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1770, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 635, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1445, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 295, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1125, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1610, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 745, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1530, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 255, floorY: GROUND_Y, count: 1 },
      { minX: 1305, maxX: 1415, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 800, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 930, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.08 },
      { id: 'jm3', x: 1196, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 540, y: GROUND_Y - 22, patrolMinX: 495, patrolMaxX: 605, hp: 2 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 690, y: 126, patrolMinX: 645, patrolMaxX: 775, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1020, y: 150 - 22, hp: 1 },
      { id: 'e_st1', kind: 'storm_dragon', x: 1390, y: 118, patrolMinX: 1320, patrolMaxX: 1470, hp: 2 },
      { id: 'e_sol2', kind: 'soldier', x: 1680, y: GROUND_Y - 22, patrolMinX: 1640, patrolMaxX: 1720, hp: 2 },
      {
        id: 'boss_7',
        kind: 'soldier',
        x: 2025,
        y: GROUND_Y - 22,
        patrolMinX: 1930,
        patrolMaxX: 2075,
        hp: 7,
        isBoss: true,
        bossName: 'MARSHAL SUNSPEAR',
        specialAttack: 'spear_rush',
      },
    ],
    collectibles: [
      ...coinLine('w3s1_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 440, y: 134 },
      ...coinLine('w3s1_b', 980, 118, 4),
      { id: 's2', kind: 'star', x: 1248, y: 132 },
      ...coinLine('w3s1_c', 1475, 152, 4),
      { id: 's3', kind: 'star', x: 1680, y: 134 },
      { id: 'h1', kind: 'heart', x: 1788, y: 168 },
    ],
  },

  {
    id: 'w3_s2',
    index: 8,
    world: 'sandstorm',
    worldCode: '3-2',
    name: 'Dragon Chasm Run',
    subtitle: 'Rolling Boulder + Thunder Drakes',
    storyChapter: 'Chapter 8: Siege Boulder Escape',
    storySpeaker: 'Royal Chicken',
    storyLine:
      'A giant siege boulder is rolling right behind you! Outrun it past crumbling bridges, archers, and a Storm Drake Boss!',
    mechanicTag: 'Boulder Chase · Storm Boss',
    width: 2260,
    height: 240,
    heroSpeed: 110,
    spawn: { x: 46, y: GROUND_Y - 18 },
    exit: { x: 2185, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1810,
    goldTime: 45,
    silverTime: 62,
    chaseBoulder: true,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 516, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 876, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.3 },
      { id: 'p3', x: 922, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1338, y: GROUND_Y, w: 410, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1790, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 270, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1090, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 645, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1465, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 770, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft2', x: 1615, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 145, maxX: 245, floorY: GROUND_Y, count: 1 },
      { minX: 955, maxX: 1060, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 434, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1256, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm3', x: 1724, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 565, y: GROUND_Y - 22, patrolMinX: 530, patrolMaxX: 610, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1210, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 1545, y: 124, patrolMinX: 1495, patrolMaxX: 1620, hp: 2 },
      {
        id: 'boss_8',
        kind: 'storm_dragon',
        x: 2045,
        y: 126,
        patrolMinX: 1985,
        patrolMaxX: 2095,
        hp: 7,
        isBoss: true,
        bossName: 'STORM DRAKE VOLT',
        specialAttack: 'lightning',
      },
    ],
    collectibles: [
      ...coinLine('w3s2_a', 155, 168, 4),
      { id: 's1', kind: 'star', x: 486, y: 132 },
      ...coinLine('w3s2_b', 945, 152, 4),
      { id: 's2', kind: 'star', x: 1308, y: 132 },
      { id: 'sec5', kind: 'secret_button', x: 892, y: 128 },
      ...coinLine('w3s2_c', 1510, 154, 4),
      { id: 's3', kind: 'star', x: 1764, y: 132 },
      { id: 'h1', kind: 'heart', x: 1808, y: 168 },
    ],
    chickens: [{ id: 'ch5', x: 540, y: GROUND_Y - 14, quip: 'DODGE THE LIGHTNING BOLTS!' }],
  },

  {
    id: 'w3_s3',
    index: 9,
    world: 'sandstorm',
    worldCode: '3-3',
    name: 'Inferno Dragon Nest',
    subtitle: 'Crimson Dragon Lord Boss',
    storyChapter: 'Chapter 9: The Inferno Lord',
    storySpeaker: 'Crimson Inferno Lord',
    storyLine:
      'My castle ramparts burn eternal! Face my elite soldiers and survive my blazing Flamethrower!',
    mechanicTag: 'All Traps · Inferno Boss',
    width: 2300,
    height: 240,
    heroSpeed: 108,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2225, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1850,
    goldTime: 48,
    silverTime: 66,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 476, y: GROUND_Y, w: 340, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 816, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p3', x: 862, y: GROUND_Y, w: 400, h: GROUND_H, kind: 'solid' },
      { id: 'p4_cr', x: 1262, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p4', x: 1308, y: GROUND_Y, w: 480, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1830, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 645, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1495, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 280, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1055, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1675, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 545, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1170, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft3', x: 1585, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 135, maxX: 245, floorY: GROUND_Y, count: 1 },
      { minX: 895, maxX: 1015, floorY: GROUND_Y, count: 1 },
      { minX: 1335, maxX: 1465, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 396, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1764, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 710, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 140 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 500, y: GROUND_Y - 22, patrolMinX: 480, patrolMaxX: 540, hp: 2 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 965, y: 124, patrolMinX: 900, patrolMaxX: 1030, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1220, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 1420, y: 122, patrolMinX: 1355, patrolMaxX: 1475, hp: 2 },
      { id: 'e_sol2', kind: 'soldier', x: 1720, y: GROUND_Y - 22, patrolMinX: 1690, patrolMaxX: 1760, hp: 2 },
      {
        id: 'boss_9',
        kind: 'fire_dragon',
        x: 2085,
        y: 134,
        patrolMinX: 2020,
        patrolMaxX: 2135,
        hp: 8,
        isBoss: true,
        bossName: 'CRIMSON INFERNO LORD',
        specialAttack: 'flamethrower',
      },
    ],
    collectibles: [
      ...coinLine('w3s3_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 446, y: 132 },
      ...coinLine('w3s3_b', 885, 152, 4),
      { id: 's2', kind: 'star', x: 1280, y: 132 },
      { id: 'sec6', kind: 'secret_button', x: 834, y: 126 },
      ...coinLine('w3s3_c', 1520, 152, 4),
      { id: 's3', kind: 'star', x: 1805, y: 132 },
      { id: 'h1', kind: 'heart', x: 1848, y: 168 },
    ],
  },

  // =========================================================================
  // ACT 4: CURSED RIFT HALLS (Chapters 10 - 12)
  // =========================================================================
  {
    id: 'w4_s1',
    index: 10,
    world: 'glitchgate',
    worldCode: '4-1',
    name: 'Portal Rift Corridor',
    subtitle: 'Teleport Warps & Phantom Wisps',
    storyChapter: 'Chapter 10: The Cursed Halls',
    storySpeaker: 'Hero',
    storyLine:
      'Inside the Cursed Rift Halls! Teleport past void chasms, deflect Wisp & Shadow Dragon orbs, and beware vanishing floors!',
    mechanicTag: 'Portals · Shadow Dragon · Boss',
    width: 2300,
    height: 240,
    heroSpeed: 108,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2225, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1850,
    goldTime: 48,
    silverTime: 66,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 360, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 480, y: 156, w: 280, h: 16, kind: 'solid' },
      { id: 'p3', x: 816, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p3_cr', x: 1236, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p4', x: 1282, y: GROUND_Y, w: 500, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1830, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 985, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1520, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 215, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1135, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1665, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 910, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1425, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 115, maxX: 195, floorY: GROUND_Y, count: 1 },
      { minX: 1315, maxX: 1410, floorY: GROUND_Y, count: 1 },
      { minX: 1555, maxX: 1650, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 734, y: 134, w: 26, h: 22 },
      { id: 'jm2', x: 1756, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [
      { id: 'pt1', x: 318, y: GROUND_Y - 30, destX: 498, destY: 134, color: 'magenta' },
    ],
    crushers: [],
    enemies: [
      { id: 'e_wisp1', kind: 'wisp', x: 640, y: 116, patrolMinX: 575, patrolMaxX: 720, hp: 1 },
      { id: 'e_sol1', kind: 'soldier', x: 870, y: GROUND_Y - 22, patrolMinX: 830, patrolMaxX: 905, hp: 2 },
      { id: 'e_sh1', kind: 'shadow_dragon', x: 1090, y: 122, patrolMinX: 1020, patrolMaxX: 1165, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1475, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_wisp2', kind: 'wisp', x: 1715, y: 142, patrolMinX: 1650, patrolMaxX: 1765, hp: 1 },
      {
        id: 'boss_10',
        kind: 'wisp',
        x: 2080,
        y: 132,
        patrolMinX: 2005,
        patrolMaxX: 2135,
        hp: 7,
        isBoss: true,
        bossName: 'PHANTOM OVERLORD',
        specialAttack: 'wisp_orb',
      },
    ],
    collectibles: [
      ...coinLine('w4s1_a', 135, 168, 4),
      { id: 's1', kind: 'star', x: 590, y: 120 },
      ...coinLine('w4s1_b', 930, 152, 4),
      { id: 's2', kind: 'star', x: 1255, y: 132 },
      { id: 'sec7', kind: 'secret_button', x: 695, y: 114 },
      ...coinLine('w4s1_c', 1555, 152, 4),
      { id: 's3', kind: 'star', x: 1805, y: 132 },
      { id: 'h1', kind: 'heart', x: 1848, y: 168 },
    ],
  },

  {
    id: 'w4_s2',
    index: 11,
    world: 'glitchgate',
    worldCode: '4-2',
    name: 'Illusion Trap Gallery',
    subtitle: 'Decoys, Vanishing Floors & Storm Drakes',
    storyChapter: 'Chapter 11: Hall of Deception',
    storySpeaker: 'Royal Chicken',
    storyLine:
      'Half these buttons are fakes and the floors disappear beneath your boots! Trust your reflexes and defeat the Rift Knight!',
    mechanicTag: 'Decoys · Vanishing Floor · Boss',
    width: 2340,
    height: 240,
    heroSpeed: 110,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2265, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1890,
    goldTime: 50,
    silverTime: 68,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 400, h: GROUND_H, kind: 'solid' },
      { id: 'p1_cr', x: 400, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p2', x: 446, y: GROUND_Y, w: 400, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 846, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p3', x: 892, y: GROUND_Y, w: 440, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1388, y: GROUND_Y, w: 440, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1870, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 650, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1580, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 265, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1075, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1715, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 560, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft2', x: 1205, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
      { id: 'ft3', x: 1490, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 120, maxX: 235, floorY: GROUND_Y, count: 1 },
      { minX: 930, maxX: 1045, floorY: GROUND_Y, count: 1 },
      { minX: 1615, maxX: 1705, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 1306, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1804, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [{ id: 'c_decoy', x: 495, y: GROUND_Y - 20, pushDistance: 0, decoy: true }],
    levers: [
      { id: 'lv_decoy', x: 750, y: GROUND_Y - 18, linkedGateId: 'none', decoy: true },
      { id: 'lv_real', x: 1145, y: GROUND_Y - 18, linkedGateId: 'g1' },
    ],
    gates: [{ id: 'g1', x: 1280, y: GROUND_Y - 48, h: 48 }],
    portals: [{ id: 'pt_decoy', x: 960, y: GROUND_Y - 30, destX: 960, destY: 166, color: 'cyan', decoy: true }],
    crushers: [],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 590, y: GROUND_Y - 22, patrolMinX: 550, patrolMaxX: 630, hp: 2 },
      { id: 'e_st1', kind: 'storm_dragon', x: 1030, y: 120, patrolMinX: 950, patrolMaxX: 1110, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1435, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_garg1', kind: 'gargoyle', x: 1665, y: 126, patrolMinX: 1610, patrolMaxX: 1740, hp: 2 },
      {
        id: 'boss_11',
        kind: 'soldier',
        x: 2125,
        y: GROUND_Y - 22,
        patrolMinX: 2020,
        patrolMaxX: 2175,
        hp: 8,
        isBoss: true,
        bossName: 'RIFT COMMANDER ZANE',
        specialAttack: 'spear_rush',
      },
    ],
    collectibles: [
      ...coinLine('w4s2_a', 140, 168, 4),
      { id: 's1', kind: 'star', x: 420, y: 132 },
      ...coinLine('w4s2_b', 690, 152, 4),
      { id: 's2', kind: 'star', x: 865, y: 132 },
      { id: 'sec8', kind: 'secret_button', x: 1358, y: 128 },
      ...coinLine('w4s2_c', 1515, 152, 4),
      { id: 's3', kind: 'star', x: 1845, y: 132 },
      { id: 'h1', kind: 'heart', x: 1888, y: 168 },
    ],
    chickens: [{ id: 'ch6', x: 715, y: GROUND_Y - 14, quip: 'IGNORE GREY DECOY TRAPS!' }],
  },

  {
    id: 'w4_s3',
    index: 12,
    world: 'glitchgate',
    worldCode: '4-3',
    name: 'Void Dragon Spire',
    subtitle: 'Shadow Dragon Boss Battle',
    storyChapter: 'Chapter 12: Shadow of the Spire',
    storySpeaker: 'Void Shadow Dragon',
    storyLine:
      'Beyond my Rift Spire lies Button Master Tower! Counter my Void Plasma Orbs if you hope to climb higher!',
    mechanicTag: 'Void Dragon · Random Traps',
    width: 2380,
    height: 240,
    heroSpeed: 112,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2305, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1930,
    goldTime: 52,
    silverTime: 70,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 476, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 856, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p3', x: 902, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1378, y: GROUND_Y, w: 490, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1910, y: GROUND_Y, w: 470, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 675, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1565, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 295, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1120, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1740, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 560, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft2', x: 1235, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft3', x: 1650, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 255, floorY: GROUND_Y, count: 1 },
      { minX: 940, maxX: 1080, floorY: GROUND_Y, count: 1 },
      { minX: 1410, maxX: 1535, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 396, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1296, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm3', x: 1844, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 745, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 144 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 515, y: GROUND_Y - 22, patrolMinX: 485, patrolMaxX: 555, hp: 2 },
      { id: 'e_sh1', kind: 'shadow_dragon', x: 1045, y: 122, patrolMinX: 960, patrolMaxX: 1110, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1270, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 1495, y: 124, patrolMinX: 1430, patrolMaxX: 1560, hp: 2 },
      { id: 'e_sol2', kind: 'soldier', x: 1795, y: GROUND_Y - 22, patrolMinX: 1755, patrolMaxX: 1835, hp: 2 },
      {
        id: 'boss_12',
        kind: 'shadow_dragon',
        x: 2155,
        y: 128,
        patrolMinX: 2090,
        patrolMaxX: 2205,
        hp: 8,
        isBoss: true,
        bossName: 'VOID SHADOW DRAGON',
        specialAttack: 'dark_orb',
      },
    ],
    collectibles: [
      ...coinLine('w4s3_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 448, y: 132 },
      ...coinLine('w4s3_b', 935, 152, 4),
      { id: 's2', kind: 'star', x: 1350, y: 132 },
      ...coinLine('w4s3_c', 1585, 152, 4),
      { id: 's3', kind: 'star', x: 1885, y: 132 },
      { id: 'h1', kind: 'heart', x: 1928, y: 168 },
    ],
  },

  // =========================================================================
  // ACT 5: BUTTON MASTER TOWER (Chapters 13 - 15 — Final Royal Rescue!)
  // =========================================================================
  {
    id: 'w5_s1',
    index: 13,
    world: 'tower',
    worldCode: '5-1',
    name: 'Royal Guard Ascent',
    subtitle: 'Elite Military Phalanx & All Traps',
    storyChapter: 'Chapter 13: Storming the Tower',
    storySpeaker: 'General Dreadspear',
    storyLine:
      'Soldiers! Archers! Hold the grand staircase of Button Master Tower! Nobody reaches the throne room!',
    mechanicTag: 'Royal Army · General Boss',
    width: 2420,
    height: 240,
    heroSpeed: 112,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2345, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 1960,
    goldTime: 52,
    silverTime: 72,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: 'lc1', x: 240, y: GROUND_Y - 40, w: 86, h: 27, kind: 'low_ceiling' },
      { id: 'p2', x: 516, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 896, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p3', x: 942, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p4', x: 1418, y: GROUND_Y, w: 480, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 1940, y: GROUND_Y, w: 480, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 695, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1605, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 390, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1145, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps3', x: 1775, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 605, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft2', x: 1265, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft3', x: 1695, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 110, maxX: 195, floorY: GROUND_Y, count: 1 },
      { minX: 980, maxX: 1110, floorY: GROUND_Y, count: 1 },
      { minX: 1450, maxX: 1575, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 436, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1336, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm3', x: 1874, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    slideZones: [{ id: 'sz1', x: 200, y: GROUND_Y - 26, w: 48, h: 26 }],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 770, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 148 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 555, y: GROUND_Y - 22, patrolMinX: 525, patrolMaxX: 595, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 860, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_sol2', kind: 'soldier', x: 1055, y: GROUND_Y - 22, patrolMinX: 1005, patrolMaxX: 1105, hp: 2 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 1210, y: 120, patrolMinX: 1150, patrolMaxX: 1270, hp: 2 },
      { id: 'e_arc2', kind: 'archer', x: 1545, y: GROUND_Y - 22, hp: 1 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 1730, y: 122, patrolMinX: 1660, patrolMaxX: 1805, hp: 2 },
      {
        id: 'boss_13',
        kind: 'soldier',
        x: 2205,
        y: GROUND_Y - 22,
        patrolMinX: 2095,
        patrolMaxX: 2255,
        hp: 9,
        isBoss: true,
        bossName: 'GENERAL DREADSPEAR',
        specialAttack: 'spear_rush',
      },
    ],
    collectibles: [
      ...coinLine('w5s1_a', 248, GROUND_Y - 12, 4),
      { id: 's1', kind: 'star', x: 488, y: 132 },
      ...coinLine('w5s1_b', 965, 152, 4),
      { id: 's2', kind: 'star', x: 1388, y: 132 },
      { id: 'sec9', kind: 'secret_button', x: 912, y: 126 },
      ...coinLine('w5s1_c', 1625, 152, 4),
      { id: 's3', kind: 'star', x: 1915, y: 132 },
      { id: 'h1', kind: 'heart', x: 1958, y: 168 },
    ],
  },

  {
    id: 'w5_s2',
    index: 14,
    world: 'tower',
    worldCode: '5-2',
    name: 'Dragon Council Skyway',
    subtitle: 'All 4 Elemental Dragons Unite!',
    storyChapter: 'Chapter 14: The Dragon Council',
    storySpeaker: 'Queen Pixelia',
    storyLine:
      'You are one floor below my cage! All four Dragon Lords guard this skyway—stay sharp and break through!',
    mechanicTag: '4 Dragon Breeds · Elder Boss',
    width: 2480,
    height: 240,
    heroSpeed: 114,
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 2405, y: GROUND_Y, requiresBossDefeat: true },
    bossArenaStartX: 2020,
    goldTime: 54,
    silverTime: 74,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: 'p2', x: 516, y: GROUND_Y, w: 400, h: GROUND_H, kind: 'solid' },
      { id: 'p2_cr', x: 916, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p3', x: 962, y: GROUND_Y, w: 440, h: GROUND_H, kind: 'solid' },
      { id: 'p4_cr', x: 1402, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p4', x: 1448, y: GROUND_Y, w: 500, h: GROUND_H, kind: 'solid' },
      { id: 'p5_boss', x: 2000, y: GROUND_Y, w: 480, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [
      { id: 'sp1', x: 705, y: GROUND_Y - 8, w: 21 },
      { id: 'sp2', x: 1640, y: GROUND_Y - 8, w: 21 },
    ],
    popupSpikes: [
      { id: 'ps1', x: 315, y: GROUND_Y - 8, w: 21, triggerRange: 98, randomChance: 1 },
      { id: 'ps2', x: 1165, y: GROUND_Y - 8, w: 21, triggerRange: 98, randomChance: 1 },
      { id: 'ps3', x: 1835, y: GROUND_Y - 8, w: 21, triggerRange: 98, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 590, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft2', x: 1295, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
      { id: 'ft3', x: 1745, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 270, floorY: GROUND_Y, count: 1 },
      { minX: 995, maxX: 1125, floorY: GROUND_Y, count: 1 },
      { minX: 1485, maxX: 1610, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 436, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1924, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'cr1', x: 790, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 150 },
    ],
    enemies: [
      { id: 'e_fd1', kind: 'fire_dragon', x: 375, y: 124, patrolMinX: 325, patrolMaxX: 440, hp: 2 },
      { id: 'e_ice1', kind: 'ice_dragon', x: 645, y: 122, patrolMinX: 595, patrolMaxX: 700, hp: 2 },
      { id: 'e_sol1', kind: 'soldier', x: 1055, y: GROUND_Y - 22, patrolMinX: 1010, patrolMaxX: 1110, hp: 2 },
      { id: 'e_st1', kind: 'storm_dragon', x: 1235, y: 118, patrolMinX: 1180, patrolMaxX: 1320, hp: 2 },
      { id: 'e_sh1', kind: 'shadow_dragon', x: 1565, y: 122, patrolMinX: 1495, patrolMaxX: 1625, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1890, y: GROUND_Y - 22, hp: 1 },
      {
        id: 'boss_14',
        kind: 'storm_dragon',
        x: 2260,
        y: 126,
        patrolMinX: 2190,
        patrolMaxX: 2310,
        hp: 9,
        isBoss: true,
        bossName: 'ELDER STORM DRAGON',
        specialAttack: 'lightning',
      },
    ],
    collectibles: [
      ...coinLine('w5s2_a', 150, 168, 4),
      { id: 's1', kind: 'star', x: 488, y: 132 },
      ...coinLine('w5s2_b', 990, 152, 4),
      { id: 's2', kind: 'star', x: 1422, y: 132 },
      { id: 'sec10', kind: 'secret_button', x: 932, y: 124 },
      ...coinLine('w5s2_c', 1665, 152, 4),
      { id: 's3', kind: 'star', x: 1968, y: 132 },
      { id: 'h1', kind: 'heart', x: 2018, y: 168 },
    ],
    chickens: [{ id: 'ch7', x: 540, y: GROUND_Y - 14, quip: 'ONE MORE CHAPTER TO SAVE THE QUEEN!' }],
  },

  {
    id: 'w5_s3',
    index: 15,
    world: 'tower',
    worldCode: '5-3',
    name: 'Throne of the Button Eater',
    subtitle: 'Final Boss & Rescue Queen Pixelia!',
    storyChapter: 'Chapter 15: Royal Rescue Finale',
    storySpeaker: 'The Button Eater',
    storyLine:
      'At last you reach my throne! Cross my royal guards, shatter my energy blasts, and try to free Queen Pixelia!',
    mechanicTag: 'Final Gauntlet · 10-HP Final Boss',
    width: 1740,
    height: 240,
    heroSpeed: 108,
    spawn: { x: 34, y: GROUND_Y - 18 },
    exit: { x: 1682, y: GROUND_Y, requiresBossDefeat: true, hasQueen: true },
    bossArenaStartX: 1300,
    goldTime: 58,
    silverTime: 82,
    isBossStage: false,
    shuffleTraps: true,
    platforms: [
      { id: 'p1', x: 0, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p1_cr', x: 420, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'p2', x: 466, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'p3', x: 942, y: GROUND_Y, w: 320, h: GROUND_H, kind: 'solid' },
      { id: 'p_boss', x: 1280, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [{ id: 'sp1', x: 645, y: GROUND_Y - 8, w: 21 }],
    popupSpikes: [
      { id: 'ps1', x: 265, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'ps2', x: 1095, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'ft1', x: 760, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 130, maxX: 235, floorY: GROUND_Y, count: 1 },
      { minX: 965, maxX: 1070, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'jm1', x: 860, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'jm2', x: 1236, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    crushers: [
      { id: 'bcr1', x: 1475, y: 74, w: 34, h: 42, mode: 'stomp', minPos: 68, maxPos: GROUND_Y - 42, speed: 128 },
    ],
    enemies: [
      { id: 'e_sol1', kind: 'soldier', x: 525, y: GROUND_Y - 22, patrolMinX: 485, patrolMaxX: 590, hp: 2 },
      { id: 'e_fd1', kind: 'fire_dragon', x: 705, y: 122, patrolMinX: 655, patrolMaxX: 775, hp: 2 },
      { id: 'e_arc1', kind: 'archer', x: 1180, y: GROUND_Y - 22, hp: 1 },
      {
        id: 'boss_eater',
        kind: 'boss_eater',
        x: 1595,
        y: GROUND_Y - 56,
        patrolMinX: 1585,
        patrolMaxX: 1605,
        hp: 10,
        isBoss: true,
        bossName: 'THE BUTTON EATER',
        specialAttack: 'boss_orb',
      },
    ],
    collectibles: [
      ...coinLine('w5s3_a', 145, 168, 4),
      { id: 's1', kind: 'star', x: 440, y: 132 },
      ...coinLine('w5s3_b', 990, 152, 4),
      { id: 's2', kind: 'star', x: 912, y: 132 },
      { id: 's3', kind: 'star', x: 1410, y: 132 },
      { id: 'h1', kind: 'heart', x: 1312, y: 168 },
      { id: 'h2', kind: 'heart', x: 1425, y: 168 },
    ],
    signs: [{ id: 'sg_final', x: 1335, y: GROUND_Y - 18, text: 'COUNTER ORBS TO FREE QUEEN!' }],
  },
];

const ENV_WORLD_NAMES: Record<WorldId, string> = {
  meadows: 'Castle Courtyard',
  factory: 'Frozen Dungeons',
  sandstorm: 'Dragon Ramparts',
  glitchgate: 'Cursed Rift Halls',
  tower: 'Royal Boss Spire',
};

const WORLD_CYCLE: WorldId[] = ['meadows', 'factory', 'sandstorm', 'glitchgate', 'tower'];

function pickEnvironmentSequence(stage: StageDefinition): WorldId[] {
  // Chapters 1-5: 3 distinct Environments; Chapters 6-15: 4 distinct Environments!
  const totalEnvs = stage.index <= 5 ? 3 : 4;
  if (stage.index === 15) {
    // Grand Finale visits 4 iconic realms ending at the Royal Spire Throne!
    return ['meadows', 'factory', 'sandstorm', 'tower'];
  }
  const baseIdx = WORLD_CYCLE.indexOf(stage.world);
  const seq: WorldId[] = [];
  for (let i = 0; i < totalEnvs - 1; i++) {
    // Rotate through distinct visual realms before climaxing in the Chapter's signature Boss Realm
    const w = WORLD_CYCLE[(baseIdx + i + 1) % WORLD_CYCLE.length];
    seq.push(w);
  }
  seq.push(stage.world);
  return seq;
}

function findFirstPitX(platforms: PlatformDef[], offset: number): number | undefined {
  const groundPlats = platforms
    .filter((p) => p.kind !== 'low_ceiling' && p.kind !== 'secret_wall' && p.kind !== 'bridge' && p.y >= GROUND_Y - 6)
    .sort((a, b) => a.x - b.x);
  for (let i = 0; i < groundPlats.length - 1; i++) {
    const gapStart = groundPlats[i].x + groundPlats[i].w;
    const gapEnd = groundPlats[i + 1].x;
    if (gapEnd - gapStart >= 36) {
      return Math.round(offset + gapStart + (gapEnd - gapStart) / 2 - 7);
    }
  }
  return undefined;
}

/**
 * Expands every Chapter into a multi-environment 3-4 Zone journey connected by
 * Gold Zone Transition Portals, populated with Soldiers, Dragons, Random Traps,
 * and mischievous Portal Traps — climaxing with the Chapter's Main Boss Monster
 * in the Final Environment!
 */
function expandStageToMultiEnv(base: StageDefinition): StageDefinition {
  const envWorlds = pickEnvironmentSequence(base);
  const totalEnvs = envWorlds.length;
  const ENV_W = 1040;
  const SPACER = 300;

  const platforms: PlatformDef[] = [];
  const spikes: SpikeDef[] = [];
  const popupSpikes: PopupSpikeDef[] = [];
  const fallingTraps: FallingTrapDef[] = [];
  const randomTrapZones: RandomTrapZoneDef[] = [];
  const jumpMarkers: JumpMarkerDef[] = [];
  const portals: PortalDef[] = [];
  const portalTraps: PortalTrapDef[] = [];
  const crushers: CrusherDef[] = [];
  const enemies: EnemyDef[] = [];
  const collectibles: CollectibleDef[] = [];
  const environments: EnvironmentZoneDef[] = [];

  let cursor = 0;

  // 1. Build Prelude Environments (Env 1 .. Env N-1)
  for (let i = 0; i < totalEnvs - 1; i++) {
    const world = envWorlds[i];
    const startX = cursor;
    const endX = startX + ENV_W;
    const nextStartX = endX + SPACER;
    const pfx = `${base.id}_e${i + 1}`;
    const groundKind = world === 'factory' ? 'ice' : 'solid';

    const pitX = startX + 362;
    const spikeX = startX + 216;

    environments.push({
      id: `${pfx}_zone`,
      index: i,
      world,
      name: ENV_WORLD_NAMES[world],
      startX,
      endX,
      spawnX: startX + 32,
      spawnY: GROUND_Y - 18,
      pitX,
      spikeX,
    });

    // Ground layout: solid -> 58px jump pit -> solid -> crumble vanishing floor -> solid to Zone Portal
    platforms.push(
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 338, h: GROUND_H, kind: groundKind },
      { id: `${pfx}_p2`, x: startX + 396, y: GROUND_Y, w: 280, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_pbr`, x: startX + 492, y: 150, w: 112, h: 16, kind: 'bridge' },
      { id: `${pfx}_pcr`, x: startX + 676, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.32 },
      { id: `${pfx}_p3`, x: startX + 722, y: GROUND_Y, w: 318, h: GROUND_H, kind: groundKind }
    );

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 312, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 458, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 }
    );

    // Spikes & Random Traps
    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push({
      id: `${pfx}_ps1`,
      x: startX + 772,
      y: GROUND_Y - 8,
      w: 21,
      triggerRange: 94,
      randomChance: 1,
    });
    fallingTraps.push({
      id: `${pfx}_ft1`,
      x: startX + 618,
      y: 26,
      w: 22,
      h: 22,
      floorY: GROUND_Y,
      triggerRange: 96,
      randomChance: 0.85,
    });
    randomTrapZones.push({
      minX: startX + 120,
      maxX: startX + 190,
      floorY: GROUND_Y,
      count: 1,
    });

    // Mischievous Portal Traps! (Warp to spikes, holes, mid-air w/ fall damage, or Zone Start!)
    portalTraps.push({
      id: `${pfx}_pt1`,
      x: startX + 544,
      y: GROUND_Y - 24,
      randomChance: 0.92,
    });
    if (i >= 1 || base.index >= 4) {
      portalTraps.push({
        id: `${pfx}_pt2`,
        x: startX + 834,
        y: GROUND_Y - 24,
        randomChance: 0.78,
      });
    }

    // Realm-specific Crusher
    if (world === 'factory' || world === 'tower') {
      crushers.push({
        id: `${pfx}_cr1`,
        x: startX + 266,
        y: 84,
        w: 34,
        h: 42,
        mode: 'stomp',
        minPos: 70,
        maxPos: GROUND_Y - 42,
        speed: 122 + Math.min(28, base.index * 2),
      });
    }

    // Castle Military Soldiers, Archers & Elemental Dragons matched to this Environment!
    const realmDragon =
      world === 'factory'
        ? 'ice_dragon'
        : world === 'sandstorm'
          ? 'fire_dragon'
          : world === 'glitchgate'
            ? 'shadow_dragon'
            : world === 'tower'
              ? 'storm_dragon'
              : 'soldier';

    enemies.push(
      {
        id: `${pfx}_sol1`,
        kind: 'soldier',
        x: startX + 432,
        y: GROUND_Y - 22,
        patrolMinX: startX + 408,
        patrolMaxX: startX + 480,
        hp: 2,
      },
      {
        id: `${pfx}_arc1`,
        kind: 'archer',
        x: startX + 548,
        y: 150 - 22,
        hp: 1,
      },
      realmDragon === 'soldier'
        ? {
            id: `${pfx}_mon1`,
            kind: i % 2 === 0 ? 'goblin' : 'soldier',
            x: startX + 888,
            y: GROUND_Y - 22,
            patrolMinX: startX + 855,
            patrolMaxX: startX + 930,
            hp: 2,
          }
        : {
            id: `${pfx}_mon1`,
            kind: realmDragon,
            x: startX + 892,
            y: 124,
            patrolMinX: startX + 845,
            patrolMaxX: startX + 945,
            hp: 2,
          }
    );

    // Coins, Star & Pre-Portal Healing Heart
    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 126, 168, 4),
      { id: `${pfx}_st`, kind: 'star', x: startX + 368, y: 130 },
      ...coinLine(`${pfx}_cb`, startX + 506, 118, 4),
      { id: `${pfx}_ht`, kind: 'heart', x: startX + 946, y: 168 }
    );

    // Gold Zone Transition Portal -> Warps into Next Environment!
    portals.push({
      id: `${pfx}_zone_portal`,
      x: startX + 988,
      y: GROUND_Y - 30,
      destX: nextStartX + 32,
      destY: GROUND_Y - 18,
      color: 'gold',
      isZonePortal: true,
      targetEnvIndex: i + 1,
    });

    cursor = nextStartX;
  }

  // 2. Shift & Append the Handcrafted FINAL ENVIRONMENT (with Chapter's Main Boss Monster!)
  const shift = cursor;
  const finalEndX = shift + base.width;
  const finalSpikeX = base.spikes.length > 0 ? shift + base.spikes[0].x : shift + 250;
  const finalPitX = findFirstPitX(base.platforms, shift);

  environments.push({
    id: `${base.id}_final_zone`,
    index: totalEnvs - 1,
    world: base.world,
    name: `${ENV_WORLD_NAMES[base.world]} · Boss Realm`,
    startX: shift,
    endX: finalEndX,
    spawnX: shift + base.spawn.x,
    spawnY: base.spawn.y,
    pitX: finalPitX,
    spikeX: finalSpikeX,
  });

  // Add a sneaky Portal Trap in the pre-boss stretch of the Final Environment (safely before boss arena!)
  const bossLimit = (base.bossArenaStartX ?? base.width - 420) - 90;
  if (bossLimit > 360) {
    portalTraps.push({
      id: `${base.id}_final_pt1`,
      x: shift + Math.min(310, bossLimit - 40),
      y: GROUND_Y - 24,
      randomChance: 0.85,
    });
  }

  const shiftedPlatforms = base.platforms.map((p) => ({ ...p, x: p.x + shift }));
  const shiftedSpikes = base.spikes.map((s) => ({ ...s, x: s.x + shift }));
  const shiftedPopupSpikes = (base.popupSpikes ?? []).map((ps) => ({ ...ps, x: ps.x + shift }));
  const shiftedFallingTraps = (base.fallingTraps ?? []).map((ft) => ({ ...ft, x: ft.x + shift }));
  const shiftedRandomZones = (base.randomTrapZones ?? []).map((rz) => ({
    ...rz,
    minX: rz.minX + shift,
    maxX: rz.maxX + shift,
  }));
  const shiftedJumpMarkers = base.jumpMarkers.map((jm) => ({ ...jm, x: jm.x + shift }));
  const shiftedSlideZones = (base.slideZones ?? []).map((sz) => ({ ...sz, x: sz.x + shift }));
  const shiftedCrates = base.crates.map((c) => ({
    ...c,
    x: c.x + shift,
    switchX: c.switchX !== undefined ? c.switchX + shift : undefined,
  }));
  const shiftedLevers = base.levers.map((l) => ({ ...l, x: l.x + shift }));
  const shiftedGates = base.gates.map((g) => ({ ...g, x: g.x + shift }));
  const shiftedPortals = base.portals.map((pt) => ({
    ...pt,
    x: pt.x + shift,
    destX: pt.destX + shift,
  }));
  const shiftedCrushers = base.crushers.map((cr) => ({
    ...cr,
    x: cr.x + shift,
    minPos: cr.mode === 'rolling' ? cr.minPos + shift : cr.minPos,
    maxPos: cr.mode === 'rolling' ? cr.maxPos + shift : cr.maxPos,
  }));
  const shiftedEnemies = base.enemies.map((e) => ({
    ...e,
    x: e.x + shift,
    patrolMinX: e.patrolMinX !== undefined ? e.patrolMinX + shift : undefined,
    patrolMaxX: e.patrolMaxX !== undefined ? e.patrolMaxX + shift : undefined,
  }));
  const shiftedCollectibles = base.collectibles.map((c) => ({ ...c, x: c.x + shift }));
  const shiftedChickens = (base.chickens ?? []).map((ch) => ({ ...ch, x: ch.x + shift }));
  const shiftedSigns = (base.signs ?? []).map((sg) => ({ ...sg, x: sg.x + shift }));
  const shiftedTurnPads = (base.turnPads ?? []).map((tp) => ({ ...tp, x: tp.x + shift }));

  return {
    ...base,
    mechanicTag: `${totalEnvs} Realms · Portal Traps · Boss`,
    width: finalEndX,
    spawn: { x: environments[0].spawnX, y: environments[0].spawnY },
    exit: { ...base.exit, x: base.exit.x + shift },
    bossArenaStartX: base.bossArenaStartX !== undefined ? base.bossArenaStartX + shift : undefined,
    goldTime: base.goldTime + (totalEnvs - 1) * 18,
    silverTime: base.silverTime + (totalEnvs - 1) * 26,
    environments,
    platforms: [...platforms, ...shiftedPlatforms],
    spikes: [...spikes, ...shiftedSpikes],
    popupSpikes: [...popupSpikes, ...shiftedPopupSpikes],
    fallingTraps: [...fallingTraps, ...shiftedFallingTraps],
    randomTrapZones: [...randomTrapZones, ...shiftedRandomZones],
    jumpMarkers: [...jumpMarkers, ...shiftedJumpMarkers],
    slideZones: shiftedSlideZones,
    crates: shiftedCrates,
    levers: shiftedLevers,
    gates: shiftedGates,
    portals: [...portals, ...shiftedPortals],
    portalTraps: [...portalTraps, ...(base.portalTraps ?? []).map((pt) => ({ ...pt, x: pt.x + shift }))],
    crushers: [...crushers, ...shiftedCrushers],
    enemies: [...enemies, ...shiftedEnemies],
    collectibles: [...collectibles, ...shiftedCollectibles],
    chickens: shiftedChickens,
    signs: [
      { id: `${base.id}_sg_env1`, x: 86, y: GROUND_Y - 18, text: `${totalEnvs} REALMS! WATCH PORTAL TRAPS!` },
      ...shiftedSigns,
    ],
    turnPads: shiftedTurnPads,
  };
}

export const STAGES: StageDefinition[] = CORE_CHAPTER_STAGES.map(expandStageToMultiEnv);

export function getStageById(id: string): StageDefinition {
  return STAGES.find((s) => s.id === id) ?? STAGES[0];
}

export function getStageByIndex(index: number): StageDefinition {
  return STAGES.find((s) => s.index === index) ?? STAGES[0];
}

/**
 * Generates a randomized Endless Remix castle run with soldiers, elemental dragons, Portal Traps & shuffled traps!
 */
export function buildEndlessRemixStage(loopIndex: number): StageDefinition {
  const worlds: WorldId[] = ['meadows', 'factory', 'sandstorm', 'glitchgate', 'tower'];
  const world = worlds[loopIndex % worlds.length];
  const dragonPool = ['fire_dragon', 'ice_dragon', 'storm_dragon', 'shadow_dragon'] as const;
  const d1 = dragonPool[(loopIndex + Math.floor(Math.random() * 4)) % 4];
  const d2 = dragonPool[(loopIndex + 2 + Math.floor(Math.random() * 4)) % 4];

  return {
    id: `endless_${loopIndex}`,
    index: 0,
    world,
    worldCode: `END-${loopIndex + 1}`,
    name: 'Endless Castle Remix',
    subtitle: 'Random Traps, Portal Traps & Dragons!',
    storyChapter: `Endless Loop ${loopIndex + 1}`,
    storySpeaker: 'Royal Narrator',
    storyLine: 'Survive infinite shuffled castle traps, Portal Traps, military soldiers, and elemental dragons!',
    mechanicTag: 'Portal Traps · Random Shuffle',
    width: 1760,
    height: 240,
    heroSpeed: Math.min(132, 104 + loopIndex * 5),
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: 1700, y: GROUND_Y },
    goldTime: 30,
    silverTime: 45,
    shuffleTraps: true,
    environments: [
      {
        id: `end_env_${loopIndex}`,
        index: 0,
        world,
        name: ENV_WORLD_NAMES[world],
        startX: 0,
        endX: 1760,
        spawnX: 32,
        spawnY: GROUND_Y - 18,
        pitX: 404,
        spikeX: 565,
      },
    ],
    platforms: [
      { id: 'ep1', x: 0, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: 'ep2', x: 436, y: GROUND_Y, w: 340, h: GROUND_H, kind: 'solid' },
      { id: 'ep_cr', x: 776, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: 0.28 },
      { id: 'ep3', x: 822, y: GROUND_Y, w: 420, h: GROUND_H, kind: 'solid' },
      { id: 'ep4', x: 1298, y: GROUND_Y, w: 462, h: GROUND_H, kind: 'solid' },
    ],
    spikes: [{ id: 'esp1', x: 565, y: GROUND_Y - 8, w: 21 }],
    popupSpikes: [
      { id: 'eps1', x: 265, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
      { id: 'eps2', x: 1475, y: GROUND_Y - 8, w: 21, triggerRange: 96, randomChance: 1 },
    ],
    fallingTraps: [
      { id: 'eft1', x: 985, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 98, randomChance: 1 },
    ],
    randomTrapZones: [
      { minX: 125, maxX: 240, floorY: GROUND_Y, count: 1 },
      { minX: 850, maxX: 960, floorY: GROUND_Y, count: 1 },
      { minX: 1335, maxX: 1455, floorY: GROUND_Y, count: 1 },
    ],
    jumpMarkers: [
      { id: 'ejm1', x: 356, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: 'ejm2', x: 1216, y: GROUND_Y - 22, w: 26, h: 22 },
    ],
    crates: [],
    levers: [],
    gates: [],
    portals: [],
    portalTraps: [
      { id: 'ept1', x: 645, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: 'ept2', x: 1395, y: GROUND_Y - 24, randomChance: 0.85 },
    ],
    crushers: [
      { id: 'ecr1', x: 1095, y: 88, w: 36, h: 44, mode: 'stomp', minPos: 74, maxPos: GROUND_Y - 44, speed: 138 + loopIndex * 6 },
    ],
    enemies: [
      { id: 'esol1', kind: 'soldier', x: 495, y: GROUND_Y - 22, patrolMinX: 455, patrolMaxX: 545, hp: 2 },
      { id: 'edr1', kind: d1, x: 705, y: 122, patrolMinX: 645, patrolMaxX: 755, hp: 2 },
      { id: 'earc1', kind: 'archer', x: 1190, y: GROUND_Y - 22, hp: 1 },
      { id: 'edr2', kind: d2, x: 1585, y: 124, patrolMinX: 1515, patrolMaxX: 1650, hp: 2 },
    ],
    collectibles: [
      ...coinLine(`end_${loopIndex}_a`, 150, 168, 4),
      { id: `es1_${loopIndex}`, kind: 'star', x: 406, y: 132 },
      ...coinLine(`end_${loopIndex}_b`, 880, 152, 4),
      { id: `es2_${loopIndex}`, kind: 'star', x: 1268, y: 132 },
      { id: `eh_${loopIndex}`, kind: 'heart', x: 1345, y: 168 },
    ],
  };
}
