export type WorldId =
  | 'meadows'
  | 'factory'
  | 'sandstorm'
  | 'glitchgate'
  | 'tower';

export type ActionType =
  | 'JUMP'
  | 'FREEZE'
  | 'PUSH'
  | 'TELEPORT'
  | 'ATTACK'
  | 'COUNTER'
  | 'SLIDE'
  | 'REVERSE'
  | 'FLOURISH';

export type HeroAnimState =
  | 'idle'
  | 'run'
  | 'anticipate'
  | 'jump'
  | 'fall'
  | 'land'
  | 'push'
  | 'freeze'
  | 'teleport'
  | 'attack'
  | 'slide'
  | 'hit'
  | 'victory'
  | 'comicFail';

export type HeroPaletteId = 'classic' | 'cobalt' | 'gold' | 'mint';

export type HeroCharacterId =
  | 'knight_leo'
  | 'valkyrie_aria'
  | 'shadow_kael'
  | 'mage_lyra'
  | 'paladin_rohan'
  | 'ranger_zara'
  | 'queen_pixelia'
  | 'samurai_kenji'
  | 'frost_elena'
  | 'caveman_gronk'
  | 'slime_king_blop'
  | 'golem_titan'
  | 'orc_krush'
  | 'drake_ignis';

export type CharacterGender = 'Male' | 'Female' | 'Queen' | 'Monster';

export type GameMode = 'adventure' | 'time_trial' | 'challenge' | 'endless';

export type ChallengeId = 'one_life' | 'turbo_run' | 'freeze_limit';

export type Medal = 'none' | 'bronze' | 'silver' | 'gold';

export type EnemyKind =
  | 'slime'
  | 'crab'
  | 'pigeon'
  | 'crusher_bot'
  | 'soldier'
  | 'archer'
  | 'fire_dragon'
  | 'ice_dragon'
  | 'storm_dragon'
  | 'shadow_dragon'
  | 'dragon'
  | 'gargoyle'
  | 'goblin'
  | 'wisp'
  | 'boss_eater';

export type SpecialAttackKind =
  | 'flamethrower'
  | 'ice_shards'
  | 'lightning'
  | 'dark_orb'
  | 'spear_rush'
  | 'arrow_shot'
  | 'dive_slam'
  | 'mace_charge'
  | 'wisp_orb'
  | 'boss_orb';

export type PowerUpId =
  | 'vitality_boost'
  | 'health_regen'
  | 'reverse_ability'
  | 'shield_charm'
  | 'coin_magnet'
  | 'freeze_plus';

export interface PowerUpMeta {
  id: PowerUpId;
  name: string;
  cost: number;
  shortTag: string;
  usageType: 'single_run';
  description: string;
  accent: string;
}

export const POWER_UPS: PowerUpMeta[] = [
  {
    id: 'vitality_boost',
    name: 'Titan Heart',
    cost: 40,
    shortTag: '+75 MAX HP · 1 GAME',
    usageType: 'single_run',
    description: 'Boosts Hero Combat Health by +75 HP when ON for 1 game. Turn OFF to save; repurchase after playing.',
    accent: '#ef4444',
  },
  {
    id: 'health_regen',
    name: 'Healing Elixir',
    cost: 55,
    shortTag: 'HP RESTORE · 1 GAME',
    usageType: 'single_run',
    description: 'Restores +35 HP per kill & heals steadily when ON for 1 game. Turn OFF to save; repurchase after playing.',
    accent: '#22c55e',
  },
  {
    id: 'reverse_ability',
    name: 'Reverse Ability',
    cost: 35,
    shortTag: 'HUD BTN · 1 GAME',
    usageType: 'single_run',
    description: 'Adds in-game Reverse button & Shift/Left key for 1 game. Repurchase after use; unused stays saved.',
    accent: '#2dd4bf',
  },
  {
    id: 'shield_charm',
    name: 'Royal Shield',
    cost: 50,
    shortTag: 'TRAPS + 12s REGEN',
    usageType: 'single_run',
    description: 'Blocks traps, pits & monster hits, and regenerates every 12s for 1 game. Repurchase after use.',
    accent: '#facc15',
  },
  {
    id: 'coin_magnet',
    name: 'Coin Magnet',
    cost: 65,
    shortTag: 'AUTO LOOT · 1 GAME',
    usageType: 'single_run',
    description: 'Pulls nearby coins & stars for 1 full game. Repurchase after use; turn OFF to save.',
    accent: '#f97316',
  },
  {
    id: 'freeze_plus',
    name: 'Chrono Crystal',
    cost: 80,
    shortTag: '4.2s FREEZE · 1 GAME',
    usageType: 'single_run',
    description: 'Extends every Time Freeze to 4.2s for 1 full game. Repurchase after use; turn OFF to save.',
    accent: '#38bdf8',
  },
];

