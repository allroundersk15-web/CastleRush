import React, { useEffect, useRef } from 'react';
import { LOGICAL_H, LOGICAL_W, renderTitleDiorama } from '../game/engine';
import { getStageByIndex, STAGES } from '../game/stages';
import { POWER_UPS, SaveData } from '../game/types';
import { PixelCoinIcon, PixelCrownIcon, PixelFullscreenIcon } from './PixelIcons';

interface TitleScreenProps {
  save: SaveData;
  isFullscreen: boolean;
  fullscreenNotice: string | null;
  onPlayAdventure: () => void;
  onOpenShop: () => void;
  onOpenStageSelect: () => void;
  onOpenModes: () => void;
  onOpenSkins: () => void;
  onOpenSettings: () => void;
  onToggleFullscreen: () => void;
  onDismissNotice: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  save,
  isFullscreen,
  fullscreenNotice,
  onPlayAdventure,
  onOpenShop,
  onOpenStageSelect,
  onOpenModes,
  onOpenSkins,
  onOpenSettings,
  onToggleFullscreen,
  onDismissNotice,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = LOGICAL_W;
    canvas.height = LOGICAL_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let start: number | null = null;
    const draw = (now: number) => {
      if (start === null) start = now;
      const t = Math.max(0, (now - start) / 1000);
      renderTitleDiorama(ctx, t, save.selectedPalette, save.selectedCharacter);
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(raf);
  }, [save.selectedPalette, save.selectedCharacter]);

  const currentStage = getStageByIndex(save.unlockedStageIndex);
  const completedCount = Object.values(save.stageRecords).filter((r) => r.completed).length;
  const totalStarsEarned = Object.values(save.stageRecords).reduce((acc, r) => acc + r.bestStars, 0);
  const maxStars = STAGES.reduce(
    (acc, st) => acc + st.collectibles.filter((c) => c.kind === 'star').length,
    0
  );
  const canAffordSomething = POWER_UPS.some(
    (p) => !save.ownedPowerUps.includes(p.id) && save.coins >= p.cost
  );

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between">
      {/* Live 16-bit Pixel Art Castle Diorama Backdrop (with Swooping Dragon) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pixelated"
        aria-hidden="true"
      />

      {/* Measured contrast scrim so crisp 16-bit menu stays effortlessly legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,16,34,0.74) 0%, rgba(10,16,34,0.34) 45%, rgba(10,16,34,0.9) 100%)',
        }}
      />

      {/* Scrollable Foreground Layer (smooth vertical scroll on short landscape fullscreen screens) */}
      <div className="relative z-10 w-full h-full overflow-y-auto overscroll-contain touch-pan-y pixel-scroll">
        <div className="min-h-full flex flex-col justify-between gap-2">
          {/* Top Strip: Quiet unboxed progress stats + Coin wallet + Fullscreen toggle */}
          <header
            className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-3 sm:pt-4 shrink-0"
            style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono-ui text-slate-200 whitespace-nowrap overflow-hidden">
              <span className="flex items-center gap-1 text-amber-300 font-bold">
                <PixelCoinIcon className="w-4 h-4" />
                {save.coins}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span>
                Chapters {completedCount}/{STAGES.length}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-400">
                ·
              </span>
              <span className="hidden sm:inline">
                Stars {totalStarsEarned}/{maxStars}
              </span>
              <span aria-hidden="true" className="hidden md:inline text-slate-400">
                ·
              </span>
              <span className="hidden md:inline">
                Power-Ups {save.ownedPowerUps.length}/{POWER_UPS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="pixel-btn px-3 sm:px-4 py-2 text-xs sm:text-sm font-pixel text-slate-100 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PixelFullscreenIcon active={isFullscreen} className="w-4 h-4 text-amber-300" />
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
            </button>
          </header>

          {/* Center Focal Anchor: Iconic 16-Bit Logo & Core Action Menu */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 py-2">
            <div className="flex flex-col items-center text-center mb-3 sm:mb-5">
              <div className="flex items-center gap-3 sm:gap-4 mb-1.5">
                {/* Iconic 16-Bit Red Button Pixel Emblem */}
                <div
                  className="w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center bg-[#1e2948] border-[3px] border-[#94a3b8] shrink-0"
                  style={{ boxShadow: '0 4px 0 #070b16' }}
                  aria-hidden="true"
                >
                  <div
                    className="w-7 h-6 sm:w-8 sm:h-7 bg-red-600 border-2 border-red-200"
                    style={{
                      boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.35), 0 3px 0 #7f1d1d',
                    }}
                  />
                </div>

                <h1
                  className="font-pixel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wide text-amber-300 leading-none"
                  style={{
                    textShadow: '0 4px 0 #7c2d12, 0 7px 0 #070b16',
                  }}
                >
                  ONE BUTTON
                </h1>
              </div>

              <p className="font-pixel text-xs sm:text-sm text-sky-200 tracking-wide max-w-md flex items-center justify-center gap-2">
                <PixelCrownIcon className="w-4 h-4 shrink-0" />
                <span>Rescue Queen Pixelia · One Button Does It All</span>
              </p>
            </div>

            {/* Main Start Menu Panel */}
            <div className="w-full max-w-md pixel-panel p-3.5 sm:p-5 flex flex-col gap-2.5">
              {/* Primary Story Adventure CTA */}
              <button
                type="button"
                onClick={onPlayAdventure}
                className="pixel-btn-red w-full py-3 sm:py-3.5 px-4 font-pixel text-sm sm:text-base font-bold text-white flex items-center justify-between gap-2 cursor-pointer whitespace-nowrap overflow-hidden"
              >
                <span className="truncate">
                  {completedCount > 0 ? 'Continue Story' : 'Start Story'}
                </span>
                <span className="text-xs sm:text-sm text-red-100 font-mono-ui shrink-0">
                  {currentStage.worldCode}
                </span>
              </button>

              {/* Secondary 2x2 Menu Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenStageSelect}
                  className="pixel-btn py-2.5 px-2.5 font-pixel text-xs sm:text-sm text-slate-100 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer"
                >
                  Chapters
                </button>
                <button
                  type="button"
                  onClick={onOpenModes}
                  className="pixel-btn py-2.5 px-2.5 font-pixel text-xs sm:text-sm text-amber-300 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer"
                >
                  Game Modes
                </button>
                <button
                  type="button"
                  onClick={onOpenSkins}
                  className="pixel-btn py-2.5 px-2.5 font-pixel text-xs sm:text-sm text-emerald-300 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer"
                >
                  Hero Skins
                </button>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="pixel-btn py-2.5 px-2.5 font-pixel text-xs sm:text-sm text-sky-300 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer"
                >
                  Settings
                </button>
              </div>

              {/* Power-Up Shop Button at Bottom (Royal Violet background, compact text) */}
              <button
                type="button"
                onClick={onOpenShop}
                className="pixel-btn-shop w-full py-2.5 px-4 font-pixel text-xs sm:text-sm font-bold text-white flex items-center justify-between gap-2 cursor-pointer whitespace-nowrap overflow-hidden"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <PixelCoinIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">Power-Up Shop</span>
                </span>
                <span className="font-mono-ui text-xs text-amber-300 font-bold shrink-0">
                  {canAffordSomething ? `${save.coins} · BUY` : `${save.coins}`}
                </span>
              </button>

              {fullscreenNotice && (
                <div className="bg-[#0b1020] border-2 border-amber-500/80 px-3 py-2 text-[11px] font-mono-ui text-amber-200 flex items-start justify-between gap-2">
                  <span>{fullscreenNotice}</span>
                  <button
                    type="button"
                    onClick={onDismissNotice}
                    className="text-slate-300 hover:text-white font-bold shrink-0 cursor-pointer"
                    aria-label="Dismiss fullscreen notice"
                  >
                    X
                  </button>
                </div>
              )}
            </div>
          </main>

          {/* Bottom Bar: Concise Control Guide */}
          <footer
            className="px-4 pb-4 sm:pb-4 text-center text-[11px] sm:text-xs font-mono-ui text-slate-300 shrink-0"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))' }}
          >
            <span>Jump · Freeze · Push · Teleport · Slide · Slay Dragons · Unlock Power-Ups</span>
            <span className="hidden sm:inline text-slate-400">
              {' '}
              (Android Touch · Spacebar · Left Click · Gamepad)
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
};
