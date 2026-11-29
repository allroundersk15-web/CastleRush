import {
  CollectibleDef,
  CrateDef,
  CrusherDef,
  EnemyDef,
  EnvironmentZoneDef,
  FallingTrapDef,
  GateDef,
  JumpMarkerDef,
  LeverDef,
  PlatformDef,
  PopupSpikeDef,
  PortalDef,
  PortalTrapDef,
  RandomTrapZoneDef,
  SlideZoneDef,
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

type EnvArchetypeId =
  | 'battlement_bridges'
  | 'crusher_cavern'
  | 'floating_rift_isles'
  | 'iron_gate_keep'
  | 'clockwork_skyway'
  | 'catacomb_tunnels'
  | 'dragon_staircase'
  | 'shattered_viaduct';

const ALL_ARCHETYPES: EnvArchetypeId[] = [
  'battlement_bridges',
  'crusher_cavern',
  'floating_rift_isles',
  'iron_gate_keep',
  'clockwork_skyway',
  'catacomb_tunnels',
  'dragon_staircase',
  'shattered_viaduct',
];

// Fast-flowing blueprints without locked gates for Chase Boulder stages!
const BOULDER_SAFE_ARCHETYPES: EnvArchetypeId[] = [
  'catacomb_tunnels',
  'shattered_viaduct',
  'crusher_cavern',
  'clockwork_skyway',
];

const ARCHETYPE_SUBNAMES: Record<EnvArchetypeId, string> = {
  battlement_bridges: 'Battlement Bridges',
  crusher_cavern: 'Crusher Cavern',
  floating_rift_isles: 'Floating Rift Isles',
  iron_gate_keep: 'Iron Gate Keep',
  clockwork_skyway: 'Clockwork Skyway',
  catacomb_tunnels: 'Catacomb Tunnels',
  dragon_staircase: 'Dragon Staircase',
  shattered_viaduct: 'Shattered Viaduct',
};

interface BuiltEnvBlueprint {
  width: number;
  subName: string;
  pitX: number;
  spikeX: number;
  platforms: PlatformDef[];
  spikes: SpikeDef[];
  popupSpikes: PopupSpikeDef[];
  fallingTraps: FallingTrapDef[];
  randomTrapZones: RandomTrapZoneDef[];
  jumpMarkers: JumpMarkerDef[];
  slideZones: SlideZoneDef[];
  crates: CrateDef[];
  levers: LeverDef[];
  gates: GateDef[];
  portals: PortalDef[];
  portalTraps: PortalTrapDef[];
  crushers: CrusherDef[];
  enemies: EnemyDef[];
  collectibles: CollectibleDef[];
}

function pickRealmDragon(world: WorldId, seed: number): EnemyDef['kind'] {
  if (world === 'factory') return 'ice_dragon';
  if (world === 'sandstorm') return 'fire_dragon';
  if (world === 'glitchgate') return 'shadow_dragon';
  if (world === 'tower') return 'storm_dragon';
  return seed % 2 === 0 ? 'fire_dragon' : 'gargoyle';
}

function pickRealmGuard(world: WorldId, seed: number): EnemyDef['kind'] {
  if (world === 'glitchgate') return seed % 2 === 0 ? 'wisp' : 'gargoyle';
  if (world === 'factory') return seed % 2 === 0 ? 'goblin' : 'soldier';
  if (world === 'sandstorm') return seed % 2 === 0 ? 'soldier' : 'crab';
  return seed % 2 === 0 ? 'soldier' : 'goblin';
}

/**
 * Builds one of 8 completely distinct, massively extended (2920px - 3100px) handcrafted
 * 3-act environment layouts with unique terrain elevation, puzzles, traps, and enemy waves.
 */
function buildDistinctEnvironmentBlueprint(params: {
  archetype: EnvArchetypeId;
  world: WorldId;
  startX: number;
  pfx: string;
  difficulty: number; // 1..15
  envOrder: number;
}): BuiltEnvBlueprint {
  const { archetype, world, startX, pfx, difficulty, envOrder } = params;
  const gKind: PlatformDef['kind'] = world === 'factory' ? 'ice' : 'solid';
  const crushSpd = 122 + Math.min(30, difficulty * 2);
  const crumbleSec = Math.max(0.27, 0.34 - difficulty * 0.004);
  const dragonKind = pickRealmDragon(world, difficulty + envOrder);
  const guardKind = pickRealmGuard(world, difficulty + envOrder);
  const guardY = guardKind === 'wisp' || guardKind === 'gargoyle' ? 132 : GROUND_Y - 22;

  const platforms: PlatformDef[] = [];
  const spikes: SpikeDef[] = [];
  const popupSpikes: PopupSpikeDef[] = [];
  const fallingTraps: FallingTrapDef[] = [];
  const randomTrapZones: RandomTrapZoneDef[] = [];
  const jumpMarkers: JumpMarkerDef[] = [];
  const slideZones: SlideZoneDef[] = [];
  const crates: CrateDef[] = [];
  const levers: LeverDef[] = [];
  const gates: GateDef[] = [];
  const portals: PortalDef[] = [];
  const portalTraps: PortalTrapDef[] = [];
  const crushers: CrusherDef[] = [];
  const enemies: EnemyDef[] = [];
  const collectibles: CollectibleDef[] = [];

  let width = 2920;
  let pitX = startX + 444;
  let spikeX = startX + 168;

  if (archetype === 'battlement_bridges') {
    // 1. BATTLEMENT BRIDGES (2920px): Crate-switch gate, twin elevated sniper towers, crumble moats, lever gate & dragon keep!
    width = 2920;
    pitX = startX + 444;
    spikeX = startX + 168;

    platforms.push(
      // Act A: Outer Drawbridge & Archer Tower
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 420, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p2`, x: startX + 474, y: GROUND_Y, w: 320, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p2_br`, x: startX + 576, y: 150, w: 136, h: 16, kind: 'bridge' },
      { id: `${pfx}_p2_cr`, x: startX + 794, y: GROUND_Y, w: 48, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p3`, x: startX + 842, y: GROUND_Y, w: 310, h: GROUND_H, kind: gKind },
      // Act B: Inner Rampart Bridges & Siege Barracks
      { id: `${pfx}_p4`, x: startX + 1206, y: GROUND_Y, w: 444, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p4_hi`, x: startX + 1268, y: 152, w: 128, h: 16, kind: 'bridge' },
      { id: `${pfx}_p5`, x: startX + 1704, y: GROUND_Y, w: 334, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p5_hi`, x: startX + 1778, y: 148, w: 138, h: 16, kind: 'bridge' },
      { id: `${pfx}_p5_cr`, x: startX + 2038, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      // Act C: High Siege Overpass, Lever Gate & Dragon Keep
      { id: `${pfx}_p6`, x: startX + 2084, y: GROUND_Y, w: 416, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p7`, x: startX + 2554, y: GROUND_Y, w: 366, h: GROUND_H, kind: 'solid' }
    );

    crates.push({
      id: `${pfx}_cr_box`,
      x: startX + 260,
      y: GROUND_Y - 20,
      pushDistance: 60,
      switchX: startX + 320,
      linkedGateId: `${pfx}_g1`,
    });
    levers.push({ id: `${pfx}_lv1`, x: startX + 2210, y: GROUND_Y - 18, linkedGateId: `${pfx}_g2` });
    gates.push(
      { id: `${pfx}_g1`, x: startX + 368, y: GROUND_Y - 48, h: 48 },
      { id: `${pfx}_g2`, x: startX + 2305, y: GROUND_Y - 48, h: 48 }
    );

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 394, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 542, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm3`, x: startX + 1126, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1236, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.06 },
      { id: `${pfx}_jm5`, x: startX + 1624, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm6`, x: startX + 1744, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.08 },
      { id: `${pfx}_jm7`, x: startX + 2474, y: GROUND_Y - 22, w: 26, h: 22 }
    );

    crushers.push({
      id: `${pfx}_roll1`,
      x: startX + 2375,
      y: GROUND_Y - 26,
      w: 26,
      h: 26,
      mode: 'rolling',
      minPos: startX + 2345,
      maxPos: startX + 2445,
      speed: 80,
    });

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 978, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp3`, x: startX + 1948, y: GROUND_Y - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 1425, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2690, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push(
      { id: `${pfx}_ft1`, x: startX + 1040, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 },
      { id: `${pfx}_ft2`, x: startX + 1575, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 }
    );
    randomTrapZones.push(
      { minX: startX + 95, maxX: startX + 150, floorY: GROUND_Y, count: 1 },
      { minX: startX + 2110, maxX: startX + 2180, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 908, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2618, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 516, y: GROUND_Y - 22, patrolMinX: startX + 486, patrolMaxX: startX + 558, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 648, y: 150 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: guardKind, x: startX + 1095, y: guardY, patrolMinX: startX + 1055, patrolMaxX: startX + 1135, hp: 2 },
      { id: `${pfx}_e4`, kind: 'soldier', x: startX + 1515, y: GROUND_Y - 22, patrolMinX: startX + 1470, patrolMaxX: startX + 1555, hp: 2 },
      { id: `${pfx}_e5`, kind: 'archer', x: startX + 1850, y: 148 - 22, hp: 1 },
      { id: `${pfx}_e6`, kind: guardKind, x: startX + 2735, y: guardY, patrolMinX: startX + 2705, patrolMaxX: startX + 2775, hp: 2 },
      { id: `${pfx}_e7`, kind: dragonKind, x: startX + 2795, y: 124, patrolMinX: startX + 2740, patrolMaxX: startX + 2840, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 110, 168, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 444, y: 130 },
      ...coinLine(`${pfx}_cb`, startX + 594, 118, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 1322, y: 118 },
      ...coinLine(`${pfx}_cc`, startX + 1796, 118, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1610, y: GROUND_Y - 28 },
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2526, y: 130 },
      ...coinLine(`${pfx}_cd`, startX + 2115, 162, 4),
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2832, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'crusher_cavern') {
    // 2. CRUSHER CAVERN (2980px): Triple low-ceiling slide tunnels, rolling saw corridors, twin stomping pistons & crumble chains!
    width = 2980;
    pitX = startX + 524;
    spikeX = startX + 432;

    platforms.push(
      // Act A: Slide Tunnel #1, Crusher Vault & Crumble Chain
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 500, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc1`, x: startX + 190, y: GROUND_Y - 40, w: 84, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_p2`, x: startX + 554, y: GROUND_Y, w: 390, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_cr1_fl`, x: startX + 944, y: GROUND_Y, w: 44, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p3_mid`, x: startX + 988, y: GROUND_Y, w: 68, h: GROUND_H, kind: gKind },
      { id: `${pfx}_cr2_fl`, x: startX + 1056, y: GROUND_Y, w: 44, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      // Act B: Slide Tunnel #2, Twin Pistons & Saw Corridor
      { id: `${pfx}_p4`, x: startX + 1100, y: GROUND_Y, w: 520, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc2`, x: startX + 1185, y: GROUND_Y - 40, w: 82, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_p5`, x: startX + 1674, y: GROUND_Y, w: 346, h: GROUND_H, kind: 'solid' },
      // Act C: Slide Tunnel #3, Final Crusher & Cavern Dragon Lair
      { id: `${pfx}_p6`, x: startX + 2074, y: GROUND_Y, w: 446, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc3`, x: startX + 2158, y: GROUND_Y - 40, w: 82, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_cr3_fl`, x: startX + 2520, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p7`, x: startX + 2566, y: GROUND_Y, w: 414, h: GROUND_H, kind: 'solid' }
    );

    slideZones.push(
      { id: `${pfx}_sz1`, x: startX + 150, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz2`, x: startX + 1145, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz3`, x: startX + 2118, y: GROUND_Y - 26, w: 46, h: 26 }
    );
    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 474, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 1024, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm3`, x: startX + 1594, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1994, y: GROUND_Y - 22, w: 26, h: 22 }
    );

    crushers.push(
      { id: `${pfx}_cr1`, x: startX + 344, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd },
      { id: `${pfx}_cr2`, x: startX + 625, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 595, maxPos: startX + 700, speed: 78 },
      { id: `${pfx}_cr3`, x: startX + 1480, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 6 },
      { id: `${pfx}_cr4`, x: startX + 1740, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 1705, maxPos: startX + 1810, speed: 84 },
      { id: `${pfx}_cr5`, x: startX + 1936, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 10 },
      { id: `${pfx}_cr6`, x: startX + 2385, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 10 }
    );

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 2705, y: GROUND_Y - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 872, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2315, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push(
      { id: `${pfx}_ft1`, x: startX + 1355, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 },
      { id: `${pfx}_ft2`, x: startX + 2455, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 }
    );
    randomTrapZones.push(
      { minX: startX + 95, maxX: startX + 145, floorY: GROUND_Y, count: 1 },
      { minX: startX + 1840, maxX: startX + 1905, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 1415, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2626, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 780, y: GROUND_Y - 22, patrolMinX: startX + 740, patrolMaxX: startX + 835, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 1305, y: GROUND_Y - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: guardKind, x: startX + 1875, y: guardY, patrolMinX: startX + 1835, patrolMaxX: startX + 1915, hp: 2 },
      { id: `${pfx}_e4`, kind: 'soldier', x: startX + 2765, y: GROUND_Y - 22, patrolMinX: startX + 2730, patrolMaxX: startX + 2815, hp: 2 },
      { id: `${pfx}_e5`, kind: dragonKind, x: startX + 2845, y: 122, patrolMinX: startX + 2795, patrolMaxX: startX + 2890, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 198, GROUND_Y - 12, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 524, y: 132 },
      { id: `${pfx}_st2`, kind: 'star', x: startX + 1018, y: 130 },
      ...coinLine(`${pfx}_cb`, startX + 1192, GROUND_Y - 12, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1555, y: GROUND_Y - 28 },
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2046, y: 132 },
      ...coinLine(`${pfx}_cc`, startX + 2166, GROUND_Y - 12, 4),
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2888, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'floating_rift_isles') {
    // 3. FLOATING RIFT ISLES (3040px): Double elevated sky archipelagos linked by 3 Magenta & Cyan Rift Portals + decoy portal!
    width = 3040;
    pitX = startX + 368;
    spikeX = startX + 1155;

    platforms.push(
      // Act A: First Floating Sky Archipelago
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 332, h: GROUND_H, kind: gKind },
      { id: `${pfx}_sky1`, x: startX + 410, y: 138, w: 230, h: 16, kind: 'solid' },
      { id: `${pfx}_sky2`, x: startX + 696, y: 152, w: 210, h: 16, kind: 'solid' },
      // Act B: Ground Citadel & Void Warp Crossing
      { id: `${pfx}_p4`, x: startX + 940, y: GROUND_Y, w: 370, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p5`, x: startX + 1390, y: GROUND_Y, w: 450, h: GROUND_H, kind: 'solid' },
      // Act C: Upper Sky Archipelago #2 & Dragon Summit
      { id: `${pfx}_sky3`, x: startX + 1940, y: 134, w: 260, h: 16, kind: gKind },
      { id: `${pfx}_sky4`, x: startX + 2258, y: 154, w: 252, h: 16, kind: 'solid' },
      { id: `${pfx}_p6`, x: startX + 2546, y: GROUND_Y, w: 494, h: GROUND_H, kind: 'solid' }
    );

    portals.push(
      {
        id: `${pfx}_warp1`,
        x: startX + 286,
        y: GROUND_Y - 30,
        destX: startX + 432,
        destY: 116,
        color: 'magenta',
      },
      {
        id: `${pfx}_decoy_pt`,
        x: startX + 1086,
        y: GROUND_Y - 30,
        destX: startX + 1086,
        destY: GROUND_Y - 30,
        color: 'cyan',
        decoy: true,
      },
      {
        id: `${pfx}_warp2`,
        x: startX + 1256,
        y: GROUND_Y - 30,
        destX: startX + 1412,
        destY: GROUND_Y - 20,
        color: 'cyan',
      },
      {
        id: `${pfx}_warp3`,
        x: startX + 1790,
        y: GROUND_Y - 30,
        destX: startX + 1962,
        destY: 112,
        color: 'magenta',
      }
    );

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 614, y: 116, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 880, y: 130, w: 26, h: 22 },
      { id: `${pfx}_jm3`, x: startX + 2174, y: 112, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 2484, y: 132, w: 26, h: 22 }
    );

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 2618, y: GROUND_Y - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 188, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 1524, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push(
      { id: `${pfx}_ft1`, x: startX + 1595, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 },
      { id: `${pfx}_ft2`, x: startX + 2425, y: 22, w: 22, h: 22, floorY: 154, triggerRange: 96, randomChance: 0.9 }
    );
    randomTrapZones.push(
      { minX: startX + 95, maxX: startX + 165, floorY: GROUND_Y, count: 1 },
      { minX: startX + 2715, maxX: startX + 2760, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 1452, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2690, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'wisp', x: startX + 528, y: 98, patrolMinX: startX + 465, patrolMaxX: startX + 595, hp: 1 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 798, y: 152 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: 'soldier', x: startX + 1012, y: GROUND_Y - 22, patrolMinX: startX + 965, patrolMaxX: startX + 1060, hp: 2 },
      { id: `${pfx}_e4`, kind: guardKind, x: startX + 1660, y: guardY, patrolMinX: startX + 1620, patrolMaxX: startX + 1710, hp: 2 },
      { id: `${pfx}_e5`, kind: 'wisp', x: startX + 2060, y: 94, patrolMinX: startX + 1995, patrolMaxX: startX + 2140, hp: 1 },
      { id: `${pfx}_e6`, kind: 'archer', x: startX + 2375, y: 154 - 22, hp: 1 },
      { id: `${pfx}_e7`, kind: 'soldier', x: startX + 2785, y: GROUND_Y - 22, patrolMinX: startX + 2740, patrolMaxX: startX + 2835, hp: 2 },
      { id: `${pfx}_e8`, kind: dragonKind, x: startX + 2890, y: 124, patrolMinX: startX + 2840, patrolMaxX: startX + 2940, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 468, 108, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 668, y: 96 },
      ...coinLine(`${pfx}_cb`, startX + 732, 122, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1730, y: GROUND_Y - 28 },
      ...coinLine(`${pfx}_cc`, startX + 1995, 104, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 2110, y: 92 },
      ...coinLine(`${pfx}_cd`, startX + 2295, 124, 4),
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2820, y: 132 },
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2946, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'iron_gate_keep') {
    // 4. IRON GATE KEEP (2960px): Three fortified iron gates (Lever, Crate, Final Lever), dual balconies & decoy prank hall!
    width = 2960;
    pitX = startX + 534;
    spikeX = startX + 152;

    platforms.push(
      // Act A: Gate #1 & Decoy Prank Hall
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 510, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p2`, x: startX + 564, y: GROUND_Y, w: 410, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p2_hi`, x: startX + 644, y: 148, w: 136, h: 16, kind: 'bridge' },
      { id: `${pfx}_p2_cr`, x: startX + 974, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      // Act B: Crate Gate #2 & Sniper Courtyard
      { id: `${pfx}_p3`, x: startX + 1020, y: GROUND_Y, w: 580, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p4`, x: startX + 1654, y: GROUND_Y, w: 336, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p4_hi`, x: startX + 1715, y: 150, w: 135, h: 16, kind: 'bridge' },
      // Act C: Final Lever Gate #3 & Dragon Watchtower
      { id: `${pfx}_p5`, x: startX + 2044, y: GROUND_Y, w: 476, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p5_cr`, x: startX + 2520, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p6`, x: startX + 2566, y: GROUND_Y, w: 394, h: GROUND_H, kind: 'solid' }
    );

    levers.push(
      { id: `${pfx}_lv1`, x: startX + 356, y: GROUND_Y - 18, linkedGateId: `${pfx}_g1` },
      { id: `${pfx}_lv_dec`, x: startX + 902, y: GROUND_Y - 18, linkedGateId: 'none', decoy: true },
      { id: `${pfx}_lv_dec2`, x: startX + 2115, y: GROUND_Y - 18, linkedGateId: 'none', decoy: true },
      { id: `${pfx}_lv3`, x: startX + 2245, y: GROUND_Y - 18, linkedGateId: `${pfx}_g3` }
    );
    crates.push(
      { id: `${pfx}_c_dec`, x: startX + 826, y: GROUND_Y - 20, pushDistance: 0, decoy: true },
      {
        id: `${pfx}_c_real`,
        x: startX + 1110,
        y: GROUND_Y - 20,
        pushDistance: 58,
        switchX: startX + 1168,
        linkedGateId: `${pfx}_g2`,
      }
    );
    gates.push(
      { id: `${pfx}_g1`, x: startX + 456, y: GROUND_Y - 48, h: 48 },
      { id: `${pfx}_g2`, x: startX + 1226, y: GROUND_Y - 48, h: 48 },
      { id: `${pfx}_g3`, x: startX + 2345, y: GROUND_Y - 48, h: 48 }
    );

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 484, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 610, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.08 },
      { id: `${pfx}_jm3`, x: startX + 1574, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1682, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm5`, x: startX + 1964, y: GROUND_Y - 22, w: 26, h: 22 }
    );

    crushers.push({
      id: `${pfx}_roll1`,
      x: startX + 1895,
      y: GROUND_Y - 26,
      w: 26,
      h: 26,
      mode: 'rolling',
      minPos: startX + 1865,
      maxPos: startX + 1950,
      speed: 80,
    });

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 1060, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp3`, x: startX + 2755, y: GROUND_Y - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 1320, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2415, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push(
      { id: `${pfx}_ft1`, x: startX + 1396, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 },
      { id: `${pfx}_ft2`, x: startX + 2695, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 }
    );
    randomTrapZones.push(
      { minX: startX + 90, maxX: startX + 140, floorY: GROUND_Y, count: 1 },
      { minX: startX + 2150, maxX: startX + 2215, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 1460, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2626, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 248, y: GROUND_Y - 22, patrolMinX: startX + 205, patrolMaxX: startX + 300, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 716, y: 148 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: guardKind, x: startX + 755, y: guardY, patrolMinX: startX + 700, patrolMaxX: startX + 800, hp: 2 },
      { id: `${pfx}_e4`, kind: 'soldier', x: startX + 1520, y: GROUND_Y - 22, patrolMinX: startX + 1480, patrolMaxX: startX + 1560, hp: 2 },
      { id: `${pfx}_e5`, kind: 'archer', x: startX + 1785, y: 150 - 22, hp: 1 },
      { id: `${pfx}_e6`, kind: guardKind, x: startX + 2465, y: guardY, patrolMinX: startX + 2430, patrolMaxX: startX + 2505, hp: 2 },
      { id: `${pfx}_e7`, kind: dragonKind, x: startX + 2825, y: 124, patrolMinX: startX + 2775, patrolMaxX: startX + 2870, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 195, 154, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 534, y: 132 },
      ...coinLine(`${pfx}_cb`, startX + 660, 116, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 992, y: 130 },
      ...coinLine(`${pfx}_cc`, startX + 1255, 158, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1558, y: GROUND_Y - 28 },
      ...coinLine(`${pfx}_cd`, startX + 1732, 120, 4),
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2016, y: 132 },
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2872, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'clockwork_skyway') {
    // 5. CLOCKWORK SKYWAY (3060px): 5 vertical & horizontal moving clockwork lifts across sky chasms, pistons & gear decks!
    width = 3060;
    pitX = startX + 340;
    spikeX = startX + 1236;

    platforms.push(
      // Act A: Vertical Lift #1 -> Gear Deck -> Horizontal Shuttle #2
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 320, h: GROUND_H, kind: gKind },
      { id: `${pfx}_mv1`, x: startX + 368, y: 174, w: 78, h: 16, kind: 'moving', moveAxis: 'y', moveRange: 18, moveSpeed: 2.1 },
      { id: `${pfx}_p2`, x: startX + 492, y: 156, w: 280, h: 18, kind: 'solid' },
      { id: `${pfx}_mv2`, x: startX + 834, y: 174, w: 80, h: 16, kind: 'moving', moveAxis: 'x', moveRange: 20, moveSpeed: 1.8 },
      // Act B: Piston Deck -> Vertical Lift #3 -> High Clocktower Span
      { id: `${pfx}_p3`, x: startX + 972, y: GROUND_Y, w: 332, h: GROUND_H, kind: gKind },
      { id: `${pfx}_mv3`, x: startX + 1350, y: 174, w: 78, h: 16, kind: 'moving', moveAxis: 'y', moveRange: 18, moveSpeed: 2.2 },
      { id: `${pfx}_p4`, x: startX + 1474, y: 156, w: 496, h: 18, kind: 'solid' },
      // Act C: Horizontal Shuttle #4 -> Rolling Saw Deck -> Vertical Lift #5 -> Sky Dragon Landing
      { id: `${pfx}_mv4`, x: startX + 2024, y: 174, w: 80, h: 16, kind: 'moving', moveAxis: 'x', moveRange: 20, moveSpeed: 1.9 },
      { id: `${pfx}_p5`, x: startX + 2160, y: GROUND_Y, w: 320, h: GROUND_H, kind: gKind },
      { id: `${pfx}_mv5`, x: startX + 2526, y: 176, w: 78, h: 16, kind: 'moving', moveAxis: 'y', moveRange: 16, moveSpeed: 2.2 },
      { id: `${pfx}_p6`, x: startX + 2650, y: GROUND_Y, w: 410, h: GROUND_H, kind: 'solid' }
    );

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 294, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 418, y: 150, w: 26, h: 22, boost: 1.04 },
      { id: `${pfx}_jm3`, x: startX + 746, y: 134, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1278, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm5`, x: startX + 1400, y: 150, w: 26, h: 22, boost: 1.04 },
      { id: `${pfx}_jm6`, x: startX + 1944, y: 134, w: 26, h: 22 },
      { id: `${pfx}_jm7`, x: startX + 2454, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm8`, x: startX + 2576, y: 152, w: 26, h: 22, boost: 1.04 }
    );

    crushers.push(
      { id: `${pfx}_cr1`, x: startX + 1052, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd },
      { id: `${pfx}_cr2`, x: startX + 1660, y: 66, w: 34, h: 40, mode: 'stomp', minPos: 54, maxPos: 156 - 40, speed: crushSpd + 4 },
      { id: `${pfx}_cr3`, x: startX + 2235, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 2205, maxPos: startX + 2305, speed: 82 }
    );

    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 188, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2375, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push(
      { id: `${pfx}_ft1`, x: startX + 686, y: 22, w: 22, h: 22, floorY: 156, triggerRange: 96, randomChance: 0.85 },
      { id: `${pfx}_ft2`, x: startX + 2845, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 }
    );
    randomTrapZones.push(
      { minX: startX + 95, maxX: startX + 165, floorY: GROUND_Y, count: 1 },
      { minX: startX + 1500, maxX: startX + 1545, floorY: 156, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 1158, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2710, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 566, y: 156 - 22, patrolMinX: startX + 520, patrolMaxX: startX + 625, hp: 2 },
      { id: `${pfx}_e2`, kind: 'gargoyle', x: startX + 868, y: 108, patrolMinX: startX + 810, patrolMaxX: startX + 935, hp: 2 },
      { id: `${pfx}_e3`, kind: 'archer', x: startX + 1560, y: 156 - 22, hp: 1 },
      { id: `${pfx}_e4`, kind: 'soldier', x: startX + 1785, y: 156 - 22, patrolMinX: startX + 1735, patrolMaxX: startX + 1850, hp: 2 },
      { id: `${pfx}_e5`, kind: guardKind, x: startX + 2780, y: guardY, patrolMinX: startX + 2740, patrolMaxX: startX + 2825, hp: 2 },
      { id: `${pfx}_e6`, kind: dragonKind, x: startX + 2910, y: 124, patrolMinX: startX + 2860, patrolMaxX: startX + 2955, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 115, 168, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 402, y: 120 },
      ...coinLine(`${pfx}_cb`, startX + 610, 126, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 1384, y: 122 },
      ...coinLine(`${pfx}_cc`, startX + 1745, 122, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1890, y: 156 - 28 },
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2562, y: 122 },
      ...coinLine(`${pfx}_cd`, startX + 2310, 160, 4),
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2962, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'catacomb_tunnels') {
    // 6. CATACOMB TUNNELS (2980px): 4 high-speed alternating Slide Tunnels, triple crumble spans, rolling saw & stomper crypt!
    width = 2980;
    pitX = startX + 1184;
    spikeX = startX + 322;

    platforms.push(
      // Act A: Twin Slide Tunnels & Double Crumble Span
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 460, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_lc1`, x: startX + 165, y: GROUND_Y - 40, w: 84, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_cr1`, x: startX + 460, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p2`, x: startX + 506, y: GROUND_Y, w: 230, h: GROUND_H, kind: gKind },
      { id: `${pfx}_cr2`, x: startX + 736, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p3`, x: startX + 782, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_lc2`, x: startX + 958, y: GROUND_Y - 40, w: 84, h: 27, kind: 'low_ceiling' },
      // Act B: Rolling Blade Hall, Arch Bridge & Slide Tunnel #3
      { id: `${pfx}_p4`, x: startX + 1216, y: GROUND_Y, w: 474, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p4_br`, x: startX + 1425, y: 150, w: 120, h: 16, kind: 'bridge' },
      { id: `${pfx}_p5`, x: startX + 1744, y: GROUND_Y, w: 346, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_lc3`, x: startX + 1826, y: GROUND_Y - 40, w: 84, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_cr3`, x: startX + 2090, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      // Act C: Slide Tunnel #4 & Crypt Dragon Vault
      { id: `${pfx}_p6`, x: startX + 2136, y: GROUND_Y, w: 414, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc4`, x: startX + 2375, y: GROUND_Y - 40, w: 82, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_p7`, x: startX + 2604, y: GROUND_Y, w: 376, h: GROUND_H, kind: 'solid' }
    );

    slideZones.push(
      { id: `${pfx}_sz1`, x: startX + 125, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz2`, x: startX + 918, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz3`, x: startX + 1786, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz4`, x: startX + 2335, y: GROUND_Y - 26, w: 46, h: 26 }
    );
    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 1136, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 1392, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm3`, x: startX + 1664, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 2524, y: GROUND_Y - 22, w: 26, h: 22 }
    );

    crushers.push(
      { id: `${pfx}_roll1`, x: startX + 1275, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 1250, maxPos: startX + 1352, speed: 82 },
      { id: `${pfx}_stomp1`, x: startX + 1990, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 6 }
    );

    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 402, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 1096, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps3`, x: startX + 2676, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push({
      id: `${pfx}_ft1`,
      x: startX + 1396,
      y: 26,
      w: 22,
      h: 22,
      floorY: GROUND_Y,
      triggerRange: 96,
      randomChance: 0.9,
    });
    randomTrapZones.push(
      { minX: startX + 86, maxX: startX + 122, floorY: GROUND_Y, count: 1 },
      { minX: startX + 1925, maxX: startX + 1975, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 848, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2200, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: guardKind, x: startX + 566, y: guardY, patrolMinX: startX + 528, patrolMaxX: startX + 615, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 680, y: GROUND_Y - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: 'soldier', x: startX + 1595, y: GROUND_Y - 22, patrolMinX: startX + 1555, patrolMaxX: startX + 1635, hp: 2 },
      { id: `${pfx}_e4`, kind: guardKind, x: startX + 2275, y: guardY, patrolMinX: startX + 2235, patrolMaxX: startX + 2320, hp: 2 },
      { id: `${pfx}_e5`, kind: 'archer', x: startX + 2745, y: GROUND_Y - 22, hp: 1 },
      { id: `${pfx}_e6`, kind: dragonKind, x: startX + 2845, y: 122, patrolMinX: startX + 2795, patrolMaxX: startX + 2890, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 174, GROUND_Y - 12, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 478, y: 130 },
      ...coinLine(`${pfx}_cb`, startX + 966, GROUND_Y - 12, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 1480, y: 118 },
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1645, y: GROUND_Y - 28 },
      ...coinLine(`${pfx}_cc`, startX + 1834, GROUND_Y - 12, 4),
      ...coinLine(`${pfx}_cd`, startX + 2383, GROUND_Y - 12, 4),
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2576, y: 130 },
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2888, y: GROUND_Y - 28 }
    );
  } else if (archetype === 'dragon_staircase') {
    // 7. DRAGON STAIRCASE (3040px): Double ascending 3-tier castle stone terraces (y=196->160->124), lever gate & dragon altar!
    width = 3040;
    pitX = startX + 1268;
    spikeX = startX + 148;

    platforms.push(
      // Act A: First Ascending 3-Tier Castle Staircase
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 270, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_t1`, x: startX + 270, y: 160, w: 240, h: 80, kind: gKind },
      { id: `${pfx}_t2`, x: startX + 510, y: 124, w: 240, h: 116, kind: 'solid' },
      // Act B: Mid-Citadel Lever Gate & Guard Courtyard
      { id: `${pfx}_p4`, x: startX + 816, y: GROUND_Y, w: 430, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p5`, x: startX + 1300, y: GROUND_Y, w: 570, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p5_hi`, x: startX + 1352, y: 156, w: 124, h: 16, kind: 'bridge' },
      // Act C: Second Grand Ascending Staircase & Dragon Altar
      { id: `${pfx}_t3`, x: startX + 1870, y: 160, w: 260, h: 80, kind: gKind },
      { id: `${pfx}_t4`, x: startX + 2130, y: 124, w: 260, h: 116, kind: 'solid' },
      { id: `${pfx}_p6`, x: startX + 2456, y: GROUND_Y, w: 584, h: GROUND_H, kind: 'solid' }
    );

    levers.push({ id: `${pfx}_lv1`, x: startX + 954, y: GROUND_Y - 18, linkedGateId: `${pfx}_g1` });
    gates.push({ id: `${pfx}_g1`, x: startX + 1054, y: GROUND_Y - 48, h: 48 });

    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 236, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm2`, x: startX + 476, y: 138, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm3`, x: startX + 722, y: 102, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1220, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm5`, x: startX + 1318, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm6`, x: startX + 1836, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm7`, x: startX + 2096, y: 138, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm8`, x: startX + 2362, y: 102, w: 26, h: 22 }
    );

    crushers.push(
      { id: `${pfx}_roll1`, x: startX + 1110, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 1090, maxPos: startX + 1185, speed: 80 },
      { id: `${pfx}_stomp1`, x: startX + 2705, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 6 }
    );

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 422, y: 160 - 8, w: 21 },
      { id: `${pfx}_sp3`, x: startX + 2032, y: 160 - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 1502, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2615, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push({
      id: `${pfx}_ft1`,
      x: startX + 1560,
      y: 26,
      w: 22,
      h: 22,
      floorY: GROUND_Y,
      triggerRange: 96,
      randomChance: 0.9,
    });
    randomTrapZones.push(
      { minX: startX + 90, maxX: startX + 135, floorY: GROUND_Y, count: 1 },
      { minX: startX + 1680, maxX: startX + 1785, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 876, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2525, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 344, y: 160 - 22, patrolMinX: startX + 305, patrolMaxX: startX + 390, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 634, y: 124 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: 'gargoyle', x: startX + 780, y: 92, patrolMinX: startX + 740, patrolMaxX: startX + 835, hp: 2 },
      { id: `${pfx}_e4`, kind: guardKind, x: startX + 1645, y: guardY, patrolMinX: startX + 1600, patrolMaxX: startX + 1690, hp: 2 },
      { id: `${pfx}_e5`, kind: 'soldier', x: startX + 1945, y: 160 - 22, patrolMinX: startX + 1900, patrolMaxX: startX + 2000, hp: 2 },
      { id: `${pfx}_e6`, kind: 'archer', x: startX + 2245, y: 124 - 22, hp: 1 },
      { id: `${pfx}_e7`, kind: 'gargoyle', x: startX + 2420, y: 92, patrolMinX: startX + 2380, patrolMaxX: startX + 2470, hp: 2 },
      { id: `${pfx}_e8`, kind: 'soldier', x: startX + 2785, y: GROUND_Y - 22, patrolMinX: startX + 2750, patrolMaxX: startX + 2835, hp: 2 },
      { id: `${pfx}_e9`, kind: dragonKind, x: startX + 2890, y: 124, patrolMinX: startX + 2840, patrolMaxX: startX + 2940, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 540, 92, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 686, y: 84 },
      ...coinLine(`${pfx}_cb`, startX + 1368, 124, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 1272, y: 132 },
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1730, y: GROUND_Y - 28 },
      ...coinLine(`${pfx}_cc`, startX + 2165, 92, 4),
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2315, y: 84 },
      ...coinLine(`${pfx}_cd`, startX + 2555, 162, 4),
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 2948, y: GROUND_Y - 28 }
    );
  } else {
    // 8. SHATTERED VIADUCT (3100px): Twin warp-linked high viaduct arches, slide underpass, rolling saw deck & dragon garrison!
    width = 3100;
    pitX = startX + 332;
    spikeX = startX + 1620;

    platforms.push(
      // Act A: Viaduct Chasm #1, Stomper & High Arch #1 via Magenta Warp
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 310, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p2`, x: startX + 364, y: GROUND_Y, w: 360, h: GROUND_H, kind: gKind },
      { id: `${pfx}_arch1`, x: startX + 816, y: 156, w: 244, h: 18, kind: 'solid' },
      // Act B: Slide Underpass, Rolling Saw Viaduct & Cyan Warp Launch
      { id: `${pfx}_p4`, x: startX + 1096, y: GROUND_Y, w: 290, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc1`, x: startX + 1168, y: GROUND_Y - 40, w: 82, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_p5`, x: startX + 1440, y: GROUND_Y, w: 430, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p6`, x: startX + 1924, y: GROUND_Y, w: 266, h: GROUND_H, kind: gKind },
      // Act C: High Sky Bridge #2 via Cyan Warp & Dragon Garrison
      { id: `${pfx}_arch2`, x: startX + 2286, y: 142, w: 280, h: 18, kind: 'solid' },
      { id: `${pfx}_p7`, x: startX + 2606, y: GROUND_Y, w: 494, h: GROUND_H, kind: 'solid' }
    );

    portals.push(
      {
        id: `${pfx}_warp1`,
        x: startX + 670,
        y: GROUND_Y - 30,
        destX: startX + 836,
        destY: 134,
        color: 'magenta',
      },
      {
        id: `${pfx}_warp2`,
        x: startX + 2134,
        y: GROUND_Y - 30,
        destX: startX + 2306,
        destY: 120,
        color: 'cyan',
      }
    );
    slideZones.push({ id: `${pfx}_sz1`, x: startX + 1128, y: GROUND_Y - 26, w: 46, h: 26 });
    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 284, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 1034, y: 134, w: 26, h: 22 },
      { id: `${pfx}_jm3`, x: startX + 1360, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm4`, x: startX + 1844, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm5`, x: startX + 2540, y: 120, w: 26, h: 22 }
    );

    crushers.push(
      { id: `${pfx}_cr1`, x: startX + 540, y: 86, w: 34, h: 42, mode: 'stomp', minPos: 70, maxPos: GROUND_Y - 42, speed: crushSpd + 4 },
      { id: `${pfx}_cr2`, x: startX + 1715, y: GROUND_Y - 26, w: 26, h: 26, mode: 'rolling', minPos: startX + 1685, maxPos: startX + 1785, speed: 82 }
    );

    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 2745, y: GROUND_Y - 8, w: 21 }
    );
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 186, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 2005, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push({
      id: `${pfx}_ft1`,
      x: startX + 1555,
      y: 26,
      w: 22,
      h: 22,
      floorY: GROUND_Y,
      triggerRange: 96,
      randomChance: 0.9,
    });
    randomTrapZones.push(
      { minX: startX + 94, maxX: startX + 162, floorY: GROUND_Y, count: 1 },
      { minX: startX + 2865, maxX: startX + 2915, floorY: GROUND_Y, count: 1 }
    );
    portalTraps.push(
      { id: `${pfx}_pt1`, x: startX + 1308, y: GROUND_Y - 24, randomChance: 0.85 },
      { id: `${pfx}_pt2`, x: startX + 2668, y: GROUND_Y - 24, randomChance: 0.85 }
    );

    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 432, y: GROUND_Y - 22, patrolMinX: startX + 392, patrolMaxX: startX + 485, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 926, y: 156 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: guardKind, x: startX + 1495, y: guardY, patrolMinX: startX + 1460, patrolMaxX: startX + 1540, hp: 2 },
      { id: `${pfx}_e4`, kind: 'wisp', x: startX + 2415, y: 104, patrolMinX: startX + 2345, patrolMaxX: startX + 2495, hp: 1 },
      { id: `${pfx}_e5`, kind: 'soldier', x: startX + 2820, y: GROUND_Y - 22, patrolMinX: startX + 2780, patrolMaxX: startX + 2865, hp: 2 },
      { id: `${pfx}_e6`, kind: dragonKind, x: startX + 2945, y: 124, patrolMinX: startX + 2895, patrolMaxX: startX + 2995, hp: 2 }
    );

    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 108, 168, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 334, y: 132 },
      ...coinLine(`${pfx}_cb`, startX + 858, 124, 4),
      { id: `${pfx}_st2`, kind: 'star', x: startX + 986, y: 114 },
      ...coinLine(`${pfx}_cc`, startX + 1176, GROUND_Y - 12, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1825, y: GROUND_Y - 28 },
      ...coinLine(`${pfx}_cd`, startX + 2330, 112, 4),
      { id: `${pfx}_st3`, kind: 'star', x: startX + 2485, y: 102 },
      { id: `${pfx}_ht2`, kind: 'heart', x: startX + 3005, y: GROUND_Y - 28 }
    );
  }

  return {
    width,
    subName: ARCHETYPE_SUBNAMES[archetype],
    pitX,
    spikeX,
    platforms,
    spikes,
    popupSpikes,
    fallingTraps,
    randomTrapZones,
    jumpMarkers,
    slideZones,
    crates,
    levers,
    gates,
    portals,
    portalTraps,
    crushers,
    enemies,
    collectibles,
  };
}