export interface ContextCandidate {
  id: string;
  actionType: ActionType;
  priority: number;
  distance: number;
  promptText: string;
  targetId?: string;
  targetX?: number;
  targetY?: number;
}

export interface PlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'solid' | 'bridge' | 'ice' | 'moving' | 'low_ceiling' | 'secret_wall' | 'crumble';
  moveAxis?: 'x' | 'y';
  moveRange?: number;
  moveSpeed?: number;
  phase?: number;
  crumbleDelay?: number;
}

export interface SpikeDef {
  id: string;
  x: number;
  y: number;
  w: number;
  autoJumpHint?: boolean;
}

export interface PopupSpikeDef {
  id: string;
  x: number;
  y: number;
  w: number;
  triggerRange?: number;
  randomChance?: number;
}

export interface FallingTrapDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  floorY?: number;
  triggerRange?: number;
  randomChance?: number;
}

export interface RandomTrapZoneDef {
  minX: number;
  maxX: number;
  floorY: number;
  count?: number;
}

export interface JumpMarkerDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  boost?: number;
}

export interface SlideZoneDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CrateDef {
  id: string;
  x: number;
  y: number;
  pushDistance: number;
  switchX?: number;
  linkedGateId?: string;
  decoy?: boolean;
}

export interface LeverDef {
  id: string;
  x: number;
  y: number;
  linkedGateId: string;
  decoy?: boolean;
}

export interface GateDef {
  id: string;
  x: number;
  y: number;
  h: number;
  startsOpen?: boolean;
}

export interface PortalDef {
  id: string;
  x: number;
  y: number;
  destX: number;
  destY: number;
  color?: 'magenta' | 'cyan' | 'gold' | 'crimson';
  decoy?: boolean;
  isZonePortal?: boolean;
  targetEnvIndex?: number;
}

export interface PortalTrapDef {
  id: string;
  x: number;
  y: number;
  randomChance?: number;
}

export interface EnvironmentZoneDef {
  id: string;
  index: number;
  world: WorldId;
  name: string;
  startX: number;
  endX: number;
  spawnX: number;
  spawnY: number;
  pitX?: number;
  spikeX?: number;
}

export interface CrusherDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  mode: 'stomp' | 'rolling' | 'pendulum';
  minPos: number;
  maxPos: number;
  speed: number;
  phase?: number;
  freezeRange?: number;
}

export interface EnemyDef {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  patrolMinX?: number;
  patrolMaxX?: number;
  hp?: number;
  isBoss?: boolean;
  bossName?: string;
  specialAttack?: SpecialAttackKind;
  portalB?: { x: number; y: number };
}

export interface CollectibleDef {
  id: string;
  kind: 'star' | 'secret_button' | 'heart' | 'coin';
  x: number;
  y: number;
}

export interface ChickenNpcDef {
  id: string;
  x: number;
  y: number;
  quip: string;
}

export interface SignDef {
  id: string;
  x: number;
  y: number;
  text: string;
}

export interface TurnPadDef {
  id: string;
  x: number;
  y: number;
  dir: 1 | -1;
}

