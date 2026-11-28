import {
  ChallengeId,
  HERO_CHARACTERS,
  HeroCharacterId,
  HeroPaletteId,
  Medal,
  POWER_UPS,
  PowerUpId,
  SaveData,
  SettingsData,
  StageRecord,
} from './types';

const STORAGE_KEY = 'one_button_save_v2';

export const DEFAULT_SETTINGS: SettingsData = {
  masterVolume: 0.8,
  musicVolume: 0.55,
  sfxVolume: 0.85,
  screenShake: true,
  reducedFlash: false,
  highContrastPrompt: false,
  practiceSpeed: false,
  haptics: true,
  actionKey: 'Space',
  buttonPosition: 'right',
};

const DEFAULT_UNLOCKED_CHARACTERS: HeroCharacterId[] = ['knight_leo', 'valkyrie_aria'];

export function createDefaultSave(): SaveData {
  return {
    version: 3,
    coins: 0,
    ownedPowerUps: [],
    enabledPowerUps: [],
    unlockedStageIndex: 1,
    stageRecords: {},
    secretButtonsCollected: [],
    chickensFound: [],
    selectedPalette: 'classic',
    selectedCharacter: 'knight_leo',
    unlockedCharacters: [...DEFAULT_UNLOCKED_CHARACTERS],
    endlessBestDistance: 0,
    endlessBestStars: 0,
    challengesCompleted: {
      one_life: false,
      turbo_run: false,
      freeze_limit: false,
    },
    settings: { ...DEFAULT_SETTINGS },
  };
}

const MEDAL_RANK: Record<Medal, number> = {
  none: 0,
  bronze: 1,
  silver: 2,
  gold: 3,
};

export function betterMedal(a: Medal, b: Medal): Medal {
  return MEDAL_RANK[a] >= MEDAL_RANK[b] ? a : b;
}

const VALID_POWERUPS: PowerUpId[] = [
  'vitality_boost',
  'health_regen',
  'reverse_ability',
  'shield_charm',
  'coin_magnet',
  'freeze_plus',
];

const VALID_CHARACTERS: HeroCharacterId[] = [
  'knight_leo',
  'valkyrie_aria',
  'shadow_kael',
  'mage_lyra',
  'paladin_rohan',
  'ranger_zara',
  'queen_pixelia',
  'samurai_kenji',
  'frost_elena',
  'caveman_gronk',
  'slime_king_blop',
  'golem_titan',
  'orc_krush',
  'drake_ignis',
];

