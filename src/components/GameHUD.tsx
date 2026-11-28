import React from 'react';
import { HudSnapshot } from '../game/types';
import {
  PixelButtonTokenIcon,
  PixelCoinIcon,
  PixelFullscreenIcon,
  PixelHeartIcon,
  PixelPauseIcon,
  PixelRestartIcon,
  PixelReverseIcon,
  PixelShieldIcon,
  PixelStarIcon,
} from './PixelIcons';

interface GameHUDProps {
  hud: HudSnapshot;
  isFullscreen: boolean;
  onReverse: () => void;
  onRestart: () => void;
  onPause: () => void;
  onToggleFullscreen: () => void;
}

function formatTimer(sec: number): string {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  hud,
  isFullscreen,
  onReverse,
  onRestart,
  onPause,
  onToggleFullscreen,
}) => {
  const combatHpPct = Math.max(
    0,
    Math.min(100, Math.round((hud.combatHp / Math.max(1, hud.maxCombatHp)) * 100))
  );
  const combatBarColor =
    combatHpPct > 55 ? 'bg-emerald-400' : combatHpPct > 28 ? 'bg-amber-400' : 'bg-red-500';
  const hasActiveBoss =
    hud.bossHp !== null && hud.bossMaxHp !== null && hud.bossHp > 0 && !!hud.bossName;
  const bossHpPct = hasActiveBoss
    ? Math.max(0, Math.min(100, Math.round((hud.bossHp! / Math.max(1, hud.bossMaxHp!)) * 100)))
    : 0;
  const subBannerTopClass = hasActiveBoss ? 'top-[5.25rem] sm:top-[5.75rem]' : 'top-14';

  return (
    <>
      {/* Compact Top Pixel HUD Bar (<= 12% mobile height, zero clutter) */}
      <header
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-[#0b1020]/92 border-b-2 border-[#2a395e]"
        style={{ paddingTop: 'max(0.375rem, env(safe-area-inset-top, 0px))' }}
      >
        {/* Left: Combat HP Bar (only during monster/boss fights) + Shield, Stage Code, Stars, Coins */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {hud.inCombat ? (
            <div
              className="flex items-center gap-1.5 shrink-0"
              aria-label={`Combat Health ${hud.combatHp} of ${hud.maxCombatHp}`}
            >
              <PixelHeartIcon filled className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <div className="w-14 sm:w-20 h-3 bg-slate-950 border-2 border-slate-500 overflow-hidden">
                <div
                  className={`h-full ${combatBarColor} transition-all duration-100`}
                  style={{ width: `${combatHpPct}%` }}
                />
              </div>
              <span className="font-mono-ui text-[11px] sm:text-xs font-bold text-slate-100 whitespace-nowrap">
                {hud.combatHp}
                <span className="hidden sm:inline text-slate-400">/{hud.maxCombatHp}</span>
              </span>
              {hud.hasShield ? (
                <PixelShieldIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              ) : (
                hud.shieldEquipped &&
                hud.shieldRegenLeft > 0 && (
                  <span
                    className="flex items-center gap-0.5 text-[10px] font-mono-ui text-amber-300/80 shrink-0"
                    aria-label={`Shield recharging in ${Math.ceil(hud.shieldRegenLeft)} seconds`}
                  >
                    <PixelShieldIcon className="w-3.5 h-3.5 opacity-45 shrink-0" />
                    {Math.ceil(hud.shieldRegenLeft)}s
                  </span>
                )
              )}
            </div>
          ) : hud.hasShield ? (
            <div className="flex items-center shrink-0" aria-label="Royal Shield Active">
              <PixelShieldIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          ) : (
            hud.shieldEquipped &&
            hud.shieldRegenLeft > 0 && (
              <div
                className="flex items-center gap-0.5 text-[10px] font-mono-ui text-amber-300/80 shrink-0"
                aria-label={`Shield recharging in ${Math.ceil(hud.shieldRegenLeft)} seconds`}
              >
                <PixelShieldIcon className="w-3.5 h-3.5 opacity-45" />
                <span>{Math.ceil(hud.shieldRegenLeft)}s</span>
              </div>
            )
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm min-w-0">
            <span className="font-pixel text-amber-300 whitespace-nowrap shrink-0">
              {hud.worldCode}
            </span>
            {hud.envTotal > 1 && (
              <span className="font-pixel text-[10px] sm:text-xs text-sky-300 whitespace-nowrap shrink-0">
                ENV {hud.envIndex}/{hud.envTotal}
              </span>
            )}
            <span className="hidden lg:inline text-slate-300 truncate max-w-[160px]">
              {hud.envName || hud.stageName}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-mono-ui text-slate-200 whitespace-nowrap shrink-0">
            <span className="flex items-center gap-1">
              <PixelStarIcon filled className="w-4 h-4" />
              {hud.mode === 'endless' ? hud.stars : `${hud.stars}/${hud.totalStars}`}
            </span>

            <span className="flex items-center gap-1 text-amber-300 font-semibold">
              <PixelCoinIcon className="w-4 h-4" />
              {hud.stageCoins}
            </span>

            {hud.secretFound && <PixelButtonTokenIcon found className="w-4 h-4" />}
          </div>

          {hud.freezesRemaining !== null && (
            <span className="text-xs font-mono-ui text-sky-300 whitespace-nowrap shrink-0">
              Freezes: {hud.freezesRemaining}
            </span>
          )}
        </div>

        {/* Center: Progress bar + Timer (desktop/tablet) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <div className="w-24 md:w-32 h-2.5 bg-slate-900 border-2 border-slate-600 overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-100"
              style={{ width: `${Math.round(hud.progress * 100)}%` }}
            />
          </div>

          <span className="font-mono-ui text-xs sm:text-sm font-semibold text-slate-100 whitespace-nowrap">
            {hud.mode === 'endless' ? `${hud.endlessDistance}m` : formatTimer(hud.elapsed)}
          </span>
        </div>

        {/* Right: Restart, Fullscreen, Pause */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="sm:hidden font-mono-ui text-xs text-slate-200 mr-0.5">
            {hud.mode === 'endless' ? `${hud.endlessDistance}m` : formatTimer(hud.elapsed)}
          </span>

          {/* Reverse Ability Button (same size as Retry — visible ONLY when Reverse Power-Up is active!) */}
          {hud.reverseUnlocked && (
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onReverse();
              }}
              onClick={(e) => e.preventDefault()}
              title="Reverse Direction (Shift / Left Arrow)"
              aria-label="Reverse Direction"
              className="pixel-btn w-10 h-9 sm:w-10 sm:h-9 flex items-center justify-center text-teal-300 hover:text-teal-200 cursor-pointer"
              style={{ opacity: hud.reverseReady ? 1 : 0.7 }}
            >
              <PixelReverseIcon flipped={hud.heroFacing === -1} className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onRestart}
            title="Quick Restart (R)"
            aria-label="Restart Stage"
            className="pixel-btn w-10 h-9 sm:w-10 sm:h-9 flex items-center justify-center text-slate-200 hover:text-amber-300 cursor-pointer"
          >
            <PixelRestartIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="pixel-btn w-10 h-9 sm:w-10 sm:h-9 flex items-center justify-center text-slate-200 hover:text-sky-300 cursor-pointer"
          >
            <PixelFullscreenIcon active={isFullscreen} className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onPause}
            title="Pause (Esc)"
            aria-label="Pause Game"
            className="pixel-btn w-10 h-9 sm:w-10 sm:h-9 flex items-center justify-center text-slate-200 hover:text-white cursor-pointer"
          >
            <PixelPauseIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Chapter Boss HP Bar (visible on both Mobile Android & Desktop during Boss Fights) */}
      {hasActiveBoss && (
        <div
          className="fixed top-12 sm:top-14 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex items-center gap-2 sm:gap-3 px-3 py-1 bg-[#1b0b12]/92 border-2 border-red-500 max-w-[92vw]"
          aria-label={`Boss ${hud.bossName} Health ${hud.bossHp} of ${hud.bossMaxHp}`}
        >
          <span className="font-pixel text-[10px] sm:text-xs text-red-300 uppercase tracking-wide whitespace-nowrap truncate max-w-[44vw]">
            {hud.bossName}
          </span>
          <div className="w-24 sm:w-40 h-3 bg-slate-950 border-2 border-red-900 overflow-hidden shrink-0">
            <div
              className="h-full bg-gradient-to-r from-red-600 via-red-500 to-amber-400 transition-all duration-150"
              style={{ width: `${bossHpPct}%` }}
            />
          </div>
          <span className="font-mono-ui text-[11px] sm:text-xs font-bold text-amber-200 whitespace-nowrap shrink-0">
            {hud.bossHp}/{hud.bossMaxHp}
          </span>
        </div>
      )}

      {/* Freeze Active Countdown Indicator */}
      {hud.freezeTimeLeft > 0 && (
        <div
          className={`fixed ${subBannerTopClass} left-1/2 -translate-x-1/2 z-20 pointer-events-none px-3 py-1 font-pixel text-xs whitespace-nowrap border-2 ${
            hud.freezeIsChrono
              ? 'bg-[#082f49]/95 border-amber-300 text-amber-200'
              : 'bg-[#0c4a6e]/95 border-sky-300 text-sky-100'
          }`}
        >
          {hud.freezeIsChrono ? 'CHRONO FREEZE' : 'TIME FROZEN'} {hud.freezeTimeLeft.toFixed(1)}s
        </div>
      )}

      {/* Stage Intro / Boss Phase Banner */}
      {hud.bannerText && hud.freezeTimeLeft <= 0 && (
        <div
          className={`fixed ${subBannerTopClass} left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-[#111933]/92 border-2 border-amber-400 px-3.5 py-1.5 font-pixel text-xs sm:text-sm text-amber-200 whitespace-nowrap max-w-[92vw] truncate`}
        >
          {hud.bannerText}
        </div>
      )}
    </>
  );
};