export interface StageDefinition {
  id: string;
  index: number; // 1..15
  world: WorldId;
  worldCode: string;
  name: string;
  subtitle: string;
  storyChapter: string;
  storySpeaker: string;
  storyLine: string;
  mechanicTag: string;
  width: number;
  height: number;
  heroSpeed: number;
  spawn: { x: number; y: number };
  exit: { x: number; y: number; requiresBossDefeat?: boolean; hasQueen?: boolean };
  bossArenaStartX?: number;
  goldTime: number;
  silverTime: number;
  chaseBoulder?: boolean;
  isBossStage?: boolean;
  isSecretStage?: boolean;
  shuffleTraps?: boolean;
  platforms: PlatformDef[];
  spikes: SpikeDef[];
  popupSpikes?: PopupSpikeDef[];
  fallingTraps?: FallingTrapDef[];
  randomTrapZones?: RandomTrapZoneDef[];
  jumpMarkers: JumpMarkerDef[];
  slideZones?: SlideZoneDef[];
  crates: CrateDef[];
  levers: LeverDef[];
  gates: GateDef[];
  portals: PortalDef[];
  portalTraps?: PortalTrapDef[];
  environments?: EnvironmentZoneDef[];
  crushers: CrusherDef[];
  enemies: EnemyDef[];
  collectibles: CollectibleDef[];
  chickens?: ChickenNpcDef[];
  signs?: SignDef[];
  turnPads?: TurnPadDef[];
}

export interface SettingsData {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  screenShake: boolean;
  reducedFlash: boolean;
  highContrastPrompt: boolean;
  practiceSpeed: boolean;
  haptics: boolean;
  actionKey: string;
  buttonPosition: 'right' | 'left' | 'center';
}

export interface StageRecord {
  completed: boolean;
  bestTime: number | null;
  bestStars: number;
  totalStars: number;
  secretFound: boolean;
  bestMedal: Medal;
  fewestMistakes: number | null;
}

export interface SaveData {
  version: number;
  coins: number;
  ownedPowerUps: PowerUpId[];
  enabledPowerUps: PowerUpId[];
  unlockedStageIndex: number;
  stageRecords: Record<string, StageRecord>;
  secretButtonsCollected: string[];
  chickensFound: string[];
  selectedPalette: HeroPaletteId;
  selectedCharacter: HeroCharacterId;
  unlockedCharacters: HeroCharacterId[];
  endlessBestDistance: number;
  endlessBestStars: number;
  challengesCompleted: Record<ChallengeId, boolean>;
  settings: SettingsData;
}

export interface StageResult {
  stageId: string;
  stageIndex: number;
  stageName: string;
  worldCode: string;
  storyChapter: string;
  mode: GameMode;
  challengeId?: ChallengeId;
  timeSeconds: number;
  starsCollected: number;
  totalStars: number;
  coinsCollected: number;
  bonusCoins: number;
  secretCollected: boolean;
  mistakes: number;
  medal: Medal;
  isNewBestTime: boolean;
  unlockedNextStage: boolean;
  queenRescued?: boolean;
  endlessDistance?: number;
  isNewEndlessBest?: boolean;
}

export interface HudSnapshot {
  stageId: string;
  world: WorldId;
  worldCode: string;
  stageName: string;
  envIndex: number;
  envTotal: number;
  envName: string;
  hp: number;
  maxHp: number;
  combatHp: number;
  maxCombatHp: number;
  inCombat: boolean;
  hasShield: boolean;
  shieldEquipped: boolean;
  shieldRegenLeft: number;
  stars: number;
  totalStars: number;
  stageCoins: number;
  secretFound: boolean;
  elapsed: number;
  mistakes: number;
  progress: number;
  activeAction: ActionType;
  promptText: string;
  actionReady: boolean;
  cooldownRatio: number;
  heroFacing: 1 | -1;
  reverseReady: boolean;
  reverseUnlocked: boolean;
  freezeTimeLeft: number;
  freezeIsChrono: boolean;
  freezesRemaining: number | null;
  usedPowerUpsThisRun: PowerUpId[];
  bossHp: number | null;
  bossMaxHp: number | null;
  bossName: string | null;
  bannerText: string | null;
  endlessDistance: number;
  mode: GameMode;
  challengeId?: ChallengeId;
}

export interface PaletteOption {
  id: HeroPaletteId;
  name: string;
  unlockRequirement: number;
  primary: string;
  accent: string;
  tunic: string;
  description: string;
}