/**
 * Builds a seamless 1260px Pre-Boss Royal Gauntlet prepended directly onto the
 * Final Boss Realm of every Chapter, extending the Final Boss Realm to 3000px-3640px!
 * Always ends with flush solid ground up to `startX + 1260` so it connects seamlessly
 * into the handcrafted Chapter Boss Stage.
 */
function buildPreBossApproach(params: {
  variant: number;
  world: WorldId;
  startX: number;
  pfx: string;
  difficulty: number;
  boulderSafe: boolean;
}): BuiltEnvBlueprint {
  const { variant, world, startX, pfx, difficulty, boulderSafe } = params;
  const gKind: PlatformDef['kind'] = world === 'factory' ? 'ice' : 'solid';
  const crushSpd = 124 + Math.min(28, difficulty * 2);
  const crumbleSec = Math.max(0.27, 0.34 - difficulty * 0.004);
  const dragonKind = pickRealmDragon(world, difficulty + 7);
  const guardKind = pickRealmGuard(world, difficulty + 3);
  const guardY = guardKind === 'wisp' || guardKind === 'gargoyle' ? 132 : GROUND_Y - 22;
  const v = boulderSafe ? (variant % 2 === 0 ? 1 : 2) : variant % 4;
  const width = 1260;

  const platforms: PlatformDef[] = [];
  const spikes: SpikeDef[] = [];
  const popupSpikes: PopupSpikeDef[] = [];
  const fallingTraps: FallingTrapDef[] = [];
  const randomTrapZones: RandomTrapZoneDef[] = [];
  const jumpMarkers: JumpMarkerDef[] = [];
  const slideZones: SlideZoneDef[] = [];
  const crates: CrateDef[] = [];
  const levers: LeverDef[] = [];
  const gates: GateDef[] = [];
  const portals: PortalDef[] = [];
  const portalTraps: PortalTrapDef[] = [];
  const crushers: CrusherDef[] = [];
  const enemies: EnemyDef[] = [];
  const collectibles: CollectibleDef[] = [];

  let pitX = startX + 380;
  let spikeX = startX + 185;

  if (v === 0) {
    // Siege Bridge Pre-Boss Approach (1260px)
    pitX = startX + 368;
    spikeX = startX + 182;
    platforms.push(
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 342, h: GROUND_H, kind: gKind },
      { id: `${pfx}_p2`, x: startX + 396, y: GROUND_Y, w: 380, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p2_hi`, x: startX + 496, y: 150, w: 136, h: 16, kind: 'bridge' },
      { id: `${pfx}_p2_cr`, x: startX + 776, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p3`, x: startX + 822, y: GROUND_Y, w: 438, h: GROUND_H, kind: gKind }
    );
    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 316, y: GROUND_Y - 22, w: 26, h: 22 },
      { id: `${pfx}_jm2`, x: startX + 462, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 }
    );
    crushers.push({
      id: `${pfx}_cr1`,
      x: startX + 945,
      y: 86,
      w: 34,
      h: 42,
      mode: 'stomp',
      minPos: 70,
      maxPos: GROUND_Y - 42,
      speed: crushSpd,
    });
    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push({ id: `${pfx}_ps1`, x: startX + 1095, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 });
    fallingTraps.push({ id: `${pfx}_ft1`, x: startX + 686, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 });
    randomTrapZones.push({ minX: startX + 96, maxX: startX + 160, floorY: GROUND_Y, count: 1 });
    portalTraps.push({ id: `${pfx}_pt1`, x: startX + 876, y: GROUND_Y - 24, randomChance: 0.82 });
    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 436, y: GROUND_Y - 22, patrolMinX: startX + 408, patrolMaxX: startX + 475, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 566, y: 150 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: dragonKind, x: startX + 1165, y: 124, patrolMinX: startX + 1110, patrolMaxX: startX + 1215, hp: 2 }
    );
    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 514, 118, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 368, y: 130 },
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1222, y: GROUND_Y - 28 }
    );
  } else if (v === 1) {
    // Slide Crypt Pre-Boss Approach (1260px, Boulder-Safe!)
    pitX = startX + 848;
    spikeX = startX + 345;
    platforms.push(
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 460, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc1`, x: startX + 175, y: GROUND_Y - 40, w: 84, h: 27, kind: 'low_ceiling' },
      { id: `${pfx}_cr1`, x: startX + 460, y: GROUND_Y, w: 46, h: 16, kind: 'crumble', crumbleDelay: crumbleSec },
      { id: `${pfx}_p2`, x: startX + 506, y: GROUND_Y, w: 316, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_p3`, x: startX + 876, y: GROUND_Y, w: 384, h: GROUND_H, kind: gKind },
      { id: `${pfx}_lc2`, x: startX + 972, y: GROUND_Y - 40, w: 82, h: 27, kind: 'low_ceiling' }
    );
    slideZones.push(
      { id: `${pfx}_sz1`, x: startX + 135, y: GROUND_Y - 26, w: 46, h: 26 },
      { id: `${pfx}_sz2`, x: startX + 932, y: GROUND_Y - 26, w: 46, h: 26 }
    );
    jumpMarkers.push({ id: `${pfx}_jm1`, x: startX + 796, y: GROUND_Y - 22, w: 26, h: 22 });
    crushers.push({
      id: `${pfx}_roll1`,
      x: startX + 595,
      y: GROUND_Y - 26,
      w: 26,
      h: 26,
      mode: 'rolling',
      minPos: startX + 555,
      maxPos: startX + 660,
      speed: 82,
    });
    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push({ id: `${pfx}_ps1`, x: startX + 1110, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 });
    randomTrapZones.push({ minX: startX + 88, maxX: startX + 130, floorY: GROUND_Y, count: 1 });
    portalTraps.push({ id: `${pfx}_pt1`, x: startX + 735, y: GROUND_Y - 24, randomChance: 0.82 });
    enemies.push(
      { id: `${pfx}_e1`, kind: guardKind, x: startX + 695, y: guardY, patrolMinX: startX + 665, patrolMaxX: startX + 740, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 1175, y: GROUND_Y - 22, hp: 1 }
    );
    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 183, GROUND_Y - 12, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 848, y: 130 },
      ...coinLine(`${pfx}_cb`, startX + 980, GROUND_Y - 12, 4),
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1222, y: GROUND_Y - 28 }
    );
  } else if (v === 2) {
    // Sky Rift Warp Pre-Boss Approach (1260px, Boulder-Safe!)
    pitX = startX + 356;
    spikeX = startX + 975;
    platforms.push(
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 320, h: GROUND_H, kind: gKind },
      { id: `${pfx}_arch`, x: startX + 412, y: 148, w: 290, h: 18, kind: 'solid' },
      { id: `${pfx}_p2`, x: startX + 746, y: GROUND_Y, w: 514, h: GROUND_H, kind: 'solid' }
    );
    portals.push({
      id: `${pfx}_warp1`,
      x: startX + 272,
      y: GROUND_Y - 30,
      destX: startX + 432,
      destY: 126,
      color: 'magenta',
    });
    jumpMarkers.push({ id: `${pfx}_jm1`, x: startX + 676, y: 126, w: 26, h: 22 });
    spikes.push({ id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 });
    popupSpikes.push(
      { id: `${pfx}_ps1`, x: startX + 178, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 },
      { id: `${pfx}_ps2`, x: startX + 1115, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 }
    );
    fallingTraps.push({ id: `${pfx}_ft1`, x: startX + 885, y: 26, w: 22, h: 22, floorY: GROUND_Y, triggerRange: 96, randomChance: 0.9 });
    portalTraps.push({ id: `${pfx}_pt1`, x: startX + 820, y: GROUND_Y - 24, randomChance: 0.82 });
    enemies.push(
      { id: `${pfx}_e1`, kind: 'wisp', x: startX + 556, y: 108, patrolMinX: startX + 480, patrolMaxX: startX + 635, hp: 1 },
      { id: `${pfx}_e2`, kind: 'soldier', x: startX + 1045, y: GROUND_Y - 22, patrolMinX: startX + 1005, patrolMaxX: startX + 1090, hp: 2 },
      { id: `${pfx}_e3`, kind: dragonKind, x: startX + 1175, y: 124, patrolMinX: startX + 1125, patrolMaxX: startX + 1220, hp: 2 }
    );
    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 475, 118, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 602, y: 106 },
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1222, y: GROUND_Y - 28 }
    );
  } else {
    // Grand Terrace Steps Pre-Boss Approach (1260px)
    pitX = startX + 762;
    spikeX = startX + 150;
    platforms.push(
      { id: `${pfx}_p1`, x: startX, y: GROUND_Y, w: 260, h: GROUND_H, kind: 'solid' },
      { id: `${pfx}_t1`, x: startX + 260, y: 160, w: 230, h: 80, kind: gKind },
      { id: `${pfx}_t2`, x: startX + 490, y: 128, w: 240, h: 112, kind: 'solid' },
      { id: `${pfx}_p2`, x: startX + 796, y: GROUND_Y, w: 464, h: GROUND_H, kind: gKind }
    );
    jumpMarkers.push(
      { id: `${pfx}_jm1`, x: startX + 226, y: GROUND_Y - 22, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm2`, x: startX + 456, y: 138, w: 26, h: 22, boost: 1.07 },
      { id: `${pfx}_jm3`, x: startX + 704, y: 106, w: 26, h: 22 }
    );
    crushers.push({
      id: `${pfx}_roll1`,
      x: startX + 945,
      y: GROUND_Y - 26,
      w: 26,
      h: 26,
      mode: 'rolling',
      minPos: startX + 910,
      maxPos: startX + 1015,
      speed: 82,
    });
    spikes.push(
      { id: `${pfx}_sp1`, x: spikeX, y: GROUND_Y - 8, w: 21 },
      { id: `${pfx}_sp2`, x: startX + 408, y: 160 - 8, w: 21 }
    );
    popupSpikes.push({ id: `${pfx}_ps1`, x: startX + 1110, y: GROUND_Y - 8, w: 21, triggerRange: 94, randomChance: 1 });
    portalTraps.push({ id: `${pfx}_pt1`, x: startX + 855, y: GROUND_Y - 24, randomChance: 0.82 });
    enemies.push(
      { id: `${pfx}_e1`, kind: 'soldier', x: startX + 335, y: 160 - 22, patrolMinX: startX + 295, patrolMaxX: startX + 385, hp: 2 },
      { id: `${pfx}_e2`, kind: 'archer', x: startX + 610, y: 128 - 22, hp: 1 },
      { id: `${pfx}_e3`, kind: guardKind, x: startX + 1060, y: guardY, patrolMinX: startX + 1025, patrolMaxX: startX + 1100, hp: 2 },
      { id: `${pfx}_e4`, kind: dragonKind, x: startX + 1175, y: 124, patrolMinX: startX + 1125, patrolMaxX: startX + 1220, hp: 2 }
    );
    collectibles.push(
      ...coinLine(`${pfx}_ca`, startX + 525, 96, 4),
      { id: `${pfx}_st1`, kind: 'star', x: startX + 662, y: 88 },
      { id: `${pfx}_ht1`, kind: 'heart', x: startX + 1222, y: GROUND_Y - 28 }
    );
  }

  return {
    width,
    subName: 'Boss Approach',
    pitX,
    spikeX,
    platforms,
    spikes,
    popupSpikes,
    fallingTraps,
    randomTrapZones,
    jumpMarkers,
    slideZones,
    crates,
    levers,
    gates,
    portals,
    portalTraps,
    crushers,
    enemies,
    collectibles,
  };
}

/**
 * Expands every Chapter into an epic, long multi-environment 3-4 Zone journey where
 * EVERY prelude environment has its own distinct 3-act extended stage layout (2920px-3100px)
 * AND the Final Boss Realm is extended with a 1260px Pre-Boss Royal Gauntlet (3000px-3640px total)!
 */
function expandStageToMultiEnv(base: StageDefinition): StageDefinition {
  const envWorlds = pickEnvironmentSequence(base);
  const totalEnvs = envWorlds.length;
  const SPACER = 320;

  const platforms: PlatformDef[] = [];
  const spikes: SpikeDef[] = [];
  const popupSpikes: PopupSpikeDef[] = [];
  const fallingTraps: FallingTrapDef[] = [];
  const randomTrapZones: RandomTrapZoneDef[] = [];
  const jumpMarkers: JumpMarkerDef[] = [];
  const slideZones: SlideZoneDef[] = [];
  const crates: CrateDef[] = [];
  const levers: LeverDef[] = [];
  const gates: GateDef[] = [];
  const portals: PortalDef[] = [];
  const portalTraps: PortalTrapDef[] = [];
  const crushers: CrusherDef[] = [];
  const enemies: EnemyDef[] = [];
  const collectibles: CollectibleDef[] = [];
  const environments: EnvironmentZoneDef[] = [];

  let cursor = 0;

  // 1. Build Distinct Extended 3-Act Prelude Environments (Env 1 .. Env N-1)
  for (let i = 0; i < totalEnvs - 1; i++) {
    const world = envWorlds[i];
    const startX = cursor;
    const pfx = `${base.id}_e${i + 1}`;

    // Pick a GUARANTEED unique archetype for every environment in the same chapter!
    const pool = base.chaseBoulder ? BOULDER_SAFE_ARCHETYPES : ALL_ARCHETYPES;
    const archetype = base.chaseBoulder
      ? pool[(base.index + i) % pool.length]
      : pool[(base.index * 3 + i * 5) % pool.length];

    const built = buildDistinctEnvironmentBlueprint({
      archetype,
      world,
      startX,
      pfx,
      difficulty: base.index,
      envOrder: i,
    });

    const endX = startX + built.width;
    const nextStartX = endX + SPACER;

    environments.push({
      id: `${pfx}_zone`,
      index: i,
      world,
      name: `${ENV_WORLD_NAMES[world]} · ${built.subName}`,
      startX,
      endX,
      spawnX: startX + 32,
      spawnY: GROUND_Y - 18,
      pitX: built.pitX,
      spikeX: built.spikeX,
    });

    platforms.push(...built.platforms);
    spikes.push(...built.spikes);
    popupSpikes.push(...built.popupSpikes);
    fallingTraps.push(...built.fallingTraps);
    randomTrapZones.push(...built.randomTrapZones);
    jumpMarkers.push(...built.jumpMarkers);
    slideZones.push(...built.slideZones);
    crates.push(...built.crates);
    levers.push(...built.levers);
    gates.push(...built.gates);
    portals.push(...built.portals);
    portalTraps.push(...built.portalTraps);
    crushers.push(...built.crushers);
    enemies.push(...built.enemies);
    collectibles.push(...built.collectibles);

    // Gold Zone Transition Portal at the end of this extended environment -> Next Environment!
    portals.push({
      id: `${pfx}_zone_portal`,
      x: endX - 52,
      y: GROUND_Y - 30,
      destX: nextStartX + 32,
      destY: GROUND_Y - 18,
      color: 'gold',
      isZonePortal: true,
      targetEnvIndex: i + 1,
    });

    cursor = nextStartX;
  }

  // 2. Extend & Append the Handcrafted FINAL BOSS REALM (+1260px Pre-Boss Royal Gauntlet!)
  const finalEnvStartX = cursor;
  const preBoss = buildPreBossApproach({
    variant: base.index,
    world: base.world,
    startX: finalEnvStartX,
    pfx: `${base.id}_preboss`,
    difficulty: base.index,
    boulderSafe: Boolean(base.chaseBoulder),
  });

  platforms.push(...preBoss.platforms);
  spikes.push(...preBoss.spikes);
  popupSpikes.push(...preBoss.popupSpikes);
  fallingTraps.push(...preBoss.fallingTraps);
  randomTrapZones.push(...preBoss.randomTrapZones);
  jumpMarkers.push(...preBoss.jumpMarkers);
  slideZones.push(...preBoss.slideZones);
  crates.push(...preBoss.crates);
  levers.push(...preBoss.levers);
  gates.push(...preBoss.gates);
  portals.push(...preBoss.portals);
  portalTraps.push(...preBoss.portalTraps);
  crushers.push(...preBoss.crushers);
  enemies.push(...preBoss.enemies);
  collectibles.push(...preBoss.collectibles);

  const shift = finalEnvStartX + preBoss.width;
  const finalEndX = shift + base.width;
  const finalSpikeX = preBoss.spikeX;
  const finalPitX = preBoss.pitX ?? findFirstPitX(base.platforms, shift);

  environments.push({
    id: `${base.id}_final_zone`,
    index: totalEnvs - 1,
    world: base.world,
    name: `${ENV_WORLD_NAMES[base.world]} · Boss Realm`,
    startX: finalEnvStartX,
    endX: finalEndX,
    spawnX: finalEnvStartX + 32,
    spawnY: GROUND_Y - 18,
    pitX: finalPitX,
    spikeX: finalSpikeX,
  });

  // Add a sneaky Portal Trap in the pre-boss stretch of the original Boss Realm (safely before boss arena!)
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
    mechanicTag: `${totalEnvs} Epic Realms · Extended · Boss`,
    width: finalEndX,
    spawn: { x: environments[0].spawnX, y: environments[0].spawnY },
    exit: { ...base.exit, x: base.exit.x + shift },
    bossArenaStartX: base.bossArenaStartX !== undefined ? base.bossArenaStartX + shift : undefined,
    goldTime: base.goldTime + 18 + (totalEnvs - 1) * 52,
    silverTime: base.silverTime + 26 + (totalEnvs - 1) * 74,
    environments,
    platforms: [...platforms, ...shiftedPlatforms],
    spikes: [...spikes, ...shiftedSpikes],
    popupSpikes: [...popupSpikes, ...shiftedPopupSpikes],
    fallingTraps: [...fallingTraps, ...shiftedFallingTraps],
    randomTrapZones: [...randomTrapZones, ...shiftedRandomZones],
    jumpMarkers: [...jumpMarkers, ...shiftedJumpMarkers],
    slideZones: [...slideZones, ...shiftedSlideZones],
    crates: [...crates, ...shiftedCrates],
    levers: [...levers, ...shiftedLevers],
    gates: [...gates, ...shiftedGates],
    portals: [...portals, ...shiftedPortals],
    portalTraps: [...portalTraps, ...(base.portalTraps ?? []).map((pt) => ({ ...pt, x: pt.x + shift }))],
    crushers: [...crushers, ...shiftedCrushers],
    enemies: [...enemies, ...shiftedEnemies],
    collectibles: [...collectibles, ...shiftedCollectibles],
    chickens: shiftedChickens,
    signs: [
      { id: `${base.id}_sg_env1`, x: 86, y: GROUND_Y - 18, text: `${totalEnvs} EPIC REALMS AHEAD!` },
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
 * Generates a varied, massively extended (2920px-3100px) Endless Remix castle run rotating
 * through all 8 distinct environment blueprints with shuffled worlds, soldiers, dragons & Portal Traps!
 */
export function buildEndlessRemixStage(loopIndex: number): StageDefinition {
  const worlds: WorldId[] = ['meadows', 'factory', 'sandstorm', 'glitchgate', 'tower'];
  const world = worlds[loopIndex % worlds.length];
  const archetype = ALL_ARCHETYPES[(loopIndex * 3 + Math.floor(Math.random() * 2)) % ALL_ARCHETYPES.length];
  const pfx = `end_${loopIndex}`;
  const built = buildDistinctEnvironmentBlueprint({
    archetype,
    world,
    startX: 0,
    pfx,
    difficulty: Math.min(15, 3 + loopIndex * 2),
    envOrder: loopIndex,
  });

  return {
    id: `endless_${loopIndex}`,
    index: 0,
    world,
    worldCode: `END-${loopIndex + 1}`,
    name: `Endless · ${built.subName}`,
    subtitle: 'Epic Realms, Random Traps & Dragons!',
    storyChapter: `Endless Loop ${loopIndex + 1}`,
    storySpeaker: 'Royal Narrator',
    storyLine: 'Survive infinite extended castle realms packed with soldiers, elemental dragons, and traps!',
    mechanicTag: `${built.subName} · Extended`,
    width: built.width,
    height: 240,
    heroSpeed: Math.min(132, 104 + loopIndex * 5),
    spawn: { x: 32, y: GROUND_Y - 18 },
    exit: { x: built.width - 56, y: GROUND_Y },
    goldTime: 58,
    silverTime: 84,
    shuffleTraps: true,
    environments: [
      {
        id: `end_env_${loopIndex}`,
        index: 0,
        world,
        name: `${ENV_WORLD_NAMES[world]} · ${built.subName}`,
        startX: 0,
        endX: built.width,
        spawnX: 32,
        spawnY: GROUND_Y - 18,
        pitX: built.pitX,
        spikeX: built.spikeX,
      },
    ],
    platforms: built.platforms,
    spikes: built.spikes,
    popupSpikes: built.popupSpikes,
    fallingTraps: built.fallingTraps,
    randomTrapZones: built.randomTrapZones,
    jumpMarkers: built.jumpMarkers,
    slideZones: built.slideZones,
    crates: built.crates,
    levers: built.levers,
    gates: built.gates,
    portals: built.portals,
    portalTraps: built.portalTraps,
    crushers: built.crushers,
    enemies: built.enemies,
    collectibles: built.collectibles,
  };
}
