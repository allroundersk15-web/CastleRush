import React, { useEffect, useRef, useState } from 'react';
import { drawHero } from '../game/sprites';
import { STAGES } from '../game/stages';
import {
  ChallengeId,
  GameMode,
  HERO_CHARACTERS,
  HERO_PALETTES,
  HeroCharacterId,
  HeroPaletteId,
  POWER_UPS,
  PowerUpId,
  SaveData,
  SettingsData,
  StageDefinition,
  StageResult,
  WORLDS,
  WorldId,
} from '../game/types';
import {
  PixelButtonTokenIcon,
  PixelCoinIcon,
  PixelCrownIcon,
  PixelFullscreenIcon,
  PixelHeartIcon,
  PixelMedalIcon,
  PixelPotionIcon,
  PixelReverseIcon,
  PixelShieldIcon,
  PixelStarIcon,
} from './PixelIcons';

function formatTime(sec: number | null): string {
  if (sec === null) return '--:--.-';
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  const s = Math.floor(r);
  const t = Math.floor((r - s) * 10);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${t}`;
}

export function formatKeyCode(code: string): string {
  if (code === 'Space') return 'SPACE';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  return code.toUpperCase();
}

// ============================================================================
// 0A. POWER-UP ABILITY SHOP MODAL (Buy Reverse Ability & Royal Power-Ups!)
// ============================================================================
interface PowerUpShopModalProps {
  save: SaveData;
  usedInCurrentRun?: PowerUpId[];
  onBuy: (id: PowerUpId) => void;
  onToggle: (id: PowerUpId) => void;
  onClose: () => void;
}

export const PowerUpShopModal: React.FC<PowerUpShopModalProps> = ({
  save,
  usedInCurrentRun = [],
  onBuy,
  onToggle,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-5">
      <div className="pixel-panel-gold w-full max-w-xl max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-2 border-[#3a4b73]">
          <div className="flex items-center gap-2.5">
            <PixelCoinIcon className="w-5 h-5 shrink-0" />
            <h2 className="font-pixel text-base sm:text-lg text-amber-300 whitespace-nowrap">
              Power-Up Shop
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-mono-ui text-sm font-bold text-amber-300">
              <PixelCoinIcon className="w-4 h-4" />
              {save.coins} Coins
            </span>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn px-3 py-1 text-xs font-pixel text-slate-200 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>

        {/* Shop List */}
        <div className="p-4 overflow-y-auto pixel-scroll flex flex-col gap-3">
          <p className="text-xs font-mono-ui text-slate-300">
            Active power-ups work for 1 full game once used, then require repurchase. Toggle SAVED: OFF to keep them for later!
          </p>

          {POWER_UPS.map((item) => {
            const owned = save.ownedPowerUps.includes(item.id);
            const enabled = save.enabledPowerUps.includes(item.id);
            const usedNow = usedInCurrentRun.includes(item.id);
            const canAfford = save.coins >= item.cost;

            return (
              <div
                key={item.id}
                className="bg-[#141d36] border-2 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  borderColor: owned
                    ? enabled
                      ? item.accent
                      : '#475569'
                    : canAfford
                      ? '#facc15'
                      : '#2a395e',
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Pixel Icon Box */}
                  <div
                    className="w-11 h-11 shrink-0 border-2 flex items-center justify-center bg-[#0c1324]"
                    style={{ borderColor: item.accent, color: item.accent }}
                    aria-hidden="true"
                  >
                    {item.id === 'vitality_boost' && <PixelHeartIcon filled className="w-6 h-6" />}
                    {item.id === 'health_regen' && <PixelPotionIcon className="w-6 h-6" />}
                    {item.id === 'reverse_ability' && <PixelReverseIcon className="w-6 h-6" />}
                    {item.id === 'shield_charm' && <PixelShieldIcon className="w-6 h-6" />}
                    {item.id === 'coin_magnet' && <PixelCoinIcon className="w-6 h-6" />}
                    {item.id === 'freeze_plus' && <PixelStarIcon filled className="w-6 h-6" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-pixel text-sm text-white">{item.name}</h3>
                      <span
                        className="font-mono-ui text-[11px] font-bold"
                        style={{ color: item.accent }}
                      >
                        · {item.shortTag}
                      </span>
                    </div>
                    <p className="text-xs font-mono-ui text-slate-300 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-end justify-end shrink-0">
                  {owned ? (
                    usedNow ? (
                      <span className="px-3 py-2 font-pixel text-[11px] border-2 border-amber-300 bg-amber-950/70 text-amber-200 whitespace-nowrap">
                        USED THIS GAME
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onToggle(item.id)}
                        className={`px-3.5 py-2 font-pixel text-xs border-2 whitespace-nowrap cursor-pointer ${
                          enabled
                            ? 'bg-emerald-600 border-emerald-200 text-white'
                            : 'bg-[#0e1529] border-slate-500 text-slate-300'
                        }`}
                      >
                        {enabled ? 'READY: ON' : 'SAVED: OFF'}
                      </button>
                    )
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuy(item.id)}
                      className={`px-3.5 py-2 font-pixel text-xs flex items-center gap-1.5 whitespace-nowrap ${
                        canAfford
                          ? 'pixel-btn-gold text-slate-950 font-bold cursor-pointer'
                          : 'bg-[#0e1529] border-2 border-[#2a395e] text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <PixelCoinIcon className="w-3.5 h-3.5" />
                      <span>BUY {item.cost}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 0B. STORY CHAPTER INTRO MODAL (16-Bit RPG Royal Rescue Story Beat)
// ============================================================================
interface StoryIntroModalProps {
  stage: StageDefinition;
  onStart: () => void;
}

export const StoryIntroModal: React.FC<StoryIntroModalProps> = ({ stage, onStart }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  return (
    <div
      className="fixed inset-0 z-40 bg-black/72 flex items-center justify-center p-4"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        e.preventDefault();
        onStart();
      }}
    >
      <div className="pixel-panel-gold w-full max-w-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 border-b-2 border-[#2a395e] pb-2.5">
          <div className="flex items-center gap-2">
            <PixelCrownIcon className="w-5 h-5 shrink-0" />
            <span className="font-pixel text-xs sm:text-sm text-amber-300">
              {stage.storyChapter}
            </span>
          </div>
          <span className="font-mono-ui text-xs text-sky-300 whitespace-nowrap">
            {stage.worldCode} · {stage.name}
          </span>
        </div>

        {/* 16-bit RPG Dialogue Box */}
        <div className="bg-[#0d1324] border-2 border-[#3a4b73] p-3.5 flex flex-col gap-1.5">
          <span className="font-pixel text-xs text-amber-400 uppercase tracking-wide">
            {stage.storySpeaker}
          </span>
          <p className="font-mono-ui text-xs sm:text-sm text-slate-100 leading-relaxed">
            {stage.storyLine}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 text-[11px] font-mono-ui text-slate-300">
          <span>Hazards: {stage.mechanicTag}</span>
          {stage.shuffleTraps && <span className="text-red-300">Surprise Traps Active</span>}
        </div>

        <button
          type="button"
          onClick={onStart}
          className="pixel-btn-red py-3 px-4 font-pixel text-sm font-bold text-white cursor-pointer"
        >
          Begin Chapter (Tap / Space)
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 1. STAGE SELECT MODAL (5 Castle Acts · 15 Story Chapters + Time Trial Switch)
// ============================================================================
interface StageSelectModalProps {
  save: SaveData;
  initialMode?: GameMode;
  onSelectStage: (stage: StageDefinition, mode: GameMode) => void;
  onClose: () => void;
}

export const StageSelectModal: React.FC<StageSelectModalProps> = ({
  save,
  initialMode = 'adventure',
  onSelectStage,
  onClose,
}) => {
  const [selectedWorld, setSelectedWorld] = useState<WorldId>('meadows');
  const [playMode, setPlayMode] = useState<'adventure' | 'time_trial'>(
    initialMode === 'time_trial' ? 'time_trial' : 'adventure'
  );

  const worldMeta = WORLDS.find((w) => w.id === selectedWorld) ?? WORLDS[0];
  const worldStages = STAGES.filter((s) => s.world === selectedWorld);

  return (
    <div className="fixed inset-0 z-50 bg-black/78 flex items-center justify-center p-3 sm:p-5">
      <div className="pixel-panel w-full max-w-2xl max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-2 border-[#2a395e]">
          <h2 className="font-pixel text-base sm:text-lg text-amber-300 whitespace-nowrap">
            Story Chapters
          </h2>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#0b1020] border-2 border-[#2a395e] p-0.5">
              <button
                type="button"
                onClick={() => setPlayMode('adventure')}
                className={`px-2.5 py-1 text-xs font-pixel whitespace-nowrap cursor-pointer ${
                  playMode === 'adventure' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                Story
              </button>
              <button
                type="button"
                onClick={() => setPlayMode('time_trial')}
                className={`px-2.5 py-1 text-xs font-pixel whitespace-nowrap cursor-pointer ${
                  playMode === 'time_trial' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                Time Trial
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="pixel-btn px-3 py-1 text-xs font-pixel text-slate-200 cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>

        {/* World Tabs */}
        <div className="flex overflow-x-auto gap-1.5 px-4 pt-3 pb-2 border-b border-[#243254]">
          {WORLDS.map((w) => {
            const active = w.id === selectedWorld;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setSelectedWorld(w.id)}
                className={`px-3 py-1.5 font-pixel text-xs whitespace-nowrap shrink-0 border-2 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#27355d] border-amber-400 text-amber-200'
                    : 'bg-[#0e1529] border-[#2a395e] text-slate-300 hover:border-slate-500'
                }`}
              >
                Act {w.number} · {w.name.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* World Subtitle + Stage List */}
        <div className="p-4 overflow-y-auto pixel-scroll flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="font-pixel text-sm sm:text-base text-white">
              Act {worldMeta.number}: {worldMeta.name}
            </h3>
            <span className="text-xs font-mono-ui text-slate-300">
              {worldMeta.description}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {worldStages.map((st) => {
              const rec = save.stageRecords[st.id];
              const unlocked = st.index <= save.unlockedStageIndex || Boolean(rec?.completed);
              const totalStars = st.collectibles.filter((c) => c.kind === 'star').length;
              const hasSecret = st.collectibles.some((c) => c.kind === 'secret_button');

              return (
                <button
                  key={st.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectStage(st, playMode)}
                  className={`text-left p-3 border-2 flex flex-col justify-between gap-2.5 transition-transform ${
                    unlocked
                      ? 'bg-[#1a2442] border-[#435a8f] hover:border-amber-400 hover:-translate-y-0.5 cursor-pointer'
                      : 'bg-[#0f162a] border-[#25314d] opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-pixel text-[11px] text-amber-300">
                        Ch.{st.index} · {st.worldCode}
                      </span>
                      <PixelMedalIcon medal={rec?.bestMedal ?? 'none'} className="w-4 h-5" />
                    </div>
                    <div className="font-pixel text-sm text-white leading-snug mb-1">
                      {st.name}
                    </div>
                    <div className="text-[11px] font-mono-ui text-sky-300">
                      {unlocked ? st.mechanicTag : 'Complete previous chapter'}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono-ui text-slate-300 pt-2 border-t border-[#2a395e]">
                    <span className="flex items-center gap-1">
                      <PixelStarIcon filled={(rec?.bestStars ?? 0) > 0} className="w-3.5 h-3.5" />
                      {rec?.bestStars ?? 0}/{totalStars}
                      {hasSecret && (
                        <PixelButtonTokenIcon
                          found={Boolean(rec?.secretFound)}
                          className="w-3.5 h-3.5 ml-1"
                        />
                      )}
                    </span>
                    <span>{formatTime(rec?.bestTime ?? null)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. GAME MODES MODAL (Time Trial, Challenge Rooms, Endless Remix)
// ============================================================================
interface GameModesModalProps {
  save: SaveData;
  onStartTimeTrial: () => void;
  onStartChallenge: (challengeId: ChallengeId) => void;
  onStartEndless: () => void;
  onClose: () => void;
}

const CHALLENGES: {
  id: ChallengeId;
  title: string;
  stageLabel: string;
  desc: string;
}[] = [
  {
    id: 'one_life',
    title: 'One-Life Mastery',
    stageLabel: 'W3-2 Dragon Chasm',
    desc: '1 Heart only. Outrun the castle boulder and dragons without a slip.',
  },
  {
    id: 'turbo_run',
    title: 'Turbo 1.2x Gauntlet',
    stageLabel: 'W5-1 Royal Ascent',
    desc: 'All actions at 120% speed through crumbling bridges and popup spikes.',
  },
  {
    id: 'freeze_limit',
    title: '3-Freeze Limit',
    stageLabel: 'W2-1 Frozen Dungeon',
    desc: 'Cross the icy dungeon crushers using at most 3 Time Freezes.',
  },
];

export const GameModesModal: React.FC<GameModesModalProps> = ({
  save,
  onStartTimeTrial,
  onStartChallenge,
  onStartEndless,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/78 flex items-center justify-center p-3 sm:p-5">
      <div className="pixel-panel w-full max-w-xl max-h-[90dvh] flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b-2 border-[#2a395e]">
          <h2 className="font-pixel text-base sm:text-lg text-amber-300">Game Modes</h2>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-3 py-1 text-xs font-pixel text-slate-200 cursor-pointer"
          >
            Back
          </button>
        </div>

        <div className="p-4 overflow-y-auto pixel-scroll flex flex-col gap-4">
          {/* Endless Remix */}
          <div className="bg-[#1a2442] border-2 border-amber-400/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-pixel text-sm sm:text-base text-amber-300 mb-1">
                Endless Remix (Random Shuffle)
              </h3>
              <p className="text-xs font-mono-ui text-slate-200 mb-1.5">
                Randomly shuffled castle traps, popup spikes, vanishing floors, dragons, and coin vaults!
              </p>
              <div className="text-xs font-mono-ui text-slate-300">
                Best Distance: <span className="text-white font-semibold">{save.endlessBestDistance}m</span>
                {' · '}
                Best Stars: <span className="text-amber-300 font-semibold">{save.endlessBestStars}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartEndless}
              className="pixel-btn-gold px-4 py-2.5 font-pixel text-xs text-slate-950 font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Play Endless
            </button>
          </div>

          {/* Time Trial */}
          <div className="bg-[#18213d] border-2 border-[#3c4f7a] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-pixel text-sm sm:text-base text-sky-300 mb-1">Time Trial</h3>
              <p className="text-xs font-mono-ui text-slate-300">
                Replay any unlocked chapter to shatter your best time and farm bonus medal coins.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartTimeTrial}
              className="pixel-btn px-4 py-2.5 font-pixel text-xs text-sky-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pick Chapter
            </button>
          </div>

          {/* Challenge Rooms */}
          <div>
            <h3 className="font-pixel text-xs sm:text-sm text-slate-200 mb-2">Challenge Rooms</h3>
            <div className="flex flex-col gap-2">
              {CHALLENGES.map((ch) => {
                const done = save.challengesCompleted[ch.id];
                return (
                  <div
                    key={ch.id}
                    className="bg-[#131b32] border-2 border-[#2c3c63] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <span className="font-pixel text-white">{ch.title}</span>
                        <span className="font-mono-ui text-slate-400">· {ch.stageLabel}</span>
                        {done && <span className="font-pixel text-[11px] text-emerald-400">CLEARED</span>}
                      </div>
                      <p className="text-xs font-mono-ui text-slate-300 mt-1">{ch.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onStartChallenge(ch.id)}
                      className="pixel-btn px-3.5 py-2 font-pixel text-xs text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Attempt
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. HERO SKINS MODAL (CHARACTERS + HERO COLORS SUBPARTS)
// ============================================================================
interface HeroSpritePreviewProps {
  paletteId: HeroPaletteId;
  characterId: HeroCharacterId;
  animated?: boolean;
}

const HeroSpritePreview: React.FC<HeroSpritePreviewProps> = ({
  paletteId,
  characterId,
  animated = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 40;
    canvas.height = 40;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const renderFrame = (now: number) => {
      const t = animated ? now / 1000 : 0.25;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 40, 40);
      // Subtle floor shadow
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(11, 33, 18, 3);
      drawHero(ctx, 12, 16, 1, animated ? 'run' : 'idle', paletteId, t, 0, 1, 1, characterId);
      if (animated) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    };
    raf = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(raf);
  }, [paletteId, characterId, animated]);

  return (
    <canvas
      ref={canvasRef}
      width={40}
      height={40}
      className="w-12 h-12 pixelated shrink-0 bg-[#0c1327] border-2 border-[#2a3b66]"
    />
  );
};

interface SkinsModalProps {
  save: SaveData;
  onSelectPalette: (palette: HeroPaletteId) => void;
  onSelectCharacter: (character: HeroCharacterId) => void;
  onBuyCharacter: (character: HeroCharacterId) => void;
  onClose: () => void;
}

export const SkinsModal: React.FC<SkinsModalProps> = ({
  save,
  onSelectPalette,
  onSelectCharacter,
  onBuyCharacter,
  onClose,
}) => {
  const [subTab, setSubTab] = useState<'characters' | 'colors'>('characters');
  const [genderFilter, setGenderFilter] = useState<'all' | 'Male' | 'Female' | 'Queen' | 'Monster'>('all');
  const tokenCount = save.secretButtonsCollected.length;

  const filteredCharacters = HERO_CHARACTERS.filter((ch) => {
    if (genderFilter === 'all') return true;
    if (genderFilter === 'Female') return ch.gender === 'Female' || ch.gender === 'Queen';
    return ch.gender === genderFilter;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/78 flex items-center justify-center p-3 sm:p-5">
      <div className="pixel-panel w-full max-w-2xl max-h-[90dvh] flex flex-col">
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b-2 border-[#2a395e]">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="font-pixel text-base sm:text-lg text-emerald-300 truncate">
              Hero Skins
            </h2>
            <span className="flex items-center gap-1 font-pixel text-xs text-amber-300 shrink-0">
              <PixelCoinIcon className="w-4 h-4" />
              {save.coins}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-3 py-1 text-xs font-pixel text-slate-200 cursor-pointer shrink-0"
          >
            Back
          </button>
        </div>

        {/* Subpart Tabs: Characters | Hero Colors */}
        <div className="grid grid-cols-2 border-b-2 border-[#2a395e] bg-[#0e162c]">
          <button
            type="button"
            onClick={() => setSubTab('characters')}
            className={`py-2.5 text-xs sm:text-sm font-pixel cursor-pointer border-r border-[#2a395e] transition-colors ${
              subTab === 'characters'
                ? 'bg-[#1d315d] text-amber-300 border-b-2 border-b-amber-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Characters ({save.unlockedCharacters.length}/{HERO_CHARACTERS.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('colors')}
            className={`py-2.5 text-xs sm:text-sm font-pixel cursor-pointer transition-colors ${
              subTab === 'colors'
                ? 'bg-[#1d315d] text-emerald-300 border-b-2 border-b-emerald-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hero Colors ({HERO_PALETTES.filter((p) => tokenCount >= p.unlockRequirement).length}/
            {HERO_PALETTES.length})
          </button>
        </div>

        <div className="p-4 overflow-y-auto pixel-scroll flex flex-col gap-3">
          {subTab === 'characters' ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#243254]">
                <span className="text-[11px] font-mono-ui text-slate-300">
                  Heroes, Queen Pixelia &amp; Monster-Body Brutes with unique abilities.
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['all', 'Male', 'Female', 'Queen', 'Monster'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGenderFilter(g)}
                      className={`px-2 py-1 text-[10px] font-pixel border cursor-pointer ${
                        genderFilter === g
                          ? 'bg-[#253c70] border-amber-400 text-amber-200'
                          : 'bg-[#121c36] border-[#2e406d] text-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {g === 'all' ? 'All' : g === 'Monster' ? 'Monsters' : g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredCharacters.map((ch) => {
                  const unlocked = save.unlockedCharacters.includes(ch.id);
                  const equipped = save.selectedCharacter === ch.id;
                  const canAfford = save.coins >= ch.cost;

                  return (
                    <div
                      key={ch.id}
                      className={`p-3 border-2 flex flex-col justify-between gap-2.5 ${
                        equipped
                          ? 'bg-[#1e3159] border-amber-400'
                          : unlocked
                            ? 'bg-[#16213e] border-[#3a4f82]'
                            : 'bg-[#10182e] border-[#273558]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <HeroSpritePreview
                          paletteId={save.selectedPalette}
                          characterId={ch.id}
                          animated={equipped || unlocked}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-pixel text-xs sm:text-sm text-white truncate">
                              {ch.name}
                            </span>
                            <span
                              className={`font-pixel text-[10px] shrink-0 ${
                                ch.gender === 'Queen'
                                  ? 'text-amber-300'
                                  : ch.gender === 'Monster'
                                    ? 'text-emerald-300'
                                    : ch.gender === 'Female'
                                      ? 'text-pink-300'
                                      : 'text-sky-300'
                              }`}
                            >
                              {ch.gender}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono-ui text-slate-400 mb-1">
                            {ch.role}
                          </div>
                          <div
                            className="text-[11px] font-pixel leading-tight"
                            style={{ color: ch.accent }}
                          >
                            {ch.abilityName}
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] font-mono-ui text-slate-200 leading-snug bg-[#0c1327] px-2.5 py-1.5 border border-[#243359]">
                        {ch.abilitySummary}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="text-[10px] font-mono-ui text-slate-400 truncate">
                          {ch.cost === 0 ? 'Starter Hero' : `${ch.cost} Coins`}
                        </span>

                        {equipped ? (
                          <span className="font-pixel text-[11px] text-amber-300">EQUIPPED</span>
                        ) : unlocked ? (
                          <button
                            type="button"
                            onClick={() => onSelectCharacter(ch.id)}
                            className="pixel-btn px-3 py-1.5 text-[11px] font-pixel text-emerald-200 cursor-pointer whitespace-nowrap"
                          >
                            SELECT
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyCharacter(ch.id)}
                            className={`px-3 py-1.5 text-[11px] font-pixel flex items-center gap-1 whitespace-nowrap ${
                              canAfford
                                ? 'pixel-btn-gold text-[#161326] font-bold cursor-pointer'
                                : 'pixel-btn text-slate-400 opacity-60 cursor-not-allowed'
                            }`}
                          >
                            <PixelCoinIcon className="w-3.5 h-3.5" />
                            <span>BUY {ch.cost}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-mono-ui text-slate-200 pb-2 border-b border-[#243254]">
                <span className="flex items-center gap-1.5">
                  <PixelButtonTokenIcon found className="w-4 h-4" />
                  Secret Buttons Found: <strong>{tokenCount}/10</strong>
                </span>
                <span>
                  Royal Chickens Met: <strong>{save.chickensFound.length}/7</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HERO_PALETTES.map((pal) => {
                  const unlocked = tokenCount >= pal.unlockRequirement;
                  const equipped = save.selectedPalette === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectPalette(pal.id)}
                      className={`p-3 border-2 text-left flex items-center gap-3 ${
                        equipped
                          ? 'bg-[#1f3059] border-amber-400'
                          : unlocked
                            ? 'bg-[#17213d] border-[#3d5285] hover:border-slate-300 cursor-pointer'
                            : 'bg-[#0f162b] border-[#25314d] opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <HeroSpritePreview
                        paletteId={pal.id}
                        characterId={save.selectedCharacter}
                        animated={equipped}
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-pixel text-xs text-white truncate">{pal.name}</span>
                          <div className="flex gap-1 shrink-0" aria-hidden="true">
                            <span
                              className="w-3 h-3 border border-black"
                              style={{ background: pal.primary }}
                            />
                            <span
                              className="w-3 h-3 border border-black"
                              style={{ background: pal.tunic }}
                            />
                            <span
                              className="w-3 h-3 border border-black"
                              style={{ background: pal.accent }}
                            />
                          </div>
                        </div>
                        <p className="text-[11px] font-mono-ui text-slate-300 leading-snug">
                          {pal.description}
                        </p>
                        <div className="text-[11px] font-pixel pt-0.5">
                          {equipped ? (
                            <span className="text-amber-300">EQUIPPED</span>
                          ) : unlocked ? (
                            <span className="text-emerald-300">TAP TO EQUIP</span>
                          ) : (
                            <span className="text-slate-400">
                              NEED {pal.unlockRequirement} TOKENS
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. SETTINGS MODAL (Audio, Accessibility, Android Layout, PC Keybind, Reset)
// ============================================================================
interface SettingsModalProps {
  settings: SettingsData;
  isFullscreen: boolean;
  onUpdate: (patch: Partial<SettingsData>) => void;
  onToggleFullscreen: () => void;
  onResetSave: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  isFullscreen,
  onUpdate,
  onToggleFullscreen,
  onResetSave,
  onClose,
}) => {
  const [capturingKey, setCapturingKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!capturingKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === 'Escape') {
        setCapturingKey(false);
        return;
      }
      onUpdate({ actionKey: e.code });
      setCapturingKey(false);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [capturingKey, onUpdate]);

  return (
    <div className="fixed inset-0 z-50 bg-black/78 flex items-center justify-center p-3 sm:p-5">
      <div className="pixel-panel w-full max-w-lg max-h-[90dvh] flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b-2 border-[#2a395e]">
          <h2 className="font-pixel text-base sm:text-lg text-sky-300">Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-3 py-1 text-xs font-pixel text-slate-200 cursor-pointer"
          >
            Done
          </button>
        </div>

        <div className="p-4 overflow-y-auto pixel-scroll flex flex-col gap-4 text-xs sm:text-sm font-mono-ui">
          {/* Audio Sliders */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-pixel text-xs text-amber-300">Audio Volume</h3>
            <label className="flex items-center justify-between gap-3">
              <span className="text-slate-200 w-24">Master</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.masterVolume}
                onChange={(e) => onUpdate({ masterVolume: Number(e.target.value) })}
                className="flex-1 accent-amber-400"
              />
              <span className="w-10 text-right text-slate-300">
                {Math.round(settings.masterVolume * 100)}%
              </span>
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-slate-200 w-24">Music</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.musicVolume}
                onChange={(e) => onUpdate({ musicVolume: Number(e.target.value) })}
                className="flex-1 accent-sky-400"
              />
              <span className="w-10 text-right text-slate-300">
                {Math.round(settings.musicVolume * 100)}%
              </span>
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-slate-200 w-24">SFX</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.sfxVolume}
                onChange={(e) => onUpdate({ sfxVolume: Number(e.target.value) })}
                className="flex-1 accent-emerald-400"
              />
              <span className="w-10 text-right text-slate-300">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </label>
          </div>

          {/* Controls & Android Placement */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-[#243254]">
            <h3 className="font-pixel text-xs text-amber-300">Android & PC Controls</h3>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-200">Mobile Button Side</span>
              <div className="flex gap-1">
                {(['left', 'center', 'right'] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => onUpdate({ buttonPosition: pos })}
                    className={`px-2.5 py-1 text-xs font-pixel border-2 cursor-pointer ${
                      settings.buttonPosition === pos
                        ? 'bg-amber-500 border-amber-200 text-slate-950'
                        : 'bg-[#0e1529] border-[#334670] text-slate-300'
                    }`}
                  >
                    {pos.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-200">PC Action Key</span>
              <button
                type="button"
                onClick={() => setCapturingKey(true)}
                className="pixel-btn px-3 py-1.5 text-xs font-pixel text-amber-200 cursor-pointer"
              >
                {capturingKey ? 'Press Any Key...' : formatKeyCode(settings.actionKey)}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-200">Browser Fullscreen</span>
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="pixel-btn px-3 py-1.5 text-xs font-pixel text-slate-100 flex items-center gap-1.5 cursor-pointer"
              >
                <PixelFullscreenIcon active={isFullscreen} className="w-3.5 h-3.5 text-amber-300" />
                <span>{isFullscreen ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {/* Accessibility & Comfort Toggles */}
          <div className="flex flex-col gap-2 pt-2 border-t border-[#243254]">
            <h3 className="font-pixel text-xs text-amber-300">Comfort & Accessibility</h3>

            {(
              [
                ['screenShake', 'Screen Shake'],
                ['reducedFlash', 'Reduced Flash'],
                ['highContrastPrompt', 'High-Contrast Action Prompt'],
                ['practiceSpeed', 'Practice Speed (0.78x)'],
                ['haptics', 'Mobile Haptic Vibration'],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between gap-2 py-0.5">
                <span className="text-slate-200">{label}</span>
                <button
                  type="button"
                  onClick={() => onUpdate({ [key]: !settings[key] })}
                  className={`px-3 py-1 text-xs font-pixel border-2 cursor-pointer ${
                    settings[key]
                      ? 'bg-emerald-600 border-emerald-200 text-white'
                      : 'bg-[#0e1529] border-[#334670] text-slate-400'
                  }`}
                >
                  {settings[key] ? 'ON' : 'OFF'}
                </button>
              </div>
            ))}
          </div>

          {/* Safe 2-step Reset Save Data */}
          <div className="pt-2 border-t border-[#243254] flex items-center justify-between gap-2">
            <span className="text-slate-400 text-xs">Local Save Progress</span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3 py-1 text-xs font-pixel border-2 border-red-800 bg-red-950/70 text-red-300 hover:border-red-500 cursor-pointer"
              >
                Reset Save
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetSave();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 text-xs font-pixel bg-red-600 border-2 border-red-200 text-white cursor-pointer"
                >
                  Confirm Wipe
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 text-xs font-pixel bg-[#1e2948] border-2 border-slate-500 text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. PAUSE MODAL
// ============================================================================
interface PauseModalProps {
  stageName: string;
  worldCode: string;
  walletCoins: number;
  isFullscreen: boolean;
  onResume: () => void;
  onRestart: () => void;
  onOpenShop: () => void;
  onOpenSettings: () => void;
  onToggleFullscreen: () => void;
  onExitToTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  stageName,
  worldCode,
  walletCoins,
  isFullscreen,
  onResume,
  onRestart,
  onOpenShop,
  onOpenSettings,
  onToggleFullscreen,
  onExitToTitle,
}) => (
  <div className="fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4">
    <div className="pixel-panel w-full max-w-sm p-5 flex flex-col gap-2.5 text-center">
      <div className="mb-1">
        <h2 className="font-pixel text-xl text-amber-300">PAUSED</h2>
        <p className="text-xs font-mono-ui text-slate-300 mt-1">
          {worldCode} · {stageName}
        </p>
      </div>

      <button
        type="button"
        onClick={onResume}
        className="pixel-btn-red py-2.5 px-4 font-pixel text-sm text-white cursor-pointer"
      >
        Resume
      </button>
      <button
        type="button"
        onClick={onOpenShop}
        className="pixel-btn-gold py-2.5 px-4 font-pixel text-xs font-bold text-slate-950 flex items-center justify-center gap-2 cursor-pointer"
      >
        <PixelCoinIcon className="w-4 h-4" />
        <span>Power-Up Shop ({walletCoins} Coins)</span>
      </button>
      <button
        type="button"
        onClick={onRestart}
        className="pixel-btn py-2.5 px-4 font-pixel text-xs text-slate-100 cursor-pointer"
      >
        Restart Chapter
      </button>
      <button
        type="button"
        onClick={onToggleFullscreen}
        className="pixel-btn py-2.5 px-4 font-pixel text-xs text-slate-100 flex items-center justify-center gap-2 cursor-pointer"
      >
        <PixelFullscreenIcon active={isFullscreen} className="w-4 h-4 text-amber-300" />
        <span>{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
      </button>
      <button
        type="button"
        onClick={onOpenSettings}
        className="pixel-btn py-2.5 px-4 font-pixel text-xs text-sky-300 cursor-pointer"
      >
        Settings
      </button>
      <button
        type="button"
        onClick={onExitToTitle}
        className="pixel-btn py-2.5 px-4 font-pixel text-xs text-slate-300 cursor-pointer"
      >
        Start Menu
      </button>
    </div>
  </div>
);

// ============================================================================
// 6. STAGE CLEAR / QUEEN RESCUE RESULTS MODAL
// ============================================================================
interface ResultsModalProps {
  result: StageResult;
  walletCoins: number;
  hasNextStage: boolean;
  onNextStage: () => void;
  onOpenShop: () => void;
  onRetry: () => void;
  onExitToTitle: () => void;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({
  result,
  walletCoins,
  hasNextStage,
  onNextStage,
  onOpenShop,
  onRetry,
  onExitToTitle,
}) => (
  <div className="fixed inset-0 z-40 bg-black/82 flex items-center justify-center p-4">
    <div className="pixel-panel-gold w-full max-w-md p-5 flex flex-col gap-4">
      <div className="text-center">
        <div className="flex justify-center items-center gap-2 mb-2">
          {result.queenRescued ? (
            <PixelCrownIcon className="w-10 h-10" />
          ) : (
            <PixelMedalIcon medal={result.medal} className="w-11 h-12" />
          )}
        </div>
        <h2 className="font-pixel text-lg sm:text-xl text-amber-300">
          {result.queenRescued ? 'QUEEN PIXELIA RESCUED!' : 'CHAPTER CLEAR!'}
        </h2>
        <p className="text-xs font-mono-ui text-slate-200 mt-1">
          {result.storyChapter} · {result.stageName} ·{' '}
          <span className="text-amber-300 uppercase">{result.medal} MEDAL</span>
        </p>
        {result.queenRescued && (
          <p className="text-xs font-mono-ui text-emerald-300 mt-2">
            &ldquo;You defeated the Button Eater and saved Kingdom Pixelia with ONE BUTTON!&rdquo;
          </p>
        )}
      </div>

      <div className="bg-[#0d1324] border-2 border-[#2a395e] p-3.5 grid grid-cols-2 gap-y-2 text-xs font-mono-ui">
        <span className="text-slate-400">Clear Time</span>
        <span className="text-right text-white font-semibold">
          {formatTime(result.timeSeconds)}{' '}
          {result.isNewBestTime && <span className="text-amber-300 ml-1">NEW BEST!</span>}
        </span>

        <span className="text-slate-400">Stars Collected</span>
        <span className="text-right text-amber-300 font-semibold flex items-center justify-end gap-1">
          <PixelStarIcon filled className="w-3.5 h-3.5" />
          {result.starsCollected}/{result.totalStars}
        </span>

        <span className="text-slate-400">Coins Earned</span>
        <span className="text-right text-amber-300 font-semibold flex items-center justify-end gap-1">
          <PixelCoinIcon className="w-3.5 h-3.5" />
          +{result.coinsCollected + result.bonusCoins}
          <span className="text-slate-400 font-normal">
            ({result.coinsCollected} + {result.bonusCoins} bonus)
          </span>
        </span>

        <span className="text-slate-400">Mistakes</span>
        <span className="text-right text-slate-100">{result.mistakes}</span>

        {result.secretCollected && (
          <>
            <span className="text-slate-400">Secret Bonus</span>
            <span className="text-right text-red-400 font-semibold flex items-center justify-end gap-1">
              <PixelButtonTokenIcon found className="w-4 h-4" />
              Button Token!
            </span>
          </>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
        {hasNextStage && result.mode === 'adventure' && (
          <button
            type="button"
            onClick={onNextStage}
            className="pixel-btn-gold py-3 px-4 font-pixel text-sm font-bold text-slate-950 cursor-pointer"
          >
            Next Story Chapter
          </button>
        )}

        <button
          type="button"
          onClick={onOpenShop}
          className="pixel-btn py-2.5 px-4 font-pixel text-xs text-amber-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <PixelCoinIcon className="w-4 h-4" />
          <span>Power-Up Shop ({walletCoins} Coins)</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            className="pixel-btn py-2.5 px-3 font-pixel text-xs text-slate-100 cursor-pointer"
          >
            Play Faster
          </button>
          <button
            type="button"
            onClick={onExitToTitle}
            className="pixel-btn py-2.5 px-3 font-pixel text-xs text-slate-300 cursor-pointer"
          >
            Start Menu
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// 7. GAME OVER / ENDLESS RUN SUMMARY MODAL
// ============================================================================
interface GameOverModalProps {
  stageName: string;
  mode: GameMode;
  coinsEarned?: number;
  walletCoins: number;
  endlessDistance?: number;
  endlessStars?: number;
  isNewBest?: boolean;
  onRetry: () => void;
  onOpenShop: () => void;
  onExitToTitle: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  stageName,
  mode,
  coinsEarned = 0,
  walletCoins,
  endlessDistance,
  endlessStars,
  isNewBest,
  onRetry,
  onOpenShop,
  onExitToTitle,
}) => (
  <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-4">
    <div className="pixel-panel w-full max-w-sm p-5 flex flex-col gap-3.5 text-center">
      <div>
        <h2 className="font-pixel text-xl text-red-400">
          {mode === 'endless' ? 'RUN COMPLETE!' : 'OOPS! BONKED!'}
        </h2>
        <p className="text-xs font-mono-ui text-slate-300 mt-1">{stageName}</p>
      </div>

      {(mode === 'endless' || coinsEarned > 0) && (
        <div className="bg-[#0d1324] border-2 border-[#2a395e] p-3 text-xs font-mono-ui flex flex-col gap-1.5">
          {mode === 'endless' && endlessDistance !== undefined && (
            <>
              <div className="flex justify-between">
                <span className="text-slate-400">Distance</span>
                <span className="text-amber-300 font-bold">
                  {endlessDistance}m {isNewBest ? '(NEW BEST!)' : ''}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Stars Grabbed</span>
                <span className="text-white">{endlessStars ?? 0}</span>
              </div>
            </>
          )}
          {coinsEarned > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Coins Banked</span>
              <span className="text-amber-300 font-bold flex items-center gap-1">
                <PixelCoinIcon className="w-3.5 h-3.5" />+{coinsEarned}
              </span>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onRetry}
        className="pixel-btn-red py-3 px-4 font-pixel text-sm font-bold text-white cursor-pointer"
      >
        Instant Retry
      </button>
      <button
        type="button"
        onClick={onOpenShop}
        className="pixel-btn-gold py-2.5 px-4 font-pixel text-xs font-bold text-slate-950 flex items-center justify-center gap-2 cursor-pointer"
      >
        <PixelCoinIcon className="w-4 h-4" />
        <span>Power-Up Shop ({walletCoins} Coins)</span>
      </button>
      <button
        type="button"
        onClick={onExitToTitle}
        className="pixel-btn py-2.5 px-4 font-pixel text-xs text-slate-200 cursor-pointer"
      >
        Start Menu
      </button>
    </div>
  </div>
);