export const HERO_PALETTES: PaletteOption[] = [
  {
    id: 'classic',
    name: 'Red Button Hero',
    unlockRequirement: 0,
    primary: '#ef4444',
    accent: '#facc15',
    tunic: '#2563eb',
    description: 'Royal rescuer of Queen Pixelia.',
  },
  {
    id: 'cobalt',
    name: 'Frost Striker',
    unlockRequirement: 2,
    primary: '#38bdf8',
    accent: '#e0f2fe',
    tunic: '#1d4ed8',
    description: 'Unlocked with 2 Secret Button Tokens.',
  },
  {
    id: 'mint',
    name: 'Glitch Runner',
    unlockRequirement: 4,
    primary: '#34d399',
    accent: '#f472b6',
    tunic: '#4c1d95',
    description: 'Unlocked with 4 Secret Button Tokens.',
  },
  {
    id: 'gold',
    name: 'Button Master',
    unlockRequirement: 6,
    primary: '#fbbf24',
    accent: '#fef08a',
    tunic: '#7c2d12',
    description: 'Unlocked with 6 Secret Button Tokens.',
  },
];

export interface HeroCharacterOption {
  id: HeroCharacterId;
  name: string;
  gender: CharacterGender;
  role: string;
  cost: number;
  abilityName: string;
  abilitySummary: string;
  description: string;
  accent: string;
}

export const HERO_CHARACTERS: HeroCharacterOption[] = [
  {
    id: 'knight_leo',
    name: 'Sir Leo',
    gender: 'Male',
    role: 'Royal Knight',
    cost: 0,
    abilityName: 'Iron Vitality',
    abilitySummary: '+30 Max Combat HP & heavier sword pushback',
    description: 'Balanced royal rescuer with tough armor and bold sword strikes.',
    accent: '#ef4444',
  },
  {
    id: 'valkyrie_aria',
    name: 'Aria',
    gender: 'Female',
    role: 'Sky Valkyrie',
    cost: 0,
    abilityName: 'Sky Strider',
    abilitySummary: '+12% Higher Jump & -50% Portal Air-Fall damage',
    description: 'Swift winged heroine who clears traps and softens mid-air drops.',
    accent: '#f59e0b',
  },
  {
    id: 'shadow_kael',
    name: 'Kael',
    gender: 'Male',
    role: 'Shadow Shinobi',
    cost: 550,
    abilityName: 'Shadow Reflex',
    abilitySummary: '+1 Bonus Attack/Counter DMG & faster cooldown',
    description: 'Masked blade master who cuts down castle soldiers at rapid speed.',
    accent: '#38bdf8',
  },
  {
    id: 'mage_lyra',
    name: 'Lyra',
    gender: 'Female',
    role: 'Chrono Mage',
    cost: 650,
    abilityName: 'Chrono Magic',
    abilitySummary: '+1.2s Time Freeze & restores +15 HP on Freeze',
    description: 'Starlight sorceress who bends time and mends wounds mid-battle.',
    accent: '#c084fc',
  },
  {
    id: 'paladin_rohan',
    name: 'Rohan',
    gender: 'Male',
    role: 'Dragon Paladin',
    cost: 800,
    abilityName: 'Dragon Slayer',
    abilitySummary: '2x Damage vs Dragons/Bosses & -25% DMG taken',
    description: 'Armored royal champion forged to duel elemental dragons and bosses.',
    accent: '#eab308',
  },
  {
    id: 'ranger_zara',
    name: 'Zara',
    gender: 'Female',
    role: 'Fortune Ranger',
    cost: 950,
    abilityName: 'Fortune Dash',
    abilitySummary: '+50% Gold Coins, +8% Run Speed & Coin Magnet',
    description: 'Agile treasure hunter who pulls nearby coins and sprints past traps.',
    accent: '#22c55e',
  },
  {
    id: 'queen_pixelia',
    name: 'Queen Pixelia',
    gender: 'Queen',
    role: 'Royal Sovereign',
    cost: 1200,
    abilityName: 'Royal Grace',
    abilitySummary: '+40 Max HP, +25 HP heal per kill & +25% bonus coins',
    description: 'Crowned ruler of Pixelia wielding a radiant Star Scepter in battle.',
    accent: '#f472b6',
  },
  {
    id: 'samurai_kenji',
    name: 'Kenji',
    gender: 'Male',
    role: 'Flame Samurai',
    cost: 700,
    abilityName: 'Blade Tempest',
    abilitySummary: '+1 Attack/Counter DMG & faster action cooldown',
    description: 'Horned kabuto warrior armed with a blazing castle katana.',
    accent: '#fb923c',
  },
  {
    id: 'frost_elena',
    name: 'Elena',
    gender: 'Female',
    role: 'Frost Empress',
    cost: 850,
    abilityName: 'Glacial Aura',
    abilitySummary: '+1.5s Time Freeze & -20% enemy damage taken',
    description: 'Crystal-staff ice heroine who chills traps and weakens incoming hits.',
    accent: '#67e8f9',
  },
  {
    id: 'caveman_gronk',
    name: 'Gronk',
    gender: 'Monster',
    role: 'Caveman Brute',
    cost: 600,
    abilityName: 'Stone-Age Smash',
    abilitySummary: '+50 Max HP, heavy hammer push & 2x DMG vs Soldiers/Goblins/Slimes',
    description: 'Hulking prehistoric brute swinging a massive wooden hammer in hand.',
    accent: '#d97706',
  },
  {
    id: 'slime_king_blop',
    name: 'King Blop',
    gender: 'Monster',
    role: 'Royal Slime',
    cost: 750,
    abilityName: 'Jelly Bounce',
    abilitySummary: '+16% Higher Jump, 0 Air-Fall DMG & 3.5 HP/s auto-regen',
    description: 'Crowned bouncy jelly monster who leaps sky-high and mends itself.',
    accent: '#34d399',
  },
  {
    id: 'golem_titan',
    name: 'Crag',
    gender: 'Monster',
    role: 'Stone Golem',
    cost: 1050,
    abilityName: 'Granite Armor',
    abilitySummary: '+90 Max Combat HP & -35% all combat & fall damage taken',
    description: 'Colossal rune-carved stone monster with unstoppable boulder fists.',
    accent: '#38bdf8',
  },
  {
    id: 'orc_krush',
    name: 'Krush',
    gender: 'Monster',
    role: 'Orc Warlord',
    cost: 1150,
    abilityName: 'Berserker Rage',
    abilitySummary: '+2 Boss Counter DMG, +40 Max HP & +20 HP on Counter/Kill',
    description: 'Tusked warlord brute carrying a spiked iron war-mace into battle.',
    accent: '#84cc16',
  },
  {
    id: 'drake_ignis',
    name: 'Ignis',
    gender: 'Monster',
    role: 'Dragonkin Brute',
    cost: 1350,
    abilityName: 'Dragon Fury',
    abilitySummary: '2x Attack DMG to all foes & immune to Fire & Air-Fall damage',
    description: 'Winged crimson dragon-body hero breathing fire against castle bosses.',
    accent: '#f43f5e',
  },
];