export function loadSaveData(): SaveData {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem('one_button_save_v1');
    if (!raw) {
      const initial = createDefaultSave();
      persistSaveData(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const defaults = createDefaultSave();
    const savedUnlocked = Array.isArray(parsed.unlockedCharacters)
      ? parsed.unlockedCharacters.filter((x): x is HeroCharacterId =>
          VALID_CHARACTERS.includes(x as HeroCharacterId)
        )
      : [];
    const unlockedCharacters = Array.from(
      new Set<HeroCharacterId>([...DEFAULT_UNLOCKED_CHARACTERS, ...savedUnlocked])
    );
    const parsedChar = parsed.selectedCharacter as HeroCharacterId | undefined;
    const selectedCharacter: HeroCharacterId =
      parsedChar && unlockedCharacters.includes(parsedChar) ? parsedChar : 'knight_leo';

    const hydrated: SaveData = {
      version: 3,
      coins: typeof parsed.coins === 'number' && parsed.coins >= 0 ? Math.floor(parsed.coins) : 0,
      ownedPowerUps: Array.isArray(parsed.ownedPowerUps)
        ? parsed.ownedPowerUps.filter((x): x is PowerUpId => VALID_POWERUPS.includes(x as PowerUpId))
        : [],
      enabledPowerUps: Array.isArray(parsed.enabledPowerUps)
        ? parsed.enabledPowerUps.filter((x): x is PowerUpId =>
            VALID_POWERUPS.includes(x as PowerUpId)
          )
        : [],
      unlockedStageIndex:
        typeof parsed.unlockedStageIndex === 'number' && parsed.unlockedStageIndex >= 1
          ? Math.min(15, Math.floor(parsed.unlockedStageIndex))
          : 1,
      stageRecords:
        parsed.stageRecords && typeof parsed.stageRecords === 'object'
          ? parsed.stageRecords
          : {},
      secretButtonsCollected: Array.isArray(parsed.secretButtonsCollected)
        ? parsed.secretButtonsCollected.filter((x): x is string => typeof x === 'string')
        : [],
      chickensFound: Array.isArray(parsed.chickensFound)
        ? parsed.chickensFound.filter((x): x is string => typeof x === 'string')
        : [],
      selectedPalette:
        parsed.selectedPalette === 'classic' ||
        parsed.selectedPalette === 'cobalt' ||
        parsed.selectedPalette === 'gold' ||
        parsed.selectedPalette === 'mint'
          ? parsed.selectedPalette
          : 'classic',
      selectedCharacter,
      unlockedCharacters,
      endlessBestDistance:
        typeof parsed.endlessBestDistance === 'number'
          ? Math.max(0, Math.floor(parsed.endlessBestDistance))
          : 0,
      endlessBestStars:
        typeof parsed.endlessBestStars === 'number'
          ? Math.max(0, Math.floor(parsed.endlessBestStars))
          : 0,
      challengesCompleted: {
        one_life: Boolean(parsed.challengesCompleted?.one_life),
        turbo_run: Boolean(parsed.challengesCompleted?.turbo_run),
        freeze_limit: Boolean(parsed.challengesCompleted?.freeze_limit),
      },
      settings: {
        ...defaults.settings,
        ...(parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}),
      },
    };
    persistSaveData(hydrated);
    return hydrated;
  } catch {
    return createDefaultSave();
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSaveData(): SaveData {
  const fresh = createDefaultSave();
  persistSaveData(fresh);
  return fresh;
}

export function addCoinsToSave(save: SaveData, amount: number): SaveData {
  if (amount <= 0) return save;
  const updated: SaveData = { ...save, coins: save.coins + Math.floor(amount) };
  persistSaveData(updated);
  return updated;
}

export function purchasePowerUp(
  save: SaveData,
  id: PowerUpId
): { updated: SaveData; success: boolean } {
  const meta = POWER_UPS.find((p) => p.id === id);
  if (!meta) return { updated: save, success: false };
  if (save.ownedPowerUps.includes(id)) return { updated: save, success: false };
  if (save.coins < meta.cost) return { updated: save, success: false };

  const updated: SaveData = {
    ...save,
    coins: save.coins - meta.cost,
    ownedPowerUps: [...save.ownedPowerUps, id],
    enabledPowerUps: [...save.enabledPowerUps, id],
  };
  persistSaveData(updated);
  return { updated, success: true };
}

export function togglePowerUp(save: SaveData, id: PowerUpId): SaveData {
  if (!save.ownedPowerUps.includes(id)) return save;
  const isEnabled = save.enabledPowerUps.includes(id);
  const enabledPowerUps = isEnabled
    ? save.enabledPowerUps.filter((p) => p !== id)
    : [...save.enabledPowerUps, id];
  const updated: SaveData = { ...save, enabledPowerUps };
  persistSaveData(updated);
  return updated;
}

export function consumePowerUp(save: SaveData, id: PowerUpId): SaveData {
  return consumePowerUps(save, [id]);
}

export function consumePowerUps(save: SaveData, ids: PowerUpId[]): SaveData {
  if (ids.length === 0) return save;
  const idSet = new Set<PowerUpId>(ids);
  const ownedPowerUps = save.ownedPowerUps.filter((p) => !idSet.has(p));
  const enabledPowerUps = save.enabledPowerUps.filter((p) => !idSet.has(p));
  if (
    ownedPowerUps.length === save.ownedPowerUps.length &&
    enabledPowerUps.length === save.enabledPowerUps.length
  ) {
    return save;
  }
  const updated: SaveData = {
    ...save,
    ownedPowerUps,
    enabledPowerUps,
  };
  persistSaveData(updated);
  return updated;
}

export function recordStageClear(
  save: SaveData,
  params: {
    stageId: string;
    stageIndex: number;
    timeSeconds: number;
    stars: number;
    totalStars: number;
    coinsEarned: number;
    secretId?: string;
    secretFound: boolean;
    mistakes: number;
    medal: Medal;
    challengeId?: ChallengeId;
  }
): { updated: SaveData; isNewBestTime: boolean; unlockedNextStage: boolean } {
  const prev: StageRecord | undefined = save.stageRecords[params.stageId];
  const isNewBestTime = prev?.bestTime == null || params.timeSeconds < prev.bestTime;
  const nextRecord: StageRecord = {
    completed: true,
    bestTime: isNewBestTime ? params.timeSeconds : (prev?.bestTime ?? params.timeSeconds),
    bestStars: Math.max(prev?.bestStars ?? 0, params.stars),
    totalStars: params.totalStars,
    secretFound: Boolean(prev?.secretFound || params.secretFound),
    bestMedal: betterMedal(prev?.bestMedal ?? 'none', params.medal),
    fewestMistakes:
      prev?.fewestMistakes == null
        ? params.mistakes
        : Math.min(prev.fewestMistakes, params.mistakes),
  };

  const nextUnlocked = Math.min(15, Math.max(save.unlockedStageIndex, params.stageIndex + 1));
  const unlockedNextStage = nextUnlocked > save.unlockedStageIndex;

  const secretButtons = new Set(save.secretButtonsCollected);
  if (params.secretFound && params.secretId) {
    secretButtons.add(params.secretId);
  }

  const challengesCompleted = { ...save.challengesCompleted };
  if (params.challengeId) {
    challengesCompleted[params.challengeId] = true;
  }

  const updated: SaveData = {
    ...save,
    coins: save.coins + Math.max(0, Math.floor(params.coinsEarned)),
    unlockedStageIndex: nextUnlocked,
    stageRecords: {
      ...save.stageRecords,
      [params.stageId]: nextRecord,
    },
    secretButtonsCollected: Array.from(secretButtons),
    challengesCompleted,
  };
  persistSaveData(updated);
  return { updated, isNewBestTime, unlockedNextStage };
}

export function recordChickenFound(save: SaveData, chickenId: string): SaveData {
  if (save.chickensFound.includes(chickenId)) return save;
  const updated: SaveData = {
    ...save,
    coins: save.coins + 10, // Bonus royal chicken coin gift!
    chickensFound: [...save.chickensFound, chickenId],
  };
  persistSaveData(updated);
  return updated;
}

export function recordEndlessRun(
  save: SaveData,
  distance: number,
  stars: number,
  coinsEarned: number
): { updated: SaveData; isNewBest: boolean } {
  const isNewBest = distance > save.endlessBestDistance;
  const updated: SaveData = {
    ...save,
    coins: save.coins + Math.max(0, Math.floor(coinsEarned)),
    endlessBestDistance: Math.max(save.endlessBestDistance, distance),
    endlessBestStars: Math.max(save.endlessBestStars, stars),
  };
  persistSaveData(updated);
  return { updated, isNewBest };
}

export function updatePalette(save: SaveData, palette: HeroPaletteId): SaveData {
  const updated: SaveData = { ...save, selectedPalette: palette };
  persistSaveData(updated);
  return updated;
}

export function updateCharacter(save: SaveData, characterId: HeroCharacterId): SaveData {
  if (!save.unlockedCharacters.includes(characterId)) return save;
  const updated: SaveData = { ...save, selectedCharacter: characterId };
  persistSaveData(updated);
  return updated;
}

export function purchaseCharacter(
  save: SaveData,
  characterId: HeroCharacterId
): { updated: SaveData; success: boolean } {
  const meta = HERO_CHARACTERS.find((c) => c.id === characterId);
  if (!meta) return { updated: save, success: false };
  if (save.unlockedCharacters.includes(characterId)) {
    const updated = updateCharacter(save, characterId);
    return { updated, success: true };
  }
  if (save.coins < meta.cost) return { updated: save, success: false };

  const updated: SaveData = {
    ...save,
    coins: save.coins - meta.cost,
    unlockedCharacters: [...save.unlockedCharacters, characterId],
    selectedCharacter: characterId,
  };
  persistSaveData(updated);
  return { updated, success: true };
}

export function updateSettings(save: SaveData, patch: Partial<SettingsData>): SaveData {
  const updated: SaveData = {
    ...save,
    settings: { ...save.settings, ...patch },
  };
  persistSaveData(updated);
  return updated;
}
