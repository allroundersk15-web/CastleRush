import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GameHUD } from './components/GameHUD';
import {
  formatKeyCode,
  GameModesModal,
  GameOverModal,
  PauseModal,
  PowerUpShopModal,
  ResultsModal,
  SettingsModal,
  SkinsModal,
  StageSelectModal,
  StoryIntroModal,
} from './components/GameModals';
import { OneButtonControl } from './components/OneButtonControl';
import { TitleScreen } from './components/TitleScreen';
import { audioManager } from './game/audio';
import { LOGICAL_H, LOGICAL_W, OneButtonEngine } from './game/engine';
import { buildEndlessRemixStage, getStageById, getStageByIndex, STAGES } from './game/stages';
import {
  addCoinsToSave,
  clearSaveData,
  consumePowerUps,
  loadSaveData,
  persistSaveData,
  purchaseCharacter,
  purchasePowerUp,
  recordChickenFound,
  recordEndlessRun,
  recordStageClear,
  togglePowerUp,
  updateCharacter,
  updatePalette,
  updateSettings,
} from './game/storage';
import {
  ChallengeId,
  GameMode,
  HeroCharacterId,
  HeroPaletteId,
  HudSnapshot,
  PowerUpId,
  SaveData,
  SettingsData,
  StageDefinition,
  StageResult,
} from './game/types';
import { useFullscreen } from './hooks/useFullscreen';