export interface WorldMeta {
  id: WorldId;
  number: number;
  name: string;
  themeColor: string;
  accentColor: string;
  description: string;
}

export const WORLDS: WorldMeta[] = [
  {
    id: 'meadows',
    number: 1,
    name: 'Castle Courtyard',
    themeColor: '#22c55e',
    accentColor: '#38bdf8',
    description: 'Act I: Breach the Castle Guards, Archers & Courtyard Bosses!',
  },
  {
    id: 'factory',
    number: 2,
    name: 'Frozen Dungeons',
    themeColor: '#38bdf8',
    accentColor: '#818cf8',
    description: 'Act II: Survive Frost Wyrms, Dungeon Soldiers & Ambush Traps.',
  },
  {
    id: 'sandstorm',
    number: 3,
    name: 'Dragon Ramparts',
    themeColor: '#f59e0b',
    accentColor: '#fb7185',
    description: 'Act III: Face Flamethrower Fire Dragons & Storm Drakes.',
  },
  {
    id: 'glitchgate',
    number: 4,
    name: 'Cursed Rift Halls',
    themeColor: '#c084fc',
    accentColor: '#22d3ee',
    description: 'Act IV: Outsmart Shadow Dragons, Vanishing Floors & Lightning.',
  },
  {
    id: 'tower',
    number: 5,
    name: 'Button Master Tower',
    themeColor: '#eab308',
    accentColor: '#ef4444',
    description: 'Act V: Defeat the Royal Commanders, Elder Dragons & Button Eater!',
  },
];