type ScreenState = 'title' | 'playing';
type ActiveModal =
  | null
  | 'shop'
  | 'story_intro'
  | 'stage_select'
  | 'stage_select_tt'
  | 'modes'
  | 'skins'
  | 'settings'
  | 'pause'
  | 'results'
  | 'gameover';

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSaveData());
  const [screen, setScreen] = useState<ScreenState>('title');
  const [modal, setModal] = useState<ActiveModal>(null);
  const [returnModalAfterOverlay, setReturnModalAfterOverlay] = useState<ActiveModal>(null);

  const [activeStage, setActiveStage] = useState<StageDefinition>(() => getStageByIndex(1));
  const [activeMode, setActiveMode] = useState<GameMode>('adventure');
  const [activeChallenge, setActiveChallenge] = useState<ChallengeId | undefined>(undefined);

  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [stageResult, setStageResult] = useState<StageResult | null>(null);
  const [runSummary, setRunSummary] = useState<{
    distance?: number;
    stars?: number;
    coins?: number;
    isNewBest?: boolean;
  }>({});

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<OneButtonEngine | null>(null);
  const saveRef = useRef<SaveData>(save);

  const applySave = useCallback((updater: (prev: SaveData) => SaveData): SaveData => {
    const next = updater(saveRef.current);
    saveRef.current = next;
    persistSaveData(next);
    setSave(next);
    return next;
  }, []);

  const { isFullscreen, notice, clearNotice, toggleFullscreen } = useFullscreen();

  // Persist full save state to localStorage on every update & before page close
  useEffect(() => {
    persistSaveData(save);
  }, [save]);

  useEffect(() => {
    const flushSave = () => {
      engineRef.current?.flushRunUsedPowerUps();
      let latest = saveRef.current;
      const unbanked = engineRef.current?.collectPendingCoins() ?? 0;
      if (unbanked > 0) {
        latest = addCoinsToSave(latest, unbanked);
        saveRef.current = latest;
      } else {
        persistSaveData(latest);
      }
    };
    window.addEventListener('beforeunload', flushSave);
    window.addEventListener('pagehide', flushSave);
    return () => {
      window.removeEventListener('beforeunload', flushSave);
      window.removeEventListener('pagehide', flushSave);
    };
  }, []);

  // Sync audio, palette, character, and active power-ups immediately
  useEffect(() => {
    const latest = saveRef.current;
    audioManager.applySettings(latest.settings);
    if (engineRef.current) {
      engineRef.current.updateConfig(
        latest.settings,
        latest.selectedPalette,
        latest.selectedCharacter,
        latest.enabledPowerUps
      );
    }
  }, [save.settings, save.selectedPalette, save.selectedCharacter, save.enabledPowerUps]);

  // Title music when on title screen
  useEffect(() => {
    if (screen === 'title') {
      audioManager.setPaused(false);
      audioManager.setMusicTheme('title');
    }
  }, [screen]);

  const launchStage = useCallback(
    (stage: StageDefinition, mode: GameMode, challengeId?: ChallengeId) => {
      engineRef.current?.flushRunUsedPowerUps();
      audioManager.unlock();
      audioManager.playUiClick();
      setActiveStage(stage);
      setActiveMode(mode);
      setActiveChallenge(challengeId);
      setStageResult(null);
      setRunSummary({});
      setReturnModalAfterOverlay(null);
      // Show the Royal Rescue Story Chapter intro card for Adventure mode
      setModal(mode === 'adventure' ? 'story_intro' : null);
      setScreen('playing');
    },
    []
  );

  // Mount & clean up canvas game engine whenever entering a stage
  useEffect(() => {
    if (screen !== 'playing' || !canvasRef.current) return;

    const engine = new OneButtonEngine(
      canvasRef.current,
      activeStage,
      saveRef.current.settings,
      saveRef.current.selectedPalette,
      saveRef.current.selectedCharacter,
      saveRef.current.enabledPowerUps,
      activeMode,
      {
        onHudUpdate: (snap) => setHud(snap),
        onStageClear: (res) => {
          const secretItem = activeStage.collectibles.find((c) => c.kind === 'secret_button');
          const coinsEarned = res.coinsCollected + res.bonusCoins;
          let isNewBestTime = false;
          let unlockedNextStage = false;
          applySave((prev) => {
            const cleared = recordStageClear(prev, {
              stageId: res.stageId,
              stageIndex: res.stageIndex,
              timeSeconds: res.timeSeconds,
              stars: res.starsCollected,
              totalStars: res.totalStars,
              coinsEarned,
              secretId: secretItem?.id,
              secretFound: res.secretCollected,
              mistakes: res.mistakes,
              medal: res.medal,
              challengeId: activeChallenge,
            });
            isNewBestTime = cleared.isNewBestTime;
            unlockedNextStage = cleared.unlockedNextStage;
            return cleared.updated;
          });
          setStageResult({
            ...res,
            isNewBestTime,
            unlockedNextStage,
          });
          setModal('results');
        },
        onGameOver: (dist, stars, stageCoins) => {
          const earned = stageCoins ?? 0;
          if (activeMode === 'endless' && dist !== undefined) {
            let isNewBest = false;
            applySave((prev) => {
              const rec = recordEndlessRun(prev, dist, stars ?? 0, earned);
              isNewBest = rec.isNewBest;
              return rec.updated;
            });
            setRunSummary({ distance: dist, stars, coins: earned, isNewBest });
          } else {
            if (earned > 0) {
              applySave((prev) => addCoinsToSave(prev, earned));
            }
            setRunSummary({ coins: earned });
          }
          setModal('gameover');
        },
        onChickenFound: (chickenId) => {
          applySave((prev) => recordChickenFound(prev, chickenId));
        },
        onPowerUpsConsumed: (powerUpIds) => {
          applySave((prev) => consumePowerUps(prev, powerUpIds));
        },
      },
      activeChallenge
    );

    engineRef.current = engine;
    // Start paused if Story Intro card is open so the hero waits for the player to read/start
    if (activeMode === 'adventure') {
      engine.setPaused(true);
    }
    engine.start();

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [screen, activeStage, activeMode, activeChallenge, applySave]);

  // Pause engine automatically when Pause, Settings, Shop, or Story Intro modal is open during gameplay
  useEffect(() => {
    if (!engineRef.current) return;
    const shouldPause =
      modal === 'pause' ||
      modal === 'settings' ||
      modal === 'shop' ||
      modal === 'story_intro';
    engineRef.current.setPaused(shouldPause);
  }, [modal]);

  const handleRestartStage = useCallback(() => {
    audioManager.playUiClick();
    setModal(null);
    engineRef.current?.flushRunUsedPowerUps();
    if (activeMode === 'endless') {
      const unbanked = engineRef.current?.collectPendingCoins() ?? 0;
      if (unbanked > 0) {
        applySave((prev) => addCoinsToSave(prev, unbanked));
      }
      const freshEndless = buildEndlessRemixStage(Math.floor(Math.random() * 5));
      setActiveStage(freshEndless);
    } else {
      engineRef.current?.resetStage(undefined, saveRef.current.enabledPowerUps);
    }
  }, [activeMode, applySave]);

  // Global keyboard bindings for PC (Action key, Quick Restart R, Pause Esc, Unlockable Reverse)
  useEffect(() => {
    if (screen !== 'playing') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      if (e.code === 'Escape') {
        e.preventDefault();
        if (modal === null) {
          audioManager.playUiClick();
          setModal('pause');
        } else if (modal === 'pause') {
          audioManager.playUiClick();
          setModal(null);
        }
        return;
      }

      if (e.code === 'KeyR' && (modal === null || modal === 'gameover' || modal === 'pause' || modal === 'results')) {
        e.preventDefault();
        handleRestartStage();
        return;
      }

      if (modal !== null) return;

      if (
        e.code === 'ShiftLeft' ||
        e.code === 'ShiftRight' ||
        e.code === 'ArrowLeft' ||
        e.code === 'KeyA' ||
        e.code === 'KeyX'
      ) {
        if (saveRef.current.enabledPowerUps.includes('reverse_ability')) {
          e.preventDefault();
          engineRef.current?.triggerReverse();
        }
        return;
      }

      const boundKey = saveRef.current.settings.actionKey;
      if (e.code === boundKey || e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyZ') {
        e.preventDefault();
        engineRef.current?.triggerPrimaryAction();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, modal, handleRestartStage]);

  const handlePrimaryPress = useCallback(() => {
    if (modal !== null) return;
    engineRef.current?.triggerPrimaryAction();
  }, [modal]);

  const handleReversePress = useCallback(() => {
    if (modal !== null) return;
    engineRef.current?.triggerReverse();
  }, [modal]);

  const handleNextStage = useCallback(() => {
    const next = STAGES.find((s) => s.index === activeStage.index + 1);
    if (next) {
      launchStage(next, 'adventure');
    } else {
      setModal(null);
      setScreen('title');
    }
  }, [activeStage.index, launchStage]);

  const handleStartChallenge = useCallback(
    (challengeId: ChallengeId) => {
      const stageId =
        challengeId === 'one_life'
          ? 'w3_s2'
          : challengeId === 'turbo_run'
            ? 'w5_s1'
            : 'w2_s1';
      launchStage(getStageById(stageId), 'challenge', challengeId);
    },
    [launchStage]
  );

  const handleBuyPowerUp = useCallback(
    (id: PowerUpId) => {
      let bought = false;
      applySave((prev) => {
        const res = purchasePowerUp(prev, id);
        bought = res.success;
        return res.updated;
      });
      if (bought) {
        audioManager.unlock();
        audioManager.playBuy();
      }
    },
    [applySave]
  );

  const handleTogglePowerUp = useCallback(
    (id: PowerUpId) => {
      audioManager.unlock();
      audioManager.playUiClick();
      applySave((prev) => togglePowerUp(prev, id));
    },
    [applySave]
  );

  const handleUpdateSettings = useCallback(
    (patch: Partial<SettingsData>) => {
      applySave((prev) => updateSettings(prev, patch));
    },
    [applySave]
  );

  const handleSelectPalette = useCallback(
    (pal: HeroPaletteId) => {
      audioManager.playUiClick();
      applySave((prev) => updatePalette(prev, pal));
    },
    [applySave]
  );

  const handleSelectCharacter = useCallback(
    (charId: HeroCharacterId) => {
      audioManager.unlock();
      audioManager.playUiClick();
      applySave((prev) => updateCharacter(prev, charId));
    },
    [applySave]
  );

  const handleBuyCharacter = useCallback(
    (charId: HeroCharacterId) => {
      let bought = false;
      applySave((prev) => {
        const res = purchaseCharacter(prev, charId);
        bought = res.success;
        return res.updated;
      });
      if (bought) {
        audioManager.unlock();
        audioManager.playBuy();
      }
    },
    [applySave]
  );

  const handleResetSave = useCallback(() => {
    audioManager.playUiClick();
    applySave(() => clearSaveData());
  }, [applySave]);

  const handleExitToTitle = useCallback(() => {
    audioManager.playUiClick();
    // Consume any run-buff power-ups already used in this attempt & bank coins to localStorage!
    engineRef.current?.flushRunUsedPowerUps();
    const unbanked = engineRef.current?.collectPendingCoins() ?? 0;
    if (unbanked > 0) {
      applySave((prev) => addCoinsToSave(prev, unbanked));
    }
    setReturnModalAfterOverlay(null);
    setModal(null);
    setScreen('title');
  }, [applySave]);

  const openShopWithReturn = useCallback((returnTo: ActiveModal) => {
    audioManager.unlock();
    audioManager.playUiClick();
    setReturnModalAfterOverlay(returnTo);
    setModal('shop');
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0d1324] overflow-hidden select-none">
      {screen === 'title' ? (
        <TitleScreen
          save={save}
          isFullscreen={isFullscreen}
          fullscreenNotice={notice}
          onPlayAdventure={() => {
            const target = getStageByIndex(save.unlockedStageIndex);
            launchStage(target, 'adventure');
          }}
          onOpenShop={() => openShopWithReturn(null)}
          onOpenStageSelect={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            setModal('stage_select');
          }}
          onOpenModes={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            setModal('modes');
          }}
          onOpenSkins={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            setModal('skins');
          }}
          onOpenSettings={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            setReturnModalAfterOverlay(null);
            setModal('settings');
          }}
          onToggleFullscreen={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            void toggleFullscreen();
          }}
          onDismissNotice={clearNotice}
        />
      ) : (
        <div
          className="relative w-full h-full flex items-center justify-center bg-[#070b16]"
          onPointerDown={(e) => {
            if (modal !== null) return;
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            if ((e.target as HTMLElement).closest('button, header')) return;
            e.preventDefault();
            handlePrimaryPress();
          }}
        >
          {/* Crisp 16:9 16-Bit Pixel Canvas scaling smoothly on Android & Desktop */}
          <canvas
            ref={canvasRef}
            width={LOGICAL_W}
            height={LOGICAL_H}
            className="w-full h-full max-w-[177.78dvh] max-h-[56.25vw] object-contain pixelated"
          />

          {/* Compact Top Pixel HUD */}
          {hud && (
            <GameHUD
              hud={hud}
              isFullscreen={isFullscreen}
              onReverse={handleReversePress}
              onRestart={handleRestartStage}
              onPause={() => {
                audioManager.playUiClick();
                setModal('pause');
              }}
              onToggleFullscreen={() => {
                audioManager.playUiClick();
                void toggleFullscreen();
              }}
            />
          )}

          {/* Compact Soft-Rounded ONE BUTTON Control */}
          {hud && modal === null && (
            <OneButtonControl
              action={hud.activeAction}
              promptText={hud.promptText}
              ready={hud.actionReady}
              cooldownRatio={hud.cooldownRatio}
              position={save.settings.buttonPosition}
              highContrast={save.settings.highContrastPrompt}
              actionKeyLabel={formatKeyCode(save.settings.actionKey)}
              onPress={handlePrimaryPress}
            />
          )}
        </div>
      )}

      {/* Modals */}
      {modal === 'story_intro' && (
        <StoryIntroModal
          stage={activeStage}
          onStart={() => {
            audioManager.unlock();
            audioManager.playUiClick();
            setModal(null);
          }}
        />
      )}

      {modal === 'shop' && (
        <PowerUpShopModal
          save={save}
          usedInCurrentRun={
            screen === 'playing' && returnModalAfterOverlay === 'pause'
              ? (hud?.usedPowerUpsThisRun ?? [])
              : []
          }
          onBuy={handleBuyPowerUp}
          onToggle={handleTogglePowerUp}
          onClose={() => {
            audioManager.playUiClick();
            setModal(returnModalAfterOverlay);
          }}
        />
      )}

      {(modal === 'stage_select' || modal === 'stage_select_tt') && (
        <StageSelectModal
          save={save}
          initialMode={modal === 'stage_select_tt' ? 'time_trial' : 'adventure'}
          onSelectStage={(stage, mode) => launchStage(stage, mode)}
          onClose={() => {
            audioManager.playUiClick();
            setModal(null);
          }}
        />
      )}

      {modal === 'modes' && (
        <GameModesModal
          save={save}
          onStartTimeTrial={() => {
            audioManager.playUiClick();
            setModal('stage_select_tt');
          }}
          onStartChallenge={handleStartChallenge}
          onStartEndless={() => {
            launchStage(buildEndlessRemixStage(0), 'endless');
          }}
          onClose={() => {
            audioManager.playUiClick();
            setModal(null);
          }}
        />
      )}

      {modal === 'skins' && (
        <SkinsModal
          save={save}
          onSelectPalette={handleSelectPalette}
          onSelectCharacter={handleSelectCharacter}
          onBuyCharacter={handleBuyCharacter}
          onClose={() => {
            audioManager.playUiClick();
            setModal(null);
          }}
        />
      )}

      {modal === 'settings' && (
        <SettingsModal
          settings={save.settings}
          isFullscreen={isFullscreen}
          onUpdate={handleUpdateSettings}
          onToggleFullscreen={() => void toggleFullscreen()}
          onResetSave={handleResetSave}
          onClose={() => {
            audioManager.playUiClick();
            setModal(returnModalAfterOverlay);
          }}
        />
      )}

      {modal === 'pause' && (
        <PauseModal
          stageName={activeStage.name}
          worldCode={activeStage.worldCode}
          walletCoins={save.coins}
          isFullscreen={isFullscreen}
          onResume={() => {
            audioManager.playUiClick();
            setModal(null);
          }}
          onRestart={handleRestartStage}
          onOpenShop={() => openShopWithReturn('pause')}
          onOpenSettings={() => {
            audioManager.playUiClick();
            setReturnModalAfterOverlay('pause');
            setModal('settings');
          }}
          onToggleFullscreen={() => {
            audioManager.playUiClick();
            void toggleFullscreen();
          }}
          onExitToTitle={handleExitToTitle}
        />
      )}

      {modal === 'results' && stageResult && (
        <ResultsModal
          result={stageResult}
          walletCoins={save.coins}
          hasNextStage={activeStage.index < STAGES.length}
          onNextStage={handleNextStage}
          onOpenShop={() => openShopWithReturn('results')}
          onRetry={handleRestartStage}
          onExitToTitle={handleExitToTitle}
        />
      )}

      {modal === 'gameover' && (
        <GameOverModal
          stageName={activeStage.name}
          mode={activeMode}
          coinsEarned={runSummary.coins}
          walletCoins={save.coins}
          endlessDistance={runSummary.distance}
          endlessStars={runSummary.stars}
          isNewBest={runSummary.isNewBest}
          onRetry={handleRestartStage}
          onOpenShop={() => openShopWithReturn('gameover')}
          onExitToTitle={handleExitToTitle}
        />
      )}
    </div>
  );
}
