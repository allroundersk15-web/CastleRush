import { audioManager } from './audio';
import { resolveContextAction } from './resolver';
import {
  drawActionPromptBubble,
  drawChickenNpc,
  drawCollectible,
  drawCrate,
  drawEnemy,
  drawEnemyProjectile,
  drawExitGate,
  drawFallingTrap,
  drawFlamethrowerBeam,
  drawHero,
  drawLightningStrike,
  drawPlatformTile,
  drawPortal,
  drawPortalTrap,
  drawQueenPixelia,
  drawWorldBackground,
  WORLD_PALETTES,
} from './sprites';
import { buildEndlessRemixStage } from './stages';
import {
  ActionType,
  ChallengeId,
  ContextCandidate,
  EnvironmentZoneDef,
  GameMode,
  HeroAnimState,
  HeroCharacterId,
  HeroPaletteId,
  HudSnapshot,
  Medal,
  PowerUpId,
  SettingsData,
  SpecialAttackKind,
  StageDefinition,
  StageResult,
  WorldId,
} from './types';

export const LOGICAL_W = 426;
export const LOGICAL_H = 240;

const GRAVITY = 780;
const JUMP_VY = -282;
const INPUT_BUFFER_DURATION = 0.145;
const COYOTE_DURATION = 0.135;
const ACTION_COOLDOWN = 0.14;
const BASE_FREEZE_DURATION = 2.75;
const EXTENDED_FREEZE_DURATION = 4.2;
const SLIDE_DURATION = 0.62;
const SHIELD_REGEN_DURATION = 12.0;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface RuntimePlatform {
  id: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  w: number;
  h: number;
  kind: string;
  moveAxis?: 'x' | 'y';
  moveRange: number;
  moveSpeed: number;
  phase: number;
  crumbleState: 'solid' | 'shaking' | 'vanished';
  crumbleTimer: number;
  crumbleDelay: number;
}

interface RuntimePopupSpike {
  id: string;
  x: number;
  y: number;
  w: number;
  triggerRange: number;
  armed: boolean;
  state: 'hidden' | 'warning' | 'up';
  timer: number;
}

interface RuntimeFallingTrap {
  id: string;
  x: number;
  y: number;
  baseY: number;
  w: number;
  h: number;
  floorY: number;
  triggerRange: number;
  armed: boolean;
  state: 'idle' | 'warning' | 'falling' | 'landed';
  timer: number;
  vy: number;
}

interface RuntimeCrate {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  targetX: number;
  pushDistance: number;
  pushed: boolean;
  switchX?: number;
  switchTriggered: boolean;
  linkedGateId?: string;
  decoy?: boolean;
}

interface RuntimeLever {
  id: string;
  x: number;
  y: number;
  activated: boolean;
  linkedGateId: string;
  decoy?: boolean;
}

interface RuntimeGate {
  id: string;
  x: number;
  y: number;
  baseY: number;
  h: number;
  open: boolean;
  openProgress: number;
}

interface RuntimePortal {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  destX: number;
  destY: number;
  color: 'magenta' | 'cyan' | 'gold' | 'crimson';
  cooldown: number;
  decoy?: boolean;
  isZonePortal?: boolean;
  targetEnvIndex?: number;
}

interface RuntimePortalTrap {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  armed: boolean;
  cooldown: number;
}

interface RuntimeCrusher {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  mode: 'stomp' | 'rolling' | 'pendulum';
  minPos: number;
  maxPos: number;
  speed: number;
  phase: number;
  dir: 1 | -1;
  freezeRange: number;
}

interface RuntimeEnemy {
  id: string;
  kind: string;
  x: number;
  y: number;
  baseY: number;
  w: number;
  h: number;
  facing: 1 | -1;
  patrolMinX: number;
  patrolMaxX: number;
  alive: boolean;
  hp: number;
  maxHp: number;
  isBoss: boolean;
  bossName?: string;
  specialAttack?: SpecialAttackKind;
  state: 'patrol' | 'telegraph' | 'charge' | 'special' | 'dizzy' | 'hit' | 'vulnerable' | 'confused';
  stateTimer: number;
  attackCooldown: number;
  telegraphRatio: number;
  counterWindow: boolean;
}

interface RuntimeProjectile {
  id: string;
  ownerId: string;
  kind: 'arrow' | 'ice_shard' | 'dark_orb' | 'wisp_orb' | 'boss_orb';
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  reflected: boolean;
  active: boolean;
  life: number;
}

interface RuntimeBeam {
  id: string;
  ownerId: string;
  kind: 'flamethrower' | 'lightning';
  x: number;
  y: number;
  w: number;
  h: number;
  warningTimer: number;
  activeTimer: number;
  damage: number;
  active: boolean;
}

interface RuntimeCollectible {
  id: string;
  kind: 'star' | 'secret_button' | 'heart' | 'coin';
  x: number;
  y: number;
  collected: boolean;
}

interface RuntimeChicken {
  id: string;
  x: number;
  y: number;
  quip: string;
  discovered: boolean;
  excitedTimer: number;
}

export interface EngineCallbacks {
  onHudUpdate: (snapshot: HudSnapshot) => void;
  onStageClear: (result: StageResult) => void;
  onGameOver: (endlessDistance?: number, endlessStars?: number, stageCoins?: number) => void;
  onChickenFound: (chickenId: string, quip: string) => void;
  onPowerUpsConsumed: (ids: PowerUpId[]) => void;
}

export class OneButtonEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private callbacks: EngineCallbacks;

  private stage: StageDefinition;
  private mode: GameMode = 'adventure';
  private challengeId?: ChallengeId;
  private settings: SettingsData;
  private palette: HeroPaletteId = 'classic';
  private character: HeroCharacterId = 'knight_leo';
  private zaraCoinParity = 0;
  private enabledPowerUps: PowerUpId[] = [];
  private runUsedPowerUps = new Set<PowerUpId>();

  private rafId: number | null = null;
  private lastTs = 0;
  private running = false;
  private paused = false;
  private finished = false;
  private failed = false;

  private time = 0;
  private elapsed = 0;
  private hitstopTimer = 0;
  private shakeTimer = 0;
  private shakeMag = 0;
  private flashTimer = 0;
  private flashColor = '#ffffff';
  private bannerTimer = 0;
  private bannerText: string | null = null;

  private inputBufferTimer = 0;
  private actionCooldownTimer = 0;
  private reverseCooldownTimer = 0;
  private lastHudPush = 0;
  private projSeq = 0;

  private hero = {
    x: 34,
    y: 178,
    vx: 0,
    vy: 0,
    w: 14,
    h: 18,
    facing: 1 as 1 | -1,
    grounded: false,
    coyoteTimer: 0,
    hp: 1,
    maxHp: 1,
    combatHp: 150,
    maxCombatHp: 150,
    hasShield: false,
    invulnTimer: 0,
    anim: 'run' as HeroAnimState,
    animLockTimer: 0,
    slideTimer: 0,
    squashX: 1,
    squashY: 1,
    lastSafeX: 34,
    lastSafeY: 178,
  };

  private camX = 0;
  private currentEnvIndex = 0;
  private activeWorld: WorldId = 'meadows';
  private bossEngaged = false;
  private inCombat = false;
  private combatStanceTimer = 0;
  private combatHudTimer = 0;
  private airTeleportDrop = false;
  private dodgeVx = 0;
  private regenAccum = 0;
  private regenVisualTimer = 0;
  private shieldRegenTimer = 0;
  private platforms: RuntimePlatform[] = [];
  private popupSpikes: RuntimePopupSpike[] = [];
  private fallingTraps: RuntimeFallingTrap[] = [];
  private crates: RuntimeCrate[] = [];
  private levers: RuntimeLever[] = [];
  private gates: RuntimeGate[] = [];
  private portals: RuntimePortal[] = [];
  private portalTraps: RuntimePortalTrap[] = [];
  private crushers: RuntimeCrusher[] = [];
  private enemies: RuntimeEnemy[] = [];
  private projectiles: RuntimeProjectile[] = [];
  private beams: RuntimeBeam[] = [];
  private collectibles: RuntimeCollectible[] = [];
  private chickens: RuntimeChicken[] = [];
  private particles: Particle[] = [];
  private floatingTexts: FloatingText[] = [];

  private freezeTimer = 0;
  private freezeUsedChrono = false;
  private freezesRemaining: number | null = null;
  private boulderX = -60;
  private mistakes = 0;
  private starsCollected = 0;
  private totalStars = 0;
  private stageCoins = 0;
  private secretCollected = false;
  private endlessLoops = 0;
  private endlessDistance = 0;
  private activeCandidate: ContextCandidate = {
    id: 'neutral:flourish',
    actionType: 'FLOURISH',
    priority: 5,
    distance: 0,
    promptText: 'READY',
  };

  private gamepadWasPressed = false;

  constructor(
    canvas: HTMLCanvasElement,
    stage: StageDefinition,
    settings: SettingsData,
    palette: HeroPaletteId,
    character: HeroCharacterId,
    enabledPowerUps: PowerUpId[],
    mode: GameMode,
    callbacks: EngineCallbacks,
    challengeId?: ChallengeId
  ) {
    this.canvas = canvas;
    this.canvas.width = LOGICAL_W;
    this.canvas.height = LOGICAL_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Unable to acquire 2D canvas context');
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
    this.stage = stage;
    this.settings = settings;
    this.palette = palette;
    this.character = character;
    this.enabledPowerUps = [...enabledPowerUps];
    this.mode = mode;
    this.challengeId = challengeId;
    this.callbacks = callbacks;

    this.resetStage(stage);
  }

  public updateConfig(
    settings: SettingsData,
    palette: HeroPaletteId,
    character: HeroCharacterId,
    enabledPowerUps: PowerUpId[]
  ): void {
    const prevHadShield = this.hasPowerUp('shield_charm');
    this.settings = settings;
    this.palette = palette;
    this.character = character;
    this.enabledPowerUps = [...enabledPowerUps];
    const newMax = this.getConfiguredMaxCombatHp();
    if (newMax !== this.hero.maxCombatHp) {
      const delta = newMax - this.hero.maxCombatHp;
      this.hero.maxCombatHp = newMax;
      if (this.hero.combatHp > 0) {
        this.hero.combatHp = Math.max(1, Math.min(newMax, this.hero.combatHp + Math.max(0, delta)));
      }
    }
    const nowHasShield = this.hasPowerUp('shield_charm');
    if (nowHasShield && !prevHadShield && this.challengeId !== 'one_life') {
      this.hero.hasShield = true;
      this.shieldRegenTimer = 0;
    } else if (!nowHasShield) {
      this.hero.hasShield = false;
      this.shieldRegenTimer = 0;
    }
    this.pushHud(true);
  }

  public flushRunUsedPowerUps(): void {
    if (this.runUsedPowerUps.size === 0) return;
    const toConsume = Array.from(this.runUsedPowerUps);
    this.runUsedPowerUps.clear();
    const consumedSet = new Set<PowerUpId>(toConsume);
    this.enabledPowerUps = this.enabledPowerUps.filter((p) => !consumedSet.has(p));
    this.callbacks.onPowerUpsConsumed(toConsume);
  }

  public collectPendingCoins(): number {
    if (this.finished || this.failed) return 0;
    const coins = this.stageCoins;
    this.stageCoins = 0;
    return coins;
  }

  private getConfiguredMaxCombatHp(): number {
    if (this.challengeId === 'one_life') return 30;
    const charHpBonus =
      this.character === 'golem_titan'
        ? 90
        : this.character === 'caveman_gronk'
          ? 50
          : this.character === 'queen_pixelia' || this.character === 'orc_krush'
            ? 40
            : this.character === 'knight_leo'
              ? 30
              : 0;
    return 150 + charHpBonus + (this.hasPowerUp('vitality_boost') ? 75 : 0);
  }

  private hasPowerUp(id: PowerUpId): boolean {
    return this.enabledPowerUps.includes(id);
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    audioManager.setPaused(paused);
    if (!paused) {
      this.lastTs = performance.now();
    }
  }

  public start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTs = performance.now();
    audioManager.setMusicTheme(this.stage.isBossStage ? 'boss' : this.stage.world);
    const loop = (ts: number) => {
      if (!this.running) return;
      const rawDt = Math.min(0.05, Math.max(0, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      this.pollGamepad();
      if (!this.paused) {
        this.step(rawDt);
      }
      this.render();
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  public destroy(): void {
    this.running = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private getCurrentEnv(): EnvironmentZoneDef {
    const envs = this.stage.environments;
    if (envs && envs.length > 0) {
      return envs[Math.max(0, Math.min(envs.length - 1, this.currentEnvIndex))];
    }
    return {
      id: 'default_env',
      index: 0,
      world: this.stage.world,
      name: this.stage.name,
      startX: 0,
      endX: this.stage.width,
      spawnX: this.stage.spawn.x,
      spawnY: this.stage.spawn.y,
    };
  }

  public resetStage(nextStage?: StageDefinition, freshEnabledPowerUps?: PowerUpId[]): void {
    if (nextStage) {
      this.stage = nextStage;
    }
    this.finished = false;
    this.failed = false;
    this.currentEnvIndex = 0;
    const startEnv = this.getCurrentEnv();
    this.activeWorld = startEnv.world;
    this.bossEngaged = false;
    this.inCombat = false;
    this.flushRunUsedPowerUps();
    if (freshEnabledPowerUps) {
      this.enabledPowerUps = [...freshEnabledPowerUps];
    }
    this.combatStanceTimer = 0;
    this.combatHudTimer = 0;
    this.airTeleportDrop = false;
    this.dodgeVx = 0;
    this.regenAccum = 0;
    this.regenVisualTimer = 0;
    this.shieldRegenTimer = 0;
    this.elapsed = 0;
    this.hitstopTimer = 0;
    this.shakeTimer = 0;
    this.flashTimer = 0;
    this.freezeTimer = 0;
    this.freezeUsedChrono = false;
    this.inputBufferTimer = 0;
    this.actionCooldownTimer = 0;
    this.reverseCooldownTimer = 0;
    this.mistakes = 0;
    this.starsCollected = 0;
    this.stageCoins = 0;
    this.secretCollected = false;
    this.endlessLoops = 0;
    this.endlessDistance = 0;
    this.projectiles = [];
    this.beams = [];
    this.particles = [];
    this.floatingTexts = [];
    this.boulderX = startEnv.startX - 56;

    const maxCombatHp = this.getConfiguredMaxCombatHp();
    this.freezesRemaining = this.challengeId === 'freeze_limit' ? 3 : null;

    this.hero = {
      x: startEnv.spawnX,
      y: startEnv.spawnY,
      vx: 0,
      vy: 0,
      w: 14,
      h: 18,
      facing: 1,
      grounded: false,
      coyoteTimer: 0,
      hp: 1,
      maxHp: 1,
      combatHp: maxCombatHp,
      maxCombatHp,
      hasShield: this.hasPowerUp('shield_charm') && this.challengeId !== 'one_life',
      invulnTimer: 0,
      anim: 'run',
      animLockTimer: 0,
      slideTimer: 0,
      squashX: 1,
      squashY: 1,
      lastSafeX: startEnv.spawnX,
      lastSafeY: startEnv.spawnY,
    };

    this.camX = startEnv.startX;
    this.hydrateEntities(this.stage);
    const totalEnvs = this.stage.environments?.length ?? 1;
    if (totalEnvs > 1) {
      this.showBanner(`ENV 1/${totalEnvs}: ${startEnv.name.toUpperCase()}`, 2.2);
    } else {
      this.showBanner(`${this.stage.worldCode}: ${this.stage.name}`, 2.1);
    }
    audioManager.setMusicTheme(this.stage.isBossStage ? 'boss' : this.activeWorld);
    this.pushHud(true);
  }

  private hydrateEntities(st: StageDefinition): void {
    this.platforms = st.platforms.map((p) => {
      const jitter = st.shuffleTraps && p.kind === 'crumble' ? (Math.random() - 0.5) * 0.08 : 0;
      return {
        id: p.id,
        baseX: p.x,
        baseY: p.y,
        x: p.x,
        y: p.y,
        prevX: p.x,
        prevY: p.y,
        w: p.w,
        h: p.h,
        kind: p.kind ?? 'solid',
        moveAxis: p.moveAxis,
        moveRange: p.moveRange ?? 0,
        moveSpeed: p.moveSpeed ?? 1.5,
        phase: p.phase ?? 0,
        crumbleState: 'solid',
        crumbleTimer: 0,
        crumbleDelay: Math.max(0.22, (p.crumbleDelay ?? 0.32) + jitter),
      };
    });

    // Handcrafted Popup Spikes (always armed if chance >= 1, or shuffled!)
    this.popupSpikes = (st.popupSpikes ?? []).map((ps) => {
      const chance = ps.randomChance ?? 1;
      const armed = Math.random() <= chance;
      const rangeJitter = st.shuffleTraps ? Math.round((Math.random() - 0.5) * 14) : 0;
      return {
        id: ps.id,
        x: ps.x,
        y: ps.y,
        w: ps.w,
        triggerRange: Math.max(76, (ps.triggerRange ?? 92) + rangeJitter),
        armed,
        state: 'hidden',
        timer: 0,
      };
    });

    // Handcrafted Falling Ceiling Ambush Stones
    this.fallingTraps = (st.fallingTraps ?? []).map((ft) => {
      const chance = ft.randomChance ?? 1;
      return {
        id: ft.id,
        x: ft.x,
        y: ft.y,
        baseY: ft.y,
        w: ft.w,
        h: ft.h,
        floorY: ft.floorY ?? 196,
        triggerRange: ft.triggerRange ?? 94,
        armed: Math.random() <= chance,
        state: 'idle',
        timer: 0,
        vy: 0,
      };
    });

    // Handcrafted Portal Traps (Mischievous random warp ambush vortices!)
    this.portalTraps = (st.portalTraps ?? []).map((pt) => ({
      id: pt.id,
      x: pt.x,
      y: pt.y,
      w: 18,
      h: 24,
      armed: Math.random() <= (pt.randomChance ?? 1),
      cooldown: 0,
    }));

    // DYNAMIC RANDOM TRAP & TRICK SHUFFLER — guaranteed surprise traps in EVERY run!
    if (st.randomTrapZones && st.randomTrapZones.length > 0) {
      let randIdx = 0;
      for (const zone of st.randomTrapZones) {
        const count = zone.count ?? 1;
        const span = Math.max(40, zone.maxX - zone.minX);
        const slotWidth = span / count;
        for (let i = 0; i < count; i++) {
          const slotStart = zone.minX + i * slotWidth;
          const randX = Math.round(slotStart + 14 + Math.random() * Math.max(10, slotWidth - 48));
          const roll = Math.random();
          randIdx++;

          if (roll < 0.34) {
            // Trick 1: Sudden Popup Spikes!
            this.popupSpikes.push({
              id: `rand_ps_${randIdx}`,
              x: randX,
              y: zone.floorY - 8,
              w: 22,
              triggerRange: 92 + Math.round(Math.random() * 14),
              armed: true,
              state: 'hidden',
              timer: 0,
            });
          } else if (roll < 0.6) {
            // Trick 2: Suddenly Vanishing Floor cutout spliced right into the solid floor!
            this.spliceCrumbleTrapIntoFloor(randX, zone.floorY, 34, `rand_cr_${randIdx}`);
          } else if (roll < 0.8) {
            // Trick 3: Sudden Falling Ambush Ceiling Stone!
            this.fallingTraps.push({
              id: `rand_ft_${randIdx}`,
              x: randX,
              y: 26,
              baseY: 26,
              w: 22,
              h: 22,
              floorY: zone.floorY,
              triggerRange: 96,
              armed: true,
              state: 'idle',
              timer: 0,
              vy: 0,
            });
          } else {
            // Trick 4: Surprise Mischievous Portal Trap!
            this.portalTraps.push({
              id: `rand_ptrap_${randIdx}`,
              x: randX,
              y: zone.floorY - 24,
              w: 18,
              h: 24,
              armed: true,
              cooldown: 0,
            });
          }
        }
      }
    }

    this.crates = st.crates.map((c) => ({
      id: c.id,
      x: c.x,
      y: c.y,
      w: 20,
      h: 20,
      targetX: c.x,
      pushDistance: c.pushDistance,
      pushed: false,
      switchX: c.switchX,
      switchTriggered: false,
      linkedGateId: c.linkedGateId,
      decoy: c.decoy,
    }));

    this.levers = st.levers.map((l) => ({
      id: l.id,
      x: l.x,
      y: l.y,
      activated: false,
      linkedGateId: l.linkedGateId,
      decoy: l.decoy,
    }));

    this.gates = st.gates.map((g) => ({
      id: g.id,
      x: g.x,
      y: g.y,
      baseY: g.y,
      h: g.h,
      open: Boolean(g.startsOpen),
      openProgress: g.startsOpen ? 1 : 0,
    }));

    this.portals = st.portals.map((pt) => ({
      id: pt.id,
      x: pt.x,
      y: pt.y,
      w: 20,
      h: 30,
      destX: pt.destX,
      destY: pt.destY,
      color: pt.color ?? 'magenta',
      cooldown: 0,
      decoy: pt.decoy,
      isZonePortal: Boolean(pt.isZonePortal),
      targetEnvIndex: pt.targetEnvIndex,
    }));

    this.crushers = st.crushers.map((cr) => ({
      id: cr.id,
      x: cr.x,
      y: cr.y,
      w: cr.w,
      h: cr.h,
      mode: cr.mode,
      minPos: cr.minPos,
      maxPos: cr.maxPos,
      speed: cr.speed,
      phase: cr.phase ?? 0,
      dir: 1,
      freezeRange: cr.freezeRange ?? 96,
    }));

    this.enemies = st.enemies.map((e) => {
      const isFinalBoss = e.kind === 'boss_eater';
      const isBoss = Boolean(e.isBoss || isFinalBoss);
      const isDragon =
        e.kind === 'dragon' ||
        e.kind === 'fire_dragon' ||
        e.kind === 'ice_dragon' ||
        e.kind === 'storm_dragon' ||
        e.kind === 'shadow_dragon';
      const isSoldier = e.kind === 'soldier' || e.kind === 'archer';
      const isBot = e.kind === 'crusher_bot';
      const isGargoyle = e.kind === 'gargoyle';

      const defaultW = isFinalBoss
        ? 56
        : isBoss && isDragon
          ? 42
          : isBoss
            ? 28
            : isDragon
              ? 30
              : isBot
                ? 26
                : isSoldier
                  ? 18
                  : isGargoyle
                    ? 20
                    : 18;
      const defaultH = isFinalBoss
        ? 56
        : isBoss && isDragon
          ? 32
          : isBoss
            ? 28
            : isDragon
              ? 22
              : isBot
                ? 26
                : isSoldier
                  ? 22
                  : isGargoyle
                    ? 20
                    : 16;

      const defaultSpecial: SpecialAttackKind | undefined =
        e.specialAttack ??
        (e.kind === 'fire_dragon' || e.kind === 'dragon'
          ? 'flamethrower'
          : e.kind === 'ice_dragon'
            ? 'ice_shards'
            : e.kind === 'storm_dragon'
              ? 'lightning'
              : e.kind === 'shadow_dragon'
                ? 'dark_orb'
                : e.kind === 'soldier'
                  ? 'spear_rush'
                  : e.kind === 'archer'
                    ? 'arrow_shot'
                    : e.kind === 'gargoyle'
                      ? 'dive_slam'
                      : e.kind === 'goblin'
                        ? 'mace_charge'
                        : e.kind === 'wisp'
                          ? 'wisp_orb'
                          : isFinalBoss
                            ? 'boss_orb'
                            : undefined);

      const defaultHp = e.hp ?? (isFinalBoss ? 10 : isBoss ? 5 : isDragon ? 2 : isSoldier ? 2 : 1);

      return {
        id: e.id,
        kind: e.kind,
        x: e.x,
        y: isBoss && !isDragon && !isFinalBoss ? e.y - (defaultH - 18) : e.y,
        baseY: isBoss && !isDragon && !isFinalBoss ? e.y - (defaultH - 18) : e.y,
        w: defaultW,
        h: defaultH,
        facing: -1,
        patrolMinX: e.patrolMinX ?? e.x - 40,
        patrolMaxX: e.patrolMaxX ?? e.x + 40,
        alive: true,
        hp: defaultHp,
        maxHp: defaultHp,
        isBoss,
        bossName: e.bossName ?? (isFinalBoss ? 'THE BUTTON EATER' : isBoss ? 'CASTLE BOSS' : undefined),
        specialAttack: defaultSpecial,
        state: 'patrol',
        stateTimer: isBoss ? 1.15 : 0,
        attackCooldown: 0.7 + Math.random() * 0.6,
        telegraphRatio: 0,
        counterWindow: false,
      };
    });

    this.collectibles = st.collectibles.map((c) => ({
      ...c,
      collected: false,
    }));
    this.totalStars = st.collectibles.filter((c) => c.kind === 'star').length;

    this.chickens = (st.chickens ?? []).map((ch) => ({
      ...ch,
      discovered: false,
      excitedTimer: 0,
    }));
  }

  /**
   * Splits an existing solid ground platform to insert a surprise crumbling floor segment
   * that vanishes under the player's feet!
   */
  private spliceCrumbleTrapIntoFloor(cutX: number, floorY: number, cutW: number, id: string): void {
    const idx = this.platforms.findIndex(
      (p) =>
        p.kind === 'solid' &&
        Math.abs(p.y - floorY) <= 4 &&
        cutX > p.x + 28 &&
        cutX + cutW < p.x + p.w - 28
    );
    if (idx === -1) {
      // Fallback: place popup spikes instead so trap is still guaranteed!
      this.popupSpikes.push({
        id: `${id}_fb`,
        x: cutX,
        y: floorY - 8,
        w: 22,
        triggerRange: 94,
        armed: true,
        state: 'hidden',
        timer: 0,
      });
      return;
    }
    const orig = this.platforms[idx];
    const leftW = cutX - orig.x;
    const rightX = cutX + cutW;
    const rightW = orig.x + orig.w - rightX;

    const leftPlat: RuntimePlatform = { ...orig, id: `${orig.id}_l_${id}`, w: leftW };
    const crumblePlat: RuntimePlatform = {
      id,
      baseX: cutX,
      baseY: orig.y,
      x: cutX,
      y: orig.y,
      prevX: cutX,
      prevY: orig.y,
      w: cutW,
      h: 16,
      kind: 'crumble',
      moveRange: 0,
      moveSpeed: 0,
      phase: 0,
      crumbleState: 'solid',
      crumbleTimer: 0,
      crumbleDelay: 0.34,
    };
    const rightPlat: RuntimePlatform = {
      ...orig,
      id: `${orig.id}_r_${id}`,
      x: rightX,
      baseX: rightX,
      prevX: rightX,
      w: rightW,
    };
    this.platforms.splice(idx, 1, leftPlat, crumblePlat, rightPlat);
  }

  public triggerPrimaryAction(): void {
    if (this.paused || this.finished || this.failed) return;
    audioManager.unlock();
    this.inputBufferTimer = INPUT_BUFFER_DURATION;
    this.tryExecuteBufferedAction();
  }

  public triggerReverse(): void {
    if (this.paused || this.finished || this.failed) return;
    if (!this.hasPowerUp('reverse_ability')) return;
    if (this.reverseCooldownTimer > 0) return;
    audioManager.unlock();
    this.reverseCooldownTimer = 0.22;
    this.hero.facing = this.hero.facing === 1 ? -1 : 1;
    this.hero.squashX = 0.76;
    this.hero.squashY = 1.18;
    audioManager.playReverse();
    this.vibrate(14);
    this.spawnParticles(this.hero.x + this.hero.w / 2, this.hero.y + this.hero.h - 2, '#2dd4bf', 8, 65);
    this.floatingTexts.push({
      x: this.hero.x - 10,
      y: this.hero.y - 16,
      text: this.hero.facing === -1 ? '<< REVERSE' : 'FORWARD >>',
      color: '#5eead4',
      life: 0.75,
    });
    this.runUsedPowerUps.add('reverse_ability');
    this.pushHud(true);
  }

  private pollGamepad(): void {
    if (!navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let pressed = false;
    for (const pad of pads) {
      if (!pad) continue;
      if (pad.buttons[0]?.pressed || pad.buttons[2]?.pressed) {
        pressed = true;
        break;
      }
      if (pad.buttons[1]?.pressed && this.hasPowerUp('reverse_ability')) {
        this.triggerReverse();
      }
    }
    if (pressed && !this.gamepadWasPressed) {
      this.triggerPrimaryAction();
    }
    this.gamepadWasPressed = pressed;
  }

  private vibrate(ms: number): void {
    if (this.settings.haptics && typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(ms);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }

  private showBanner(text: string, duration = 1.6): void {
    this.bannerText = text;
    this.bannerTimer = duration;
  }

  private getActiveBoss(): RuntimeEnemy | undefined {
    return this.enemies.find((e) => e.isBoss && e.alive);
  }

  /**
   * Returns the nearest alive enemy/soldier/dragon/boss in front of the hero
   * so the hero STOPS in place and fights them instead of running past!
   */
  private findCombatDuelEnemy(): RuntimeEnemy | null {
    if (this.hero.slideTimer > 0) return null;
    const heroCx = this.hero.x + this.hero.w / 2;
    const heroCy = this.hero.y + this.hero.h / 2;

    let best: RuntimeEnemy | null = null;
    let bestDist = Infinity;

    for (const e of this.enemies) {
      if (!e.alive || e.kind === 'crusher_bot') continue;
      const ex = e.x + e.w / 2;
      const ey = e.y + e.h / 2;
      const dx = ex - heroCx;
      const absDx = Math.abs(dx);
      const dy = Math.abs(ey - heroCy);
      const isFlying = e.kind.includes('dragon') || e.kind === 'gargoyle' || e.kind === 'wisp';

      const duelRange =
        e.kind === 'boss_eater'
          ? 112
          : e.isBoss
            ? 88
            : isFlying
              ? 74
              : e.kind === 'soldier' || e.kind === 'archer'
                ? 56
                : 50;
      const maxDy = e.isBoss ? 78 : isFlying ? 68 : 42;
      const ahead = dx * this.hero.facing;

      const inFront = ahead >= -12 && ahead <= duelRange && dy <= maxDy;
      const lockedNearby = this.combatStanceTimer > 0 && absDx <= duelRange + 14 && dy <= maxDy;

      if ((inFront || lockedNearby) && absDx < bestDist) {
        best = e;
        bestDist = absDx;
      }
    }

    return best;
  }

  private computeResolver(): ContextCandidate {
    return resolveContextAction({
      hero: {
        x: this.hero.x,
        y: this.hero.y,
        w: this.hero.w,
        h: this.hero.h,
        facing: this.hero.facing,
        grounded: this.hero.grounded,
        coyoteTimer: this.hero.coyoteTimer,
        isSliding: this.hero.slideTimer > 0,
      },
      crates: this.crates,
      levers: this.levers,
      portals: this.portals,
      portalTraps: this.portalTraps,
      crushers: this.crushers.filter((cr) => !(this.stage.isBossStage && this.getBossHp() > 5)),
      enemies: this.enemies,
      projectiles: this.projectiles,
      beams: this.beams,
      fallingTraps: this.fallingTraps.filter((ft) => ft.armed),
      jumpMarkers: this.stage.jumpMarkers,
      slideZones: this.stage.slideZones ?? [],
      spikes: this.stage.spikes,
      popupSpikes: this.popupSpikes.filter((ps) => ps.armed),
      platforms: this.platforms.map((p) => ({
        id: p.id,
        x: p.x,
        y: p.y,
        w: p.w,
        h: p.h,
        kind: p.kind,
        vanished: p.crumbleState === 'vanished',
      })),
      freezeActive: this.freezeTimer > 0,
      freezesRemaining: this.freezesRemaining,
    });
  }

  private tryExecuteBufferedAction(): void {
    if (this.inputBufferTimer <= 0 || this.actionCooldownTimer > 0) return;

    const cand = this.computeResolver();
    this.activeCandidate = cand;

    if (cand.actionType === 'FLOURISH') {
      if (this.inputBufferTimer >= INPUT_BUFFER_DURATION - 0.025) {
        this.inputBufferTimer = 0;
        this.actionCooldownTimer = 0.18;
        this.executeFlourish();
      }
      return;
    }

    this.inputBufferTimer = 0;
    this.actionCooldownTimer =
      this.character === 'shadow_kael' || this.character === 'samurai_kenji'
        ? 0.1
        : ACTION_COOLDOWN;

    switch (cand.actionType) {
      case 'JUMP':
        this.executeJump(cand.targetId);
        break;
      case 'FREEZE':
        this.executeFreeze();
        break;
      case 'PUSH':
        this.executePushOrLever(cand.targetId);
        break;
      case 'TELEPORT':
        this.executeTeleport(cand.targetId);
        break;
      case 'ATTACK':
        this.executeAttack(cand.targetId);
        break;
      case 'COUNTER':
        this.executeCounter(cand.targetId);
        break;
      case 'SLIDE':
        this.executeSlide();
        break;
    }
  }

  private executeJump(markerId?: string): void {
    const marker = this.stage.jumpMarkers.find((m) => m.id === markerId);
    const boost = marker?.boost ?? 1.0;
    const charJumpMult =
      this.character === 'slime_king_blop'
        ? 1.16
        : this.character === 'valkyrie_aria'
          ? 1.12
          : 1.0;
    this.hero.vy = JUMP_VY * boost * charJumpMult;
    this.hero.grounded = false;
    this.hero.coyoteTimer = 0;
    this.hero.anim = 'jump';
    this.hero.squashX = 0.82;
    this.hero.squashY = 1.24;

    // If dodging a vertical lightning bolt while standing in combat, hop sideways out of the strike lane!
    const lightningBeam = this.beams.find((b) => b.active && b.kind === 'lightning' && b.id === markerId);
    if (lightningBeam) {
      const heroCx = this.hero.x + this.hero.w / 2;
      const beamCx = lightningBeam.x + lightningBeam.w / 2;
      this.dodgeVx = heroCx <= beamCx ? -85 : 85;
    } else {
      this.dodgeVx = 0;
    }

    audioManager.playJump();
    this.vibrate(14);
    this.spawnParticles(this.hero.x + 7, this.hero.y + this.hero.h, '#e2e8f0', 6, 48);
  }

  private executeFreeze(): void {
    const usedChronoCrystal = this.hasPowerUp('freeze_plus');
    const baseFreeze = usedChronoCrystal ? EXTENDED_FREEZE_DURATION : BASE_FREEZE_DURATION;
    const charFreezeBonus =
      this.character === 'frost_elena' ? 1.5 : this.character === 'mage_lyra' ? 1.2 : 0;
    this.freezeTimer = baseFreeze + charFreezeBonus;
    this.freezeUsedChrono = usedChronoCrystal;
    if (usedChronoCrystal) {
      this.runUsedPowerUps.add('freeze_plus');
    }
    if (this.freezesRemaining !== null) {
      this.freezesRemaining = Math.max(0, this.freezesRemaining - 1);
    }
    this.hero.anim = 'freeze';
    this.hero.animLockTimer = 0.28;
    audioManager.playFreeze();
    this.vibrate(22);
    this.triggerFlash(this.character === 'mage_lyra' ? '#c084fc' : '#38bdf8', 0.14);
    this.spawnParticles(this.hero.x + 8, this.hero.y + 8, '#7dd3fc', 14, 90);

    // Lyra's Chrono Magic: restores +15 Combat HP on every Time Freeze!
    if (this.character === 'mage_lyra' && this.hero.combatHp < this.hero.maxCombatHp) {
      const before = this.hero.combatHp;
      this.hero.combatHp = Math.min(this.hero.maxCombatHp, this.hero.combatHp + 15);
      const healed = this.hero.combatHp - before;
      if (healed > 0) {
        this.spawnParticles(this.hero.x + 8, this.hero.y + 6, '#4ade80', 10, 75);
        this.floatingTexts.push({
          x: this.hero.x - 4,
          y: this.hero.y - 26,
          text: `+${healed} HP`,
          color: '#4ade80',
          life: 0.9,
        });
      }
    }

    this.floatingTexts.push({
      x: this.hero.x,
      y: this.hero.y - 16,
      text: usedChronoCrystal
        ? 'CHRONO 4.2s!'
        : this.character === 'frost_elena'
          ? 'GLACIAL FREEZE!'
          : this.character === 'mage_lyra'
            ? 'CHRONO FREEZE!'
            : 'TIME FROZEN!',
      color: this.character === 'mage_lyra' ? '#e879f9' : '#7dd3fc',
      life: 0.9,
    });
  }

  private executePushOrLever(targetId?: string): void {
    const crate = this.crates.find((c) => c.id === targetId && !c.pushed && !c.decoy);
    if (crate) {
      crate.pushed = true;
      crate.targetX = crate.x + crate.pushDistance;
      this.hero.anim = 'push';
      this.hero.animLockTimer = 0.25;
      this.hero.squashX = 1.2;
      this.hero.squashY = 0.86;
      audioManager.playPush();
      this.vibrate(20);
      this.triggerShake(3, 0.14);
      this.spawnParticles(crate.x + crate.w, crate.y + crate.h - 2, '#fed7aa', 10, 60);
      return;
    }

    const lever = this.levers.find((l) => l.id === targetId && !l.activated && !l.decoy);
    if (lever) {
      lever.activated = true;
      this.openGate(lever.linkedGateId);
      this.hero.anim = 'push';
      this.hero.animLockTimer = 0.22;
      audioManager.playSwitch();
      this.vibrate(16);
      this.spawnParticles(lever.x + 6, lever.y, '#fde047', 10, 60);
      this.floatingTexts.push({
        x: lever.x - 10,
        y: lever.y - 14,
        text: 'GATE OPEN!',
        color: '#fde047',
        life: 0.85,
      });
    }
  }

  private openGate(gateId?: string): void {
    if (!gateId) return;
    const gate = this.gates.find((g) => g.id === gateId);
    if (gate && !gate.open) {
      gate.open = true;
      audioManager.playSwitch();
      this.triggerShake(2.5, 0.16);
      this.spawnParticles(gate.x + 6, gate.baseY + gate.h - 6, '#fbbf24', 12, 70);
    }
  }

  private executeTeleport(targetId?: string): void {
    const portal = this.portals.find((p) => p.id === targetId && !p.decoy && p.cooldown <= 0);
    if (!portal) return;
    if (portal.isZonePortal) {
      this.enterZonePortal(portal);
      return;
    }
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#f0abfc', 14, 95);
    this.hero.x = portal.destX;
    this.hero.y = portal.destY;
    this.hero.vy = -40;
    this.hero.anim = 'teleport';
    this.hero.animLockTimer = 0.24;
    portal.cooldown = 0.7;
    audioManager.playTeleport();
    this.vibrate(18);
    this.triggerFlash('#e879f9', 0.12);
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#67e8f9', 16, 100);
  }

  /**
   * Transitions hero smoothly from the completed Environment into the Next Environment!
   */
  private enterZonePortal(portal: RuntimePortal): void {
    portal.cooldown = 1.2;
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#fde047', 22, 115);

    const totalEnvs = this.stage.environments?.length ?? 1;
    const nextIdx =
      portal.targetEnvIndex !== undefined
        ? portal.targetEnvIndex
        : Math.min(totalEnvs - 1, this.currentEnvIndex + 1);
    this.currentEnvIndex = Math.max(0, Math.min(totalEnvs - 1, nextIdx));
    const nextEnv = this.getCurrentEnv();

    this.activeWorld = nextEnv.world;
    this.hero.x = portal.destX;
    this.hero.y = portal.destY;
    this.hero.vy = -24;
    this.hero.facing = 1;
    this.hero.anim = 'teleport';
    this.hero.animLockTimer = 0.28;
    this.hero.lastSafeX = nextEnv.spawnX;
    this.hero.lastSafeY = nextEnv.spawnY;
    this.combatStanceTimer = 0;
    this.airTeleportDrop = false;
    this.projectiles = [];
    this.beams = [];
    this.camX = nextEnv.startX;
    this.boulderX = nextEnv.startX - 56;

    audioManager.playTeleport();
    audioManager.setMusicTheme(this.activeWorld);
    this.vibrate(24);
    this.triggerFlash('#fde047', 0.18);
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#38bdf8', 22, 120);

    const isFinalEnv = this.currentEnvIndex === totalEnvs - 1;
    this.showBanner(
      isFinalEnv
        ? `FINAL ENV ${nextEnv.index + 1}/${totalEnvs}: ${nextEnv.name.toUpperCase()}!`
        : `ENV ${nextEnv.index + 1}/${totalEnvs}: ${nextEnv.name.toUpperCase()}`,
      2.4
    );
    this.pushHud(true);
  }

  /**
   * Mischievous Portal Trap: Randomly teleports the hero to:
   * 1) Start of the current Environment
   * 2) High in mid-air (causes fall damage on landing!)
   * 3) Directly above Spikes (brief reaction coyote window!)
   * 4) Directly over a Pit/Hole (brief reaction coyote window!)
   */
  private triggerPortalTrap(trap: RuntimePortalTrap): void {
    trap.cooldown = 3.2;
    const env = this.getCurrentEnv();
    this.combatStanceTimer = 0;
    this.hero.anim = 'teleport';
    this.hero.animLockTimer = 0.26;

    audioManager.playTeleport();
    this.vibrate(28);
    this.triggerShake(4.5, 0.2);
    this.triggerFlash('#c026d3', 0.16);
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#e879f9', 18, 105);

    const roll = Math.random();
    const envSpikes = this.stage.spikes.filter((s) => s.x >= env.startX && s.x <= env.endX);
    const spikeTargetX = env.spikeX ?? envSpikes[0]?.x;
    const pitTargetX = env.pitX;

    let outcome: 'env_start' | 'air_drop' | 'spikes' | 'hole';
    if (roll < 0.28) {
      outcome = 'env_start';
    } else if (roll < 0.56) {
      outcome = 'air_drop';
    } else if (roll < 0.78 && spikeTargetX !== undefined) {
      outcome = 'spikes';
    } else if (pitTargetX !== undefined) {
      outcome = 'hole';
    } else {
      outcome = 'air_drop';
    }

    if (outcome === 'env_start') {
      this.hero.x = env.spawnX;
      this.hero.y = env.spawnY;
      this.hero.vy = 0;
      this.hero.facing = 1;
      this.airTeleportDrop = false;
      this.camX = env.startX;
      this.floatingTexts.push({
        x: this.hero.x - 6,
        y: this.hero.y - 16,
        text: 'BACK TO START!',
        color: '#facc15',
        life: 1.15,
      });
      this.showBanner('PORTAL TRAP! WARPED TO ZONE START!', 1.8);
    } else if (outcome === 'air_drop') {
      // Find a safe solid ground spot in the current environment to drop down onto
      const solidPlat =
        this.platforms.find(
          (p) =>
            p.kind !== 'crumble' &&
            p.kind !== 'low_ceiling' &&
            p.kind !== 'secret_wall' &&
            p.crumbleState !== 'vanished' &&
            p.x + 28 >= env.startX &&
            p.x + p.w <= env.endX + 4 &&
            p.w >= 110 &&
            Math.abs(p.x + p.w / 2 - this.hero.x) < 280
        ) ??
        this.platforms.find(
          (p) => p.x >= env.startX && p.x < env.endX && p.w >= 90 && p.kind !== 'crumble'
        );
      const dropX = solidPlat
        ? Math.round(solidPlat.x + Math.min(solidPlat.w - 38, Math.max(24, solidPlat.w * 0.42)))
        : env.spawnX + 80;
      this.hero.x = dropX;
      this.hero.y = 24;
      this.hero.vy = 20;
      this.hero.grounded = false;
      this.hero.facing = 1;
      this.airTeleportDrop = true;
      this.combatHudTimer = 3.5;
      this.floatingTexts.push({
        x: this.hero.x - 10,
        y: this.hero.y + 18,
        text: 'AIR DROP!',
        color: '#fb7185',
        life: 1.0,
      });
      this.showBanner('PORTAL TRAP! DROPPED FROM SKY!', 1.6);
    } else if (outcome === 'spikes' && spikeTargetX !== undefined) {
      this.hero.x = spikeTargetX + 2;
      this.hero.y = 196 - 36;
      this.hero.vy = 10;
      this.hero.grounded = false;
      this.hero.coyoteTimer = 0.24; // Quick-reflex rescue tap window!
      this.hero.facing = 1;
      this.airTeleportDrop = false;
      this.floatingTexts.push({
        x: this.hero.x - 12,
        y: this.hero.y - 14,
        text: 'WARP -> SPIKES!',
        color: '#f43f5e',
        life: 1.0,
      });
    } else if (pitTargetX !== undefined) {
      this.hero.x = pitTargetX;
      this.hero.y = 196 - 34;
      this.hero.vy = 14;
      this.hero.grounded = false;
      this.hero.coyoteTimer = 0.24; // Quick-reflex rescue tap window!
      this.hero.facing = 1;
      this.airTeleportDrop = false;
      this.floatingTexts.push({
        x: this.hero.x - 12,
        y: this.hero.y - 14,
        text: 'WARP -> PIT HOLE!',
        color: '#f43f5e',
        life: 1.0,
      });
    }

    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#f43f5e', 16, 105);
    const maxCamX = Math.max(env.startX, env.endX - LOGICAL_W);
    if (Math.abs(this.hero.x - this.camX) > 210) {
      this.camX = Math.max(env.startX, Math.min(maxCamX, this.hero.x - 115));
    }
    this.pushHud(true);
  }

  private damageEnemy(enemy: RuntimeEnemy, amount: number, isCounter = false): void {
    enemy.hp -= amount;
    enemy.state = 'hit';
    enemy.stateTimer = enemy.isBoss ? 0.45 : 0.25;
    enemy.telegraphRatio = 0;
    enemy.counterWindow = false;
    this.hitstopTimer = isCounter ? 0.065 : 0.045;
    this.triggerShake(enemy.isBoss ? 5.5 : 3.5, enemy.isBoss ? 0.2 : 0.14);
    this.spawnParticles(
      enemy.x + enemy.w / 2,
      enemy.y + enemy.h / 2,
      isCounter ? '#fde047' : '#fb923c',
      enemy.isBoss ? 20 : 14,
      enemy.isBoss ? 125 : 100
    );

    if (enemy.hp <= 0) {
      enemy.alive = false;
      // Clear active beams belonging to defeated enemy
      this.beams = this.beams.filter((b) => b.ownerId !== enemy.id);
      this.rewardMonsterKill(enemy);
      if (enemy.isBoss) {
        this.onChapterBossDefeated(enemy);
      } else if (!this.findCombatDuelEnemy()) {
        // Enemy defeated — automatically resume running forward!
        this.combatStanceTimer = 0;
        this.hero.facing = 1;
      }
    } else {
      audioManager.playBossRoar();
      this.floatingTexts.push({
        x: enemy.x,
        y: enemy.y - 12,
        text: isCounter ? `CRIT -${amount}!` : `${enemy.hp} HP LEFT`,
        color: isCounter ? '#fde047' : '#fca5a5',
        life: 0.85,
      });
    }
    this.pushHud(true);
  }

  private onChapterBossDefeated(boss: RuntimeEnemy): void {
    const baseBonus = boss.kind === 'boss_eater' ? 30 : 18;
    const bonusCoins =
      this.character === 'ranger_zara'
        ? Math.ceil(baseBonus * 1.5)
        : this.character === 'queen_pixelia'
          ? Math.ceil(baseBonus * 1.25)
          : baseBonus;
    this.stageCoins += bonusCoins;
    this.combatStanceTimer = 0;
    this.spawnParticles(boss.x + boss.w / 2, boss.y + boss.h / 2, '#facc15', 38, 155);
    this.spawnParticles(boss.x + boss.w / 2, boss.y + boss.h / 2, '#ec4899', 24, 130);
    audioManager.playVictory();
    this.hero.facing = 1;
    if (this.stage.exit.hasQueen) {
      this.showBanner('QUEEN PIXELIA IS FREE! RUN TO HER!', 3.2);
    } else {
      this.showBanner(`${boss.bossName ?? 'BOSS'} DEFEATED! +${bonusCoins} COINS!`, 2.8);
    }
  }

  private rewardMonsterKill(enemy: RuntimeEnemy): void {
    const isDragon = enemy.kind.includes('dragon');
    const baseDrop = enemy.isBoss
      ? 12
      : isDragon
        ? 6
        : enemy.kind === 'soldier' || enemy.kind === 'archer'
          ? 4
          : enemy.kind === 'gargoyle' || enemy.kind === 'goblin'
            ? 3
            : 2;
    const coinDrop =
      this.character === 'ranger_zara'
        ? Math.ceil(baseDrop * 1.5)
        : this.character === 'queen_pixelia'
          ? Math.ceil(baseDrop * 1.25)
          : baseDrop;
    this.stageCoins += coinDrop;
    audioManager.playCoin();

    // Healing Elixir Power-Up + Queen Pixelia / Orc Krush Kill-Heal abilities!
    const elixirHeal = this.hasPowerUp('health_regen') ? (enemy.isBoss ? 50 : 35) : 0;
    const charKillHeal =
      this.character === 'queen_pixelia' ? 25 : this.character === 'orc_krush' ? 20 : 0;
    const totalHeal = elixirHeal + charKillHeal;
    if (totalHeal > 0 && this.hero.combatHp < this.hero.maxCombatHp) {
      const before = this.hero.combatHp;
      this.hero.combatHp = Math.min(this.hero.maxCombatHp, this.hero.combatHp + totalHeal);
      const gained = this.hero.combatHp - before;
      if (gained > 0) {
        if (elixirHeal > 0) {
          this.runUsedPowerUps.add('health_regen');
        }
        const healColor = this.character === 'queen_pixelia' ? '#f472b6' : '#4ade80';
        this.spawnParticles(this.hero.x + this.hero.w / 2, this.hero.y + 6, healColor, 12, 70);
        this.floatingTexts.push({
          x: this.hero.x - 10,
          y: this.hero.y - 22,
          text: `+${gained} HP`,
          color: healColor,
          life: 0.95,
        });
      }
    }

    const quip = isDragon
      ? `DRAGON SLAYED! +${coinDrop}c`
      : enemy.kind === 'soldier' || enemy.kind === 'archer'
        ? `GUARD DOWN! +${coinDrop}c`
        : `+${coinDrop} COINS`;
    this.floatingTexts.push({
      x: enemy.x - 6,
      y: enemy.y - 12,
      text: quip,
      color: '#fde047',
      life: 0.9,
    });
  }

  private executeAttack(targetId?: string): void {
    this.hero.anim = 'attack';
    this.hero.animLockTimer = 0.22;
    this.hero.squashX = 1.22;
    this.hero.squashY = 0.88;
    audioManager.playAttack();
    this.vibrate(18);

    const enemy = this.enemies.find((e) => e.id === targetId && e.alive);
    if (enemy) {
      // Plant hero in combat stance facing the enemy so they stop & duel cleanly!
      const heroCx = this.hero.x + this.hero.w / 2;
      const enemyCx = enemy.x + enemy.w / 2;
      this.hero.facing = enemyCx >= heroCx ? 1 : -1;
      this.combatStanceTimer = 0.6;

      let attackDmg = 1;
      if (
        this.character === 'shadow_kael' ||
        this.character === 'samurai_kenji' ||
        this.character === 'drake_ignis'
      ) {
        attackDmg = 2;
      } else if (
        this.character === 'paladin_rohan' &&
        (enemy.isBoss || enemy.kind.includes('dragon'))
      ) {
        attackDmg = 2;
      } else if (
        this.character === 'caveman_gronk' &&
        (enemy.kind === 'soldier' ||
          enemy.kind === 'archer' ||
          enemy.kind === 'goblin' ||
          enemy.kind === 'slime' ||
          enemy.kind === 'crab')
      ) {
        attackDmg = 2;
      }

      this.damageEnemy(enemy, attackDmg, false);

      // Keep crisp sword/hammer-duel spacing so enemy doesn't crowd into hero's body
      if (enemy.alive && enemy.kind !== 'boss_eater') {
        const pushDir = enemyCx >= heroCx ? 1 : -1;
        const pushDist =
          this.character === 'caveman_gronk'
            ? 24
            : this.character === 'knight_leo'
              ? 18
              : 10;
        if (Math.abs(enemyCx - heroCx) < 34) {
          enemy.x = Math.max(
            enemy.patrolMinX - 18,
            Math.min(enemy.patrolMaxX + 18, enemy.x + pushDir * pushDist)
          );
        }
        if (enemy.isBoss) {
          this.hero.invulnTimer = Math.max(this.hero.invulnTimer, 0.25);
        }
      }
    }
  }

  private executeCounter(targetId?: string): void {
    this.hero.anim = 'attack';
    this.hero.animLockTimer = 0.26;
    this.hero.squashX = 1.25;
    this.hero.squashY = 0.85;
    this.hitstopTimer = 0.065;
    audioManager.playCounter();
    this.vibrate(28);
    this.triggerShake(4.5, 0.2);
    this.triggerFlash('#fde047', 0.12);

    const healOrcOnCounter = () => {
      if (this.character === 'orc_krush' && this.hero.combatHp < this.hero.maxCombatHp) {
        const before = this.hero.combatHp;
        this.hero.combatHp = Math.min(this.hero.maxCombatHp, this.hero.combatHp + 20);
        const healed = this.hero.combatHp - before;
        if (healed > 0) {
          this.spawnParticles(this.hero.x + 8, this.hero.y + 6, '#84cc16', 10, 75);
          this.floatingTexts.push({
            x: this.hero.x - 6,
            y: this.hero.y - 26,
            text: `RAGE +${healed} HP`,
            color: '#bef264',
            life: 0.9,
          });
        }
      }
    };

    // 1. Reflect incoming projectile right back!
    const proj = this.projectiles.find(
      (p) => p.active && !p.reflected && (p.id === targetId || Math.abs(p.x - (this.hero.x + 7)) < 102)
    );
    if (proj) {
      proj.reflected = true;
      proj.vx = Math.abs(proj.vx) > 0 ? -proj.vx * 1.65 : 260;
      proj.vy = 0;
      healOrcOnCounter();
      this.spawnParticles(proj.x, proj.y, '#fef08a', 16, 120);
      this.floatingTexts.push({
        x: this.hero.x - 4,
        y: this.hero.y - 18,
        text: 'REFLECT!',
        color: '#fde047',
        life: 0.85,
      });
      return;
    }

    // 2. Counter enemy/boss during telegraph window!
    const target = this.enemies.find((e) => e.alive && (e.id === targetId || e.counterWindow));
    if (target) {
      this.hero.facing = target.x + target.w / 2 >= this.hero.x + this.hero.w / 2 ? 1 : -1;
      this.combatStanceTimer = 0.6;
      let dmg = target.isBoss ? 2 : target.hp;
      if (this.character === 'orc_krush' && target.isBoss) {
        dmg += 2;
      } else if (
        (this.character === 'shadow_kael' || this.character === 'samurai_kenji') &&
        target.isBoss
      ) {
        dmg += 1;
      } else if (
        this.character === 'paladin_rohan' &&
        (target.isBoss || target.kind.includes('dragon'))
      ) {
        dmg = Math.max(dmg, 3);
      }
      if (target.isBoss) {
        healOrcOnCounter();
      }
      this.damageEnemy(target, dmg, true);
      if (target.isBoss && target.alive) {
        this.hero.invulnTimer = Math.max(this.hero.invulnTimer, 0.45);
      }
    }
  }

  private executeSlide(): void {
    this.hero.slideTimer = SLIDE_DURATION;
    this.hero.anim = 'slide';
    this.hero.h = 10;
    this.hero.y += 8;
    audioManager.playSlide();
    this.vibrate(14);
    this.spawnParticles(this.hero.x, this.hero.y + 10, '#cbd5e1', 8, 55);
  }

  private executeFlourish(): void {
    this.hero.squashX = 1.14;
    this.hero.squashY = 0.88;
    audioManager.playFlourish();
    this.spawnParticles(this.hero.x + 7, this.hero.y - 2, '#fef08a', 5, 45);
  }

  private step(dt: number): void {
    this.time += dt;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      return;
    }

    const speedFactor = this.settings.practiceSpeed
      ? 0.78
      : this.challengeId === 'turbo_run'
        ? 1.2
        : 1.0;

    const simDt = dt * speedFactor;

    if (!this.finished && !this.failed) {
      this.elapsed += dt;
      // Passive health power-ups (Titan Heart & Healing Elixir) count as used once played while ON;
      // if toggled OFF (SAVED: OFF), they remain saved in inventory.
      if (this.hasPowerUp('vitality_boost')) {
        this.runUsedPowerUps.add('vitality_boost');
      }
      if (this.hasPowerUp('health_regen')) {
        this.runUsedPowerUps.add('health_regen');
      }
    }

    if (this.bannerTimer > 0) {
      this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      if (this.bannerTimer <= 0) this.bannerText = null;
    }

    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.flashTimer > 0) this.flashTimer = Math.max(0, this.flashTimer - dt);
    if (this.actionCooldownTimer > 0) this.actionCooldownTimer = Math.max(0, this.actionCooldownTimer - dt);
    if (this.reverseCooldownTimer > 0) this.reverseCooldownTimer = Math.max(0, this.reverseCooldownTimer - dt);
    if (this.inputBufferTimer > 0) this.inputBufferTimer = Math.max(0, this.inputBufferTimer - dt);
    if (this.freezeTimer > 0) {
      this.freezeTimer = Math.max(0, this.freezeTimer - dt);
      if (this.freezeTimer <= 0) this.freezeUsedChrono = false;
    }
    if (this.hero.invulnTimer > 0) this.hero.invulnTimer = Math.max(0, this.hero.invulnTimer - dt);
    if (this.hero.animLockTimer > 0) this.hero.animLockTimer = Math.max(0, this.hero.animLockTimer - dt);
    if (this.combatStanceTimer > 0) this.combatStanceTimer = Math.max(0, this.combatStanceTimer - dt);
    if (this.combatHudTimer > 0) this.combatHudTimer = Math.max(0, this.combatHudTimer - dt);

    this.hero.squashX += (1 - this.hero.squashX) * Math.min(1, dt * 14);
    this.hero.squashY += (1 - this.hero.squashY) * Math.min(1, dt * 14);

    this.updateParticles(dt);

    if (this.finished || this.failed) {
      this.pushHud(false);
      return;
    }

    const worldFrozen = this.freezeTimer > 0;
    this.updatePlatforms(simDt, worldFrozen);
    this.updatePopupSpikes(simDt, worldFrozen);
    this.updateFallingTraps(simDt, worldFrozen);
    this.updateCratesAndGates(simDt);
    this.updatePortals(simDt);
    this.updateCrushers(simDt, worldFrozen);
    this.updateEnemiesAndBoss(simDt, worldFrozen);
    this.updateProjectilesAndBeams(simDt, worldFrozen);

    this.updateHero(simDt);

    // Check if hero entered the Chapter Boss Arena (located in the Final Environment)!
    const activeBoss = this.getActiveBoss();
    const arenaStart = this.stage.bossArenaStartX ?? (this.stage.isBossStage ? 0 : this.stage.width - 410);
    if (activeBoss && !this.bossEngaged && this.hero.x >= arenaStart - 20) {
      this.bossEngaged = true;
      audioManager.setMusicTheme('boss');
      audioManager.playBossRoar();
      this.showBanner(`BOSS: ${activeBoss.bossName ?? 'GUARDIAN'}!`, 2.6);
      this.pushHud(true);
    }

    // Track whether player is actively in combat or just took Air-Drop fall damage
    this.inCombat =
      this.bossEngaged ||
      this.combatStanceTimer > 0 ||
      this.combatHudTimer > 0 ||
      this.enemies.some((e) => e.alive && Math.abs(e.x - this.hero.x) < 230) ||
      this.projectiles.some((p) => p.active) ||
      this.beams.some((b) => b.active);

    // Healing Elixir Power-Up & King Blop Jelly Bounce: Steady passive HP regeneration!
    const hasElixirRegen = this.hasPowerUp('health_regen');
    const hasSlimeRegen = this.character === 'slime_king_blop';
    if (
      (hasElixirRegen || hasSlimeRegen) &&
      this.hero.combatHp > 0 &&
      this.hero.combatHp < this.hero.maxCombatHp
    ) {
      const rate =
        (hasElixirRegen ? (this.inCombat ? 4.5 : 10.5) : 0) + (hasSlimeRegen ? 3.5 : 0);
      this.regenAccum += simDt * rate;
      this.regenVisualTimer += simDt;
      if (this.regenAccum >= 1) {
        const healInt = Math.floor(this.regenAccum);
        this.regenAccum -= healInt;
        this.hero.combatHp = Math.min(this.hero.maxCombatHp, this.hero.combatHp + healInt);
        if (hasElixirRegen) {
          this.runUsedPowerUps.add('health_regen');
        }
        if (this.regenVisualTimer >= 1.35) {
          this.regenVisualTimer = 0;
          this.spawnParticles(this.hero.x + this.hero.w / 2, this.hero.y + 8, '#4ade80', 4, 38);
        }
      }
    } else {
      this.regenAccum = 0;
    }

    // Royal Shield Power-Up: Regenerate shield every 12 seconds after being used in-game!
    if (
      this.hasPowerUp('shield_charm') &&
      this.challengeId !== 'one_life' &&
      !this.hero.hasShield &&
      this.shieldRegenTimer > 0
    ) {
      this.shieldRegenTimer = Math.max(0, this.shieldRegenTimer - dt);
      if (this.shieldRegenTimer <= 0) {
        this.hero.hasShield = true;
        audioManager.playStar();
        this.spawnParticles(this.hero.x + this.hero.w / 2, this.hero.y + this.hero.h / 2, '#fde047', 14, 85);
        this.floatingTexts.push({
          x: this.hero.x - 14,
          y: this.hero.y - 18,
          text: 'SHIELD READY!',
          color: '#fde047',
          life: 0.95,
        });
        this.pushHud(true);
      }
    }

    this.activeCandidate = this.computeResolver();
    this.tryExecuteBufferedAction();

    this.checkCollectiblesAndChickens(simDt);
    this.checkHazardsAndExit(simDt);

    // Clamp camera cleanly within the active Environment Zone so worlds never bleed into each other!
    const env = this.getCurrentEnv();
    const minCamX = env.startX;
    const maxCamX = Math.max(env.startX, env.endX - LOGICAL_W);
    const targetCam =
      this.bossEngaged && activeBoss
        ? Math.max(minCamX, Math.min(maxCamX, arenaStart - 16))
        : Math.max(minCamX, Math.min(maxCamX, this.hero.x - 115));
    this.camX += (targetCam - this.camX) * Math.min(1, dt * 7.5);
    this.camX = Math.max(minCamX, Math.min(maxCamX, this.camX));

    if (this.mode === 'endless') {
      const dist = Math.floor(this.endlessLoops * 280 + this.hero.x / 16);
      if (dist > this.endlessDistance) this.endlessDistance = dist;
    }

    this.pushHud(false);
  }

  private updatePlatforms(dt: number, frozen: boolean): void {
    const heroCx = this.hero.x + this.hero.w / 2;
    for (const p of this.platforms) {
      p.prevX = p.x;
      p.prevY = p.y;
      if (p.kind === 'moving' && !frozen) {
        p.phase += dt * p.moveSpeed;
        if (p.moveAxis === 'y') {
          p.y = p.baseY + Math.sin(p.phase) * p.moveRange;
        } else if (p.moveAxis === 'x') {
          p.x = p.baseX + Math.sin(p.phase) * p.moveRange;
        }
      } else if (p.kind === 'crumble' && !frozen) {
        if (p.crumbleState === 'solid') {
          const distAhead = (p.x - heroCx) * this.hero.facing;
          const onTop =
            heroCx >= p.x - 4 &&
            heroCx <= p.x + p.w + 4 &&
            Math.abs(this.hero.y + this.hero.h - p.y) < 12;
          if (onTop || (distAhead >= -6 && distAhead <= 46)) {
            p.crumbleState = 'shaking';
            p.crumbleTimer = p.crumbleDelay;
            audioManager.playCrumble();
            this.spawnParticles(p.x + p.w / 2, p.y + 4, '#f59e0b', 8, 55);
            this.floatingTexts.push({
              x: p.x,
              y: p.y - 14,
              text: 'CRACK!',
              color: '#fb923c',
              life: 0.65,
            });
          }
        } else if (p.crumbleState === 'shaking') {
          p.crumbleTimer -= dt;
          if (p.crumbleTimer <= 0) {
            p.crumbleState = 'vanished';
            p.crumbleTimer = 3.2;
            this.spawnParticles(p.x + p.w / 2, p.y + 6, '#92400e', 14, 75);
          }
        } else if (p.crumbleState === 'vanished') {
          p.crumbleTimer -= dt;
          if (p.crumbleTimer <= 0) {
            p.crumbleState = 'solid';
          }
        }
      }
    }
  }

  private updatePopupSpikes(dt: number, frozen: boolean): void {
    if (frozen) return;
    const heroCx = this.hero.x + this.hero.w / 2;
    for (const ps of this.popupSpikes) {
      if (!ps.armed) continue;
      if (ps.state === 'hidden') {
        const ahead = (ps.x - heroCx) * this.hero.facing;
        const dy = Math.abs(this.hero.y + this.hero.h - (ps.y + 8));
        if (ahead >= 4 && ahead <= ps.triggerRange && dy <= 48) {
          ps.state = 'warning';
          ps.timer = 0.28;
          audioManager.playTrapPopup();
          this.spawnParticles(ps.x + ps.w / 2, ps.y + 6, '#fbbf24', 7, 55);
          this.floatingTexts.push({
            x: ps.x - 4,
            y: ps.y - 16,
            text: 'TRAP!',
            color: '#facc15',
            life: 0.65,
          });
        }
      } else if (ps.state === 'warning') {
        ps.timer -= dt;
        if (ps.timer <= 0) {
          ps.state = 'up';
          this.triggerShake(2.5, 0.12);
          this.spawnParticles(ps.x + ps.w / 2, ps.y + 4, '#ef4444', 8, 65);
        }
      }
    }
  }

  private updateFallingTraps(dt: number, frozen: boolean): void {
    if (frozen) return;
    const heroCx = this.hero.x + this.hero.w / 2;
    for (const ft of this.fallingTraps) {
      if (!ft.armed) continue;
      if (ft.state === 'idle') {
        const ahead = (ft.x + ft.w / 2 - heroCx) * this.hero.facing;
        if (ahead >= 6 && ahead <= ft.triggerRange) {
          ft.state = 'warning';
          ft.timer = 0.34;
          audioManager.playCrumble();
          this.spawnParticles(ft.x + ft.w / 2, ft.y + ft.h, '#94a3b8', 6, 45);
          this.floatingTexts.push({
            x: ft.x - 8,
            y: ft.y + ft.h + 4,
            text: 'WATCH OUT!',
            color: '#f87171',
            life: 0.7,
          });
        }
      } else if (ft.state === 'warning') {
        ft.timer -= dt;
        if (ft.timer <= 0) {
          ft.state = 'falling';
          ft.vy = 60;
        }
      } else if (ft.state === 'falling') {
        ft.vy = Math.min(460, ft.vy + 980 * dt);
        ft.y += ft.vy * dt;
        if (ft.y + ft.h >= ft.floorY) {
          ft.y = ft.floorY - ft.h;
          ft.state = 'landed';
          ft.vy = 0;
          audioManager.playRockFall();
          this.triggerShake(4, 0.18);
          this.spawnParticles(ft.x + ft.w / 2, ft.floorY, '#cbd5e1', 12, 85);
        }
      }
    }
  }

  private updateCratesAndGates(dt: number): void {
    for (const c of this.crates) {
      if (c.pushed && c.x < c.targetX) {
        c.x = Math.min(c.targetX, c.x + 175 * dt);
        if (c.switchX !== undefined && !c.switchTriggered && c.x >= c.switchX - 8) {
          c.switchTriggered = true;
          this.openGate(c.linkedGateId);
          this.floatingTexts.push({
            x: c.x,
            y: c.y - 12,
            text: 'CLICK!',
            color: '#4ade80',
            life: 0.7,
          });
        }
      }
    }
    for (const g of this.gates) {
      if (g.open && g.openProgress < 1) {
        g.openProgress = Math.min(1, g.openProgress + dt * 3.2);
        g.y = g.baseY - g.openProgress * (g.h + 4);
      }
    }
  }

  private updatePortals(dt: number): void {
    for (const pt of this.portals) {
      if (pt.cooldown > 0) pt.cooldown = Math.max(0, pt.cooldown - dt);
      // Auto-enter Gold Zone Transition Portals upon contact so players transition seamlessly between Environments!
      if (
        pt.isZonePortal &&
        pt.cooldown <= 0 &&
        this.aabbOverlap(this.hero.x, this.hero.y, this.hero.w, this.hero.h, pt.x - 2, pt.y, pt.w + 4, pt.h)
      ) {
        this.enterZonePortal(pt);
        return;
      }
    }

    for (const trap of this.portalTraps) {
      if (trap.cooldown > 0) trap.cooldown = Math.max(0, trap.cooldown - dt);
      if (
        trap.armed &&
        trap.cooldown <= 0 &&
        this.aabbOverlap(
          this.hero.x + 2,
          this.hero.y + 2,
          this.hero.w - 4,
          this.hero.h - 2,
          trap.x + 2,
          trap.y + 2,
          trap.w - 4,
          trap.h - 2
        )
      ) {
        if (this.hero.invulnTimer > 0) {
          trap.cooldown = 1.0;
          continue;
        }
        if (this.hero.hasShield) {
          trap.cooldown = 3.2;
          this.consumeShieldBlock('TRAP BLOCKED!', -120, 1.25);
          continue;
        }
        this.triggerPortalTrap(trap);
        return;
      }
    }
  }

  private updateCrushers(dt: number, frozen: boolean): void {
    if (frozen) return;
    for (const cr of this.crushers) {
      if (this.stage.isBossStage && this.getBossHp() > 5) continue;
      if (cr.mode === 'stomp') {
        cr.y += cr.speed * cr.dir * dt;
        if (cr.y >= cr.maxPos) {
          cr.y = cr.maxPos;
          cr.dir = -1;
          this.spawnParticles(cr.x + cr.w / 2, cr.y + cr.h, '#94a3b8', 5, 45);
        } else if (cr.y <= cr.minPos) {
          cr.y = cr.minPos;
          cr.dir = 1;
        }
      } else if (cr.mode === 'rolling') {
        cr.x += cr.speed * cr.dir * dt;
        if (cr.x >= cr.maxPos) {
          cr.x = cr.maxPos;
          cr.dir = -1;
        } else if (cr.x <= cr.minPos) {
          cr.x = cr.minPos;
          cr.dir = 1;
        }
      }
    }
  }

  private spawnProjectile(
    owner: RuntimeEnemy,
    kind: RuntimeProjectile['kind'],
    speed: number,
    damage: number,
    yOffset = 0
  ): void {
    const dir = this.hero.x < owner.x ? -1 : 1;
    this.projSeq++;
    this.projectiles.push({
      id: `p_${this.projSeq}`,
      ownerId: owner.id,
      kind,
      x: dir < 0 ? owner.x - 4 : owner.x + owner.w + 4,
      y: owner.y + owner.h / 2 + yOffset,
      vx: dir * speed,
      vy: 0,
      damage,
      reflected: false,
      active: true,
      life: 4.0,
    });
  }

  private updateEnemiesAndBoss(dt: number, frozen: boolean): void {
    for (const e of this.enemies) {
      if (!e.alive) continue;

      if (e.state === 'hit') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.state = 'patrol';
          e.attackCooldown = e.isBoss ? 0.95 : 1.3;
        }
        continue;
      }

      if (frozen && !e.isBoss) continue;

      const distToHero = Math.abs(e.x + e.w / 2 - (this.hero.x + this.hero.w / 2));
      const engageRange = e.isBoss ? 340 : 215;

      if (e.attackCooldown > 0) {
        e.attackCooldown = Math.max(0, e.attackCooldown - dt);
      }

      // ── 1. FINAL BOSS: THE BUTTON EATER ──
      if (e.kind === 'boss_eater') {
        if (!this.bossEngaged && distToHero > 340) continue;
        if (e.state === 'patrol') {
          e.telegraphRatio = 0;
          e.counterWindow = false;
          if (e.attackCooldown <= 0) {
            e.state = 'telegraph';
            e.stateTimer = e.hp <= 4 ? 0.72 : 0.92;
            audioManager.playBossRoar();
          }
        } else if (e.state === 'telegraph') {
          const total = e.hp <= 4 ? 0.72 : 0.92;
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / total);
          e.counterWindow = e.telegraphRatio > 0.55;
          if (e.stateTimer <= 0) {
            e.state = 'patrol';
            e.telegraphRatio = 0;
            e.counterWindow = false;
            e.attackCooldown = e.hp <= 4 ? 1.25 : 1.65;
            // Alternate Energy Orb + Flamethrower blast in final phase!
            if (e.hp <= 5 && Math.random() < 0.42) {
              audioManager.playFlamethrower();
              this.beams.push({
                id: `beam_${++this.projSeq}`,
                ownerId: e.id,
                kind: 'flamethrower',
                x: e.x - 135,
                y: 196 - 24,
                w: 135,
                h: 22,
                warningTimer: 0.15,
                activeTimer: 0.85,
                damage: 28,
                active: true,
              });
            } else {
              this.spawnProjectile(e, 'boss_orb', e.hp <= 4 ? 158 : 132, 28, 6);
            }
          }
        }
        continue;
      }

      // ── 2. ELEMENTAL DRAGONS (Fire, Ice, Storm, Shadow) — Regular & Chapter Boss! ──
      const isDragon =
        e.kind === 'dragon' ||
        e.kind === 'fire_dragon' ||
        e.kind === 'ice_dragon' ||
        e.kind === 'storm_dragon' ||
        e.kind === 'shadow_dragon';

      if (isDragon) {
        // Hover smoothly
        e.y = e.baseY + Math.sin(this.time * 4.2 + e.x * 0.02) * (e.isBoss ? 10 : 8);

        if (e.state === 'patrol') {
          const holdDist = e.isBoss ? 72 : 58;
          if (distToHero <= holdDist) {
            e.facing = this.hero.x < e.x ? -1 : 1;
          } else {
            e.x += e.facing * (e.isBoss ? 32 : 36) * dt;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
          e.telegraphRatio = 0;
          e.counterWindow = false;

          if (distToHero < engageRange && e.attackCooldown <= 0) {
            e.facing = this.hero.x < e.x ? -1 : 1;
            e.state = 'telegraph';
            e.stateTimer = e.isBoss ? 0.8 : 0.72;
            audioManager.playDragonFire();
          }
        } else if (e.state === 'telegraph') {
          const total = e.isBoss ? 0.8 : 0.72;
          e.facing = this.hero.x < e.x ? -1 : 1;
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / total);
          e.counterWindow = e.telegraphRatio > 0.42;

          if (e.stateTimer <= 0) {
            e.telegraphRatio = 0;
            e.counterWindow = false;
            e.state = 'patrol';
            e.attackCooldown = e.isBoss ? 1.55 : 2.1;

            if (e.specialAttack === 'flamethrower' || e.kind === 'fire_dragon' || e.kind === 'dragon') {
              // ROARING FLAMETHROWER STREAM!
              audioManager.playFlamethrower();
              const beamW = e.isBoss ? 132 : 98;
              const bx = e.facing < 0 ? e.x - beamW + 4 : e.x + e.w - 4;
              this.beams.push({
                id: `beam_${++this.projSeq}`,
                ownerId: e.id,
                kind: 'flamethrower',
                x: bx,
                y: Math.min(176, e.y + Math.round(e.h * 0.35)),
                w: beamW,
                h: 20,
                warningTimer: 0.05,
                activeTimer: e.isBoss ? 0.92 : 0.78,
                damage: e.isBoss ? 26 : 22,
                active: true,
              });
              this.floatingTexts.push({
                x: e.x - 8,
                y: e.y - 14,
                text: 'FLAMETHROWER!',
                color: '#fb923c',
                life: 0.8,
              });
            } else if (e.specialAttack === 'ice_shards' || e.kind === 'ice_dragon') {
              // FROST SHARD VOLLEY!
              audioManager.playIceShot();
              this.spawnProjectile(e, 'ice_shard', e.isBoss ? 156 : 138, e.isBoss ? 24 : 20, 4);
              if (e.isBoss) {
                this.spawnProjectile(e, 'ice_shard', 124, 22, -6);
              }
              this.floatingTexts.push({
                x: e.x - 4,
                y: e.y - 14,
                text: 'ICE SHARD!',
                color: '#38bdf8',
                life: 0.75,
              });
            } else if (e.specialAttack === 'lightning' || e.kind === 'storm_dragon') {
              // LIGHTNING BOLT STRIKE ahead of hero!
              audioManager.playLightning();
              const strikeX = Math.round(this.hero.x + this.hero.facing * 26);
              this.beams.push({
                id: `beam_${++this.projSeq}`,
                ownerId: e.id,
                kind: 'lightning',
                x: strikeX - 12,
                y: 28,
                w: 24,
                h: 170,
                warningTimer: 0.52,
                activeTimer: 0.38,
                damage: e.isBoss ? 28 : 22,
                active: true,
              });
              this.floatingTexts.push({
                x: e.x - 4,
                y: e.y - 14,
                text: 'THUNDERBOLT!',
                color: '#fde047',
                life: 0.8,
              });
            } else {
              // SHADOW DRAGON — DARK PLASMA ORB!
              audioManager.playBossRoar();
              this.spawnProjectile(e, 'dark_orb', e.isBoss ? 148 : 130, e.isBoss ? 26 : 22, 2);
              this.floatingTexts.push({
                x: e.x - 4,
                y: e.y - 14,
                text: 'VOID ORB!',
                color: '#e879f9',
                life: 0.8,
              });
            }
          }
        }
        continue;
      }

      // ── 3. CASTLE MILITARY SOLDIER (Pikeman / Sipahi — Spear Rush!) ──
      if (e.kind === 'soldier') {
        if (e.state === 'patrol') {
          const holdDist = e.isBoss ? 56 : 42;
          if (distToHero <= holdDist) {
            e.facing = this.hero.x < e.x ? -1 : 1;
          } else {
            e.x += e.facing * (e.isBoss ? 38 : 30) * dt;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
          e.telegraphRatio = 0;
          e.counterWindow = false;
          if (distToHero < (e.isBoss ? 135 : 108) && e.attackCooldown <= 0) {
            e.facing = this.hero.x < e.x ? -1 : 1;
            e.state = 'telegraph';
            e.stateTimer = 0.62;
            this.floatingTexts.push({
              x: e.x - 4,
              y: e.y - 12,
              text: 'HALT!',
              color: '#fca5a5',
              life: 0.6,
            });
          }
        } else if (e.state === 'telegraph') {
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / 0.62);
          e.counterWindow = e.telegraphRatio > 0.35;
          if (e.stateTimer <= 0) {
            e.state = 'charge';
            e.counterWindow = false;
            e.telegraphRatio = 0;
            e.stateTimer = 0.45;
            audioManager.playAttack();
          }
        } else if (e.state === 'charge') {
          e.x += e.facing * (e.isBoss ? 112 : 94) * dt;
          e.x = Math.max(e.patrolMinX - 24, Math.min(e.patrolMaxX + 24, e.x));
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'patrol';
            e.attackCooldown = e.isBoss ? 1.2 : 1.7;
          }
        }
        continue;
      }

      // ── 4. CASTLE CROSSBOW ARCHER SOLDIER (Arrow Shot!) ──
      if (e.kind === 'archer') {
        e.facing = this.hero.x < e.x ? -1 : 1;
        if (e.state === 'patrol') {
          e.telegraphRatio = 0;
          e.counterWindow = false;
          if (distToHero < 225 && e.attackCooldown <= 0) {
            e.state = 'telegraph';
            e.stateTimer = 0.64;
          }
        } else if (e.state === 'telegraph') {
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / 0.64);
          e.counterWindow = e.telegraphRatio > 0.4;
          if (e.stateTimer <= 0) {
            e.state = 'patrol';
            e.telegraphRatio = 0;
            e.counterWindow = false;
            e.attackCooldown = e.isBoss ? 1.4 : 2.15;
            audioManager.playArrowShot();
            this.spawnProjectile(e, 'arrow', e.isBoss ? 175 : 155, 20, -2);
          }
        }
        continue;
      }

      // ── 5. GARGOYLE (Swoop Dive Slam!) ──
      if (e.kind === 'gargoyle') {
        e.x += e.facing * 32 * dt;
        if (e.x <= e.patrolMinX) e.facing = 1;
        if (e.x >= e.patrolMaxX) e.facing = -1;
        if (e.state === 'patrol') {
          e.y += (e.baseY - e.y) * Math.min(1, dt * 4);
          e.telegraphRatio = 0;
          e.counterWindow = false;
          if (distToHero < 115 && e.attackCooldown <= 0) {
            e.state = 'telegraph';
            e.stateTimer = 0.55;
            e.facing = this.hero.x < e.x ? -1 : 1;
          }
        } else if (e.state === 'telegraph') {
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / 0.55);
          e.counterWindow = e.telegraphRatio > 0.35;
          if (e.stateTimer <= 0) {
            e.state = 'charge';
            e.counterWindow = false;
            e.telegraphRatio = 0;
            e.stateTimer = 0.52;
            audioManager.playAttack();
          }
        } else if (e.state === 'charge') {
          e.y += (174 - e.y) * Math.min(1, dt * 11);
          e.x += e.facing * 68 * dt;
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'patrol';
            e.attackCooldown = e.isBoss ? 1.3 : 1.9;
          }
        }
        continue;
      }

      // ── 6. GOBLIN KNIGHT & CLOCKWORK CRAB (Axe/Claw Charge!) ──
      if (e.kind === 'crab' || e.kind === 'goblin') {
        if (e.state === 'patrol') {
          const holdDist = e.isBoss ? 54 : 40;
          if (distToHero <= holdDist) {
            e.facing = this.hero.x < e.x ? -1 : 1;
          } else {
            e.x += e.facing * (e.kind === 'goblin' ? 34 : 26) * dt;
            if (e.x <= e.patrolMinX) e.facing = 1;
            if (e.x >= e.patrolMaxX) e.facing = -1;
          }
          e.telegraphRatio = 0;
          e.counterWindow = false;
          if (distToHero < 95 && e.attackCooldown <= 0) {
            e.state = 'telegraph';
            e.stateTimer = 0.58;
            e.facing = this.hero.x < e.x ? -1 : 1;
          }
        } else if (e.state === 'telegraph') {
          e.stateTimer -= dt;
          e.telegraphRatio = 1 - Math.max(0, e.stateTimer / 0.58);
          e.counterWindow = e.telegraphRatio > 0.36;
          if (e.stateTimer <= 0) {
            e.state = 'charge';
            e.counterWindow = false;
            e.telegraphRatio = 0;
            e.stateTimer = 0.48;
          }
        } else if (e.state === 'charge') {
          e.x += e.facing * (e.isBoss ? 102 : 86) * dt;
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'patrol';
            e.attackCooldown = e.isBoss ? 1.15 : 1.75;
          }
        }
        continue;
      }

      // ── 7. PHANTOM WISP (Ghostly Spark Orb!) ──
      if (e.kind === 'wisp') {
        e.x += e.facing * 28 * dt;
        if (e.x <= e.patrolMinX) e.facing = 1;
        if (e.x >= e.patrolMaxX) e.facing = -1;
        e.y = e.baseY + Math.sin(this.time * 5.5 + e.x * 0.04) * 10;
        if (distToHero < 185 && e.attackCooldown <= 0) {
          e.attackCooldown = 2.4;
          audioManager.playIceShot();
          this.spawnProjectile(e, 'wisp_orb', 124, 20, 0);
        }
        continue;
      }

      // ── 8. SLIME / PIGEON / CRUSHER BOT ──
      if (e.kind === 'slime') {
        if (distToHero <= 38) {
          e.facing = this.hero.x < e.x ? -1 : 1;
        } else {
          e.x += e.facing * 28 * dt;
          if (e.x <= e.patrolMinX) {
            e.x = e.patrolMinX;
            e.facing = 1;
            e.state = 'dizzy';
            e.stateTimer = 0.45;
          } else if (e.x >= e.patrolMaxX) {
            e.x = e.patrolMaxX;
            e.facing = -1;
            e.state = 'dizzy';
            e.stateTimer = 0.45;
          }
        }
        if (e.stateTimer > 0) {
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) e.state = 'patrol';
        }
      } else if (e.kind === 'pigeon') {
        if (distToHero <= 40) {
          e.facing = this.hero.x < e.x ? -1 : 1;
        } else {
          e.x += e.facing * 32 * dt;
          if (e.x <= e.patrolMinX) e.facing = 1;
          if (e.x >= e.patrolMaxX) e.facing = -1;
        }
      } else if (e.kind === 'crusher_bot') {
        e.stateTimer += dt;
        const cycle = e.stateTimer % 2.2;
        e.telegraphRatio = cycle > 1.1 ? Math.min(1, (cycle - 1.1) / 0.7) : 0;
      }
    }
  }

  private updateProjectilesAndBeams(dt: number, frozen: boolean): void {
    // 1. Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (!p.active) {
        this.projectiles.splice(i, 1);
        continue;
      }
      if (!frozen || p.reflected) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }
      if (p.life <= 0 || p.x < this.camX - 80 || p.x > this.stage.width + 80) {
        p.active = false;
        continue;
      }

      if (p.reflected) {
        // Reflected projectile slams back into enemies / boss!
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (this.aabbOverlap(p.x - 6, p.y - 6, 12, 12, e.x, e.y, e.w, e.h)) {
            p.active = false;
            this.damageEnemy(e, e.isBoss ? 2 : e.hp, true);
            break;
          }
        }
      } else if (
        this.aabbOverlap(p.x - 5, p.y - 5, 10, 10, this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 4)
      ) {
        p.active = false;
        this.damageHeroCombat(p.damage, p.kind === 'arrow' ? 'ARROW HIT!' : 'MAGIC HIT!');
      }
    }

    // 2. Flamethrower & Lightning Special Attack Beams
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      if (!b.active) {
        this.beams.splice(i, 1);
        continue;
      }
      if (b.warningTimer > 0) {
        b.warningTimer = Math.max(0, b.warningTimer - dt);
        continue;
      }
      b.activeTimer -= dt;
      if (b.activeTimer <= 0) {
        b.active = false;
        continue;
      }
      if (
        this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 4, b.x, b.y, b.w, b.h)
      ) {
        if (b.kind === 'flamethrower' && this.character === 'drake_ignis') {
          this.hero.invulnTimer = Math.max(this.hero.invulnTimer, 0.35);
          this.spawnParticles(this.hero.x + 8, this.hero.y + 8, '#facc15', 6, 55);
          this.floatingTexts.push({
            x: this.hero.x - 10,
            y: this.hero.y - 16,
            text: 'FIRE IMMUNE!',
            color: '#facc15',
            life: 0.7,
          });
        } else {
          this.damageHeroCombat(b.damage, b.kind === 'flamethrower' ? 'BURNED!' : 'ZAPPED!');
        }
      }
    }
  }

  private updateHero(dt: number): void {
    if (this.hero.slideTimer > 0) {
      this.hero.slideTimer = Math.max(0, this.hero.slideTimer - dt);
      if (this.hero.slideTimer <= 0) {
        this.hero.h = 18;
        this.hero.y -= 8;
      }
    }

    const activeBoss = this.getActiveBoss();
    const bossAlive = Boolean(activeBoss);

    // Explicit turn pads
    if (this.stage.turnPads) {
      for (const tp of this.stage.turnPads) {
        if (!bossAlive && tp.dir === -1) continue;
        if (Math.abs(this.hero.x - tp.x) < 10) {
          this.hero.facing = tp.dir;
        }
      }
    }

    // Automatic Boss Arena left-edge safety boundary
    if (this.bossEngaged && activeBoss) {
      const arenaLeft = (this.stage.bossArenaStartX ?? this.stage.width - 410) + 12;
      if (this.hero.x < arenaLeft) {
        this.hero.x = arenaLeft;
        this.hero.facing = 1;
      }
    }

    const endlessBoost = this.mode === 'endless' ? Math.min(34, this.endlessDistance * 0.04) : 0;
    const zaraSpeedMult = this.character === 'ranger_zara' ? 1.08 : 1.0;
    const speed =
      (this.stage.heroSpeed + endlessBoost) *
      zaraSpeedMult *
      (this.hero.slideTimer > 0 ? 1.18 : 1.0);
    let desiredVx = this.hero.facing * speed;

    // STAND-AND-FIGHT DUEL STANCE: Stop in place when engaging a soldier, monster, dragon, or boss!
    const engagedEnemy = this.findCombatDuelEnemy();
    if (engagedEnemy) {
      const heroCx = this.hero.x + this.hero.w / 2;
      const enemyCx = engagedEnemy.x + engagedEnemy.w / 2;
      this.hero.facing = enemyCx >= heroCx ? 1 : -1;
      if (!this.hero.grounded && this.dodgeVx !== 0) {
        desiredVx = this.dodgeVx;
      } else {
        desiredVx = 0;
      }
    }

    for (const c of this.crates) {
      if (c.pushed || c.decoy) continue;
      const touchingFront =
        this.hero.facing > 0 &&
        this.hero.x + this.hero.w >= c.x - 2 &&
        this.hero.x < c.x + c.w &&
        this.hero.y + this.hero.h > c.y + 2 &&
        this.hero.y < c.y + c.h;
      if (touchingFront) desiredVx = 0;
    }
    for (const g of this.gates) {
      if (g.open) continue;
      if (
        this.hero.facing > 0 &&
        this.hero.x + this.hero.w >= g.x - 2 &&
        this.hero.x < g.x + 12 &&
        this.hero.y + this.hero.h > g.y &&
        this.hero.y < g.y + g.h
      ) {
        desiredVx = 0;
      }
    }

    this.hero.vx = desiredVx;
    const prevX = this.hero.x;
    const prevY = this.hero.y;
    this.hero.x += this.hero.vx * dt;

    const env = this.getCurrentEnv();
    const minHeroX = env.startX + 8;
    if (this.hero.x < minHeroX) {
      this.hero.x = minHeroX;
      if (this.hero.facing === -1) this.hero.facing = 1;
    }

    // Keep hero safely inside non-final Environment so they always pass through the Zone Portal
    const totalEnvs = this.stage.environments?.length ?? 1;
    if (this.currentEnvIndex < totalEnvs - 1 && this.hero.x + this.hero.w > env.endX - 6) {
      const zonePortal = this.portals.find(
        (pt) => pt.isZonePortal && pt.x >= env.startX && pt.x <= env.endX
      );
      if (zonePortal && zonePortal.cooldown <= 0) {
        this.enterZonePortal(zonePortal);
        return;
      }
      this.hero.x = env.endX - 6 - this.hero.w;
    }

    for (const p of this.platforms) {
      if (p.kind === 'secret_wall' || p.crumbleState === 'vanished') continue;
      if (this.aabbOverlap(this.hero.x, this.hero.y, this.hero.w, this.hero.h, p.x, p.y, p.w, p.h)) {
        if (p.kind === 'low_ceiling') {
          if (this.hero.invulnTimer > 0) {
            if (this.hero.slideTimer <= 0) {
              this.hero.slideTimer = SLIDE_DURATION;
              this.hero.h = 10;
              this.hero.y = p.y + p.h + 1;
            }
          } else if (this.hero.hasShield) {
            this.hero.slideTimer = SLIDE_DURATION;
            this.hero.h = 10;
            this.hero.y = p.y + p.h + 1;
            this.consumeShieldBlock('SHIELD SAVED!', 0, 1.4);
          } else {
            this.instantTrapDeath('HEAD BONK!');
            return;
          }
        } else if (prevX + this.hero.w <= p.x + 4) {
          this.hero.x = p.x - this.hero.w;
        } else if (prevX >= p.x + p.w - 4) {
          this.hero.x = p.x + p.w;
        }
      }
    }

    const wasGrounded = this.hero.grounded;
    this.hero.vy = Math.min(440, this.hero.vy + GRAVITY * dt);
    this.hero.y += this.hero.vy * dt;
    this.hero.grounded = false;

    for (const p of this.platforms) {
      if (p.kind === 'secret_wall' || p.crumbleState === 'vanished') continue;
      if (this.aabbOverlap(this.hero.x, this.hero.y, this.hero.w, this.hero.h, p.x, p.y, p.w, p.h)) {
        if (this.hero.vy >= 0 && prevY + this.hero.h <= p.y + 10) {
          this.hero.y = p.y - this.hero.h;
          this.hero.vy = 0;
          this.hero.grounded = true;
          this.hero.x += p.x - p.prevX;
          this.hero.y += p.y - p.prevY;
          if (!wasGrounded) {
            this.hero.squashX = 1.2;
            this.hero.squashY = 0.82;
            this.spawnParticles(this.hero.x + 7, this.hero.y + this.hero.h, '#e2e8f0', 4, 36);
            // Air-Drop Fall Damage when slammed down from a Portal Trap mid-air warp!
            if (this.airTeleportDrop) {
              this.airTeleportDrop = false;
              this.combatHudTimer = 3.2;
              if (this.character === 'slime_king_blop' || this.character === 'drake_ignis') {
                this.spawnParticles(this.hero.x + 7, this.hero.y + this.hero.h, '#4ade80', 10, 75);
                this.floatingTexts.push({
                  x: this.hero.x - 10,
                  y: this.hero.y - 14,
                  text: this.character === 'slime_king_blop' ? 'JELLY BOUNCE!' : 'DRAGON WINGS!',
                  color: '#4ade80',
                  life: 0.9,
                });
              } else {
                this.spawnParticles(this.hero.x + 7, this.hero.y + this.hero.h, '#fb7185', 14, 90);
                const airFallDmg = this.character === 'valkyrie_aria' ? 12 : 25;
                this.damageHeroCombat(
                  airFallDmg,
                  this.character === 'valkyrie_aria' ? 'SOFT FALL!' : 'AIR FALL!'
                );
              }
            }
          }
          if (
            p.kind !== 'moving' &&
            p.kind !== 'crumble' &&
            p.w >= 64 &&
            this.hero.x > p.x + 12 &&
            this.hero.x < p.x + p.w - 24
          ) {
            this.hero.lastSafeX = this.hero.x;
            this.hero.lastSafeY = p.y - 18;
          }
        } else if (this.hero.vy < 0 && prevY >= p.y + p.h - 8) {
          this.hero.y = p.y + p.h;
          this.hero.vy = 0;
        }
      }
    }

    if (this.hero.grounded) {
      this.hero.coyoteTimer = COYOTE_DURATION;
      this.dodgeVx = 0;
    } else {
      this.hero.coyoteTimer = Math.max(0, this.hero.coyoteTimer - dt);
    }

    if (this.hero.slideTimer > 0) {
      this.hero.anim = 'slide';
    } else if (this.hero.animLockTimer <= 0) {
      if (!this.hero.grounded) {
        this.hero.anim = this.hero.vy < 0 ? 'jump' : 'fall';
      } else if (Math.abs(this.hero.vx) < 2) {
        this.hero.anim = 'idle';
      } else {
        this.hero.anim = 'run';
      }
    }
  }

  private checkCollectiblesAndChickens(dt: number): void {
    const hasMagnetPowerUp = this.hasPowerUp('coin_magnet');
    const magnetOn = hasMagnetPowerUp || this.character === 'ranger_zara';
    const heroCx = this.hero.x + this.hero.w / 2;
    const heroCy = this.hero.y + this.hero.h / 2;

    for (const c of this.collectibles) {
      if (c.collected) continue;

      if (magnetOn && (c.kind === 'coin' || c.kind === 'star')) {
        const dx = heroCx - (c.x + 5);
        const dy = heroCy - (c.y + 5);
        const dist = Math.hypot(dx, dy);
        if (dist < 76) {
          if (dist > 0.5) {
            c.x += (dx / dist) * 215 * dt;
            c.y += (dy / dist) * 215 * dt;
          }
          if (hasMagnetPowerUp) {
            this.runUsedPowerUps.add('coin_magnet');
          }
        }
      }

      if (this.aabbOverlap(this.hero.x - 2, this.hero.y - 2, this.hero.w + 4, this.hero.h + 4, c.x, c.y, 12, 12)) {
        c.collected = true;
        if (c.kind === 'coin') {
          let coinGain = 1;
          if (this.character === 'ranger_zara') {
            this.zaraCoinParity = (this.zaraCoinParity + 1) % 2;
            coinGain = this.zaraCoinParity === 0 ? 2 : 1;
          } else if (this.character === 'queen_pixelia') {
            this.zaraCoinParity = (this.zaraCoinParity + 1) % 4;
            coinGain = this.zaraCoinParity === 0 ? 2 : 1;
          }
          this.stageCoins += coinGain;
          audioManager.playCoin();
          this.spawnParticles(c.x + 4, c.y + 4, '#facc15', 5, 50);
        } else if (c.kind === 'star') {
          this.starsCollected++;
          this.stageCoins +=
            this.character === 'ranger_zara' ? 5 : this.character === 'queen_pixelia' ? 4 : 3;
          audioManager.playStar();
          this.spawnParticles(c.x + 5, c.y + 5, '#fef08a', 8, 65);
        } else if (c.kind === 'secret_button') {
          this.secretCollected = true;
          this.stageCoins +=
            this.character === 'ranger_zara' ? 15 : this.character === 'queen_pixelia' ? 13 : 10;
          audioManager.playSecret();
          this.vibrate(25);
          this.spawnParticles(c.x + 6, c.y + 6, '#ef4444', 14, 90);
          this.floatingTexts.push({
            x: c.x - 16,
            y: c.y - 12,
            text: 'SECRET! +10c',
            color: '#fde047',
            life: 1.2,
          });
        } else if (c.kind === 'heart') {
          const boosted = this.hasPowerUp('health_regen');
          const heal = boosted ? 75 : 50;
          if (boosted && this.hero.combatHp < this.hero.maxCombatHp) {
            this.runUsedPowerUps.add('health_regen');
          }
          this.hero.combatHp = Math.min(this.hero.maxCombatHp, this.hero.combatHp + heal);
          audioManager.playStar();
          this.spawnParticles(c.x + 5, c.y + 5, '#4ade80', 10, 60);
          this.floatingTexts.push({
            x: c.x - 8,
            y: c.y - 12,
            text: `+${heal} HP`,
            color: '#4ade80',
            life: 0.9,
          });
        }
      }
    }

    for (const ch of this.chickens) {
      const dist = Math.abs(this.hero.x - ch.x);
      if (dist < 42 && ch.excitedTimer <= 0) {
        ch.excitedTimer = 2.0;
        audioManager.playChicken();
        this.floatingTexts.push({
          x: ch.x - 24,
          y: ch.y - 14,
          text: ch.quip,
          color: '#ffffff',
          life: 1.6,
        });
        if (!ch.discovered) {
          ch.discovered = true;
          this.callbacks.onChickenFound(ch.id, ch.quip);
        }
      }
      if (ch.excitedTimer > 0) ch.excitedTimer = Math.max(0, ch.excitedTimer - 0.016);
    }
  }

  private checkHazardsAndExit(dt: number): void {
    // ── ENVIRONMENTAL TRAPS & HAZARDS (Royal Shield saves hero & regenerates every 12s!) ──
    // 1. Hole / Pit Fall -> Shield rescues hero back to last safe ledge, otherwise instant life lost!
    if (this.hero.y > LOGICAL_H + 14) {
      if (this.hero.hasShield) {
        this.hero.x = this.hero.lastSafeX;
        this.hero.y = this.hero.lastSafeY - 8;
        this.hero.grounded = false;
        this.airTeleportDrop = false;
        this.consumeShieldBlock('SHIELD RESCUE!', -140, 1.5);
        return;
      }
      this.instantTrapDeath('FELL IN PIT!');
      return;
    }

    // 2. Chase Boulder -> Shield knocks boulder back, otherwise instant life lost!
    if (this.stage.chaseBoulder) {
      const duelingNow = Boolean(this.findCombatDuelEnemy());
      const boulderSpeed =
        this.stage.heroSpeed * (this.freezeTimer > 0 ? 0.15 : duelingNow ? 0.12 : 0.91);
      this.boulderX = Math.max(this.boulderX + boulderSpeed * dt, this.hero.x - 135);
      if (this.boulderX + 32 >= this.hero.x) {
        if (this.hero.invulnTimer > 0) {
          this.boulderX = Math.min(this.boulderX, this.hero.x - 42);
        } else if (this.hero.hasShield) {
          this.boulderX = this.hero.x - 95;
          this.consumeShieldBlock('SHIELD SAVED!', -155, 1.45);
          return;
        } else {
          this.instantTrapDeath('CRUSHED!');
          return;
        }
      }
    }

    // 3. Static Spikes -> Shield bounces hero safely over spikes, otherwise instant life lost!
    if (this.hero.invulnTimer <= 0) {
      for (const sp of this.stage.spikes) {
        if (this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 2, sp.x + 2, sp.y + 2, sp.w - 4, 6)) {
          if (this.hero.hasShield) {
            this.consumeShieldBlock('SHIELD SAVED!', -225, 1.45);
            return;
          }
          this.instantTrapDeath('SPIKED!');
          return;
        }
      }
    }

    // 4. Surprise Popup Spikes -> Shield bounces hero safely over popup spikes!
    if (this.hero.invulnTimer <= 0) {
      for (const ps of this.popupSpikes) {
        if (ps.state !== 'up') continue;
        if (this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 2, ps.x + 2, ps.y + 2, ps.w - 4, 6)) {
          if (this.hero.hasShield) {
            this.consumeShieldBlock('SHIELD SAVED!', -225, 1.45);
            return;
          }
          this.instantTrapDeath('AMBUSH SPIKE!');
          return;
        }
      }
    }

    // 5. Falling Ceiling Ambush Traps -> Shield shatters trap & bounces hero clear!
    if (this.freezeTimer <= 0 && this.hero.invulnTimer <= 0) {
      for (const ft of this.fallingTraps) {
        if (ft.state !== 'falling' && ft.state !== 'landed') continue;
        if (this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 3, ft.x + 2, ft.y + 2, ft.w - 4, ft.h + 2)) {
          if (this.hero.hasShield) {
            ft.armed = false;
            this.spawnParticles(ft.x + ft.w / 2, ft.y + ft.h / 2, '#cbd5e1', 12, 95);
            this.consumeShieldBlock('SHIELD SAVED!', -210, 1.45);
            return;
          }
          this.instantTrapDeath('TRAP SMASHED!');
          return;
        }
      }
    }

    // 6. Crushers -> Shield deflects crusher & saves hero (also safe when frozen)!
    if (this.freezeTimer <= 0 && this.hero.invulnTimer <= 0) {
      for (const cr of this.crushers) {
        if (this.stage.isBossStage && this.getBossHp() > 5) continue;
        if (this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 4, cr.x + 2, cr.y + 2, cr.w - 4, cr.h - 4)) {
          if (this.hero.hasShield) {
            if (cr.mode === 'stomp') cr.dir = -1;
            this.consumeShieldBlock('SHIELD SAVED!', -185, 1.5);
            return;
          }
          this.instantTrapDeath('CRUSHED!');
          return;
        }
      }
    }

    // ── MONSTER / SOLDIER / DRAGON / BOSS COMBAT COLLISION (Uses Player Combat HP Bar!) ──
    if (this.freezeTimer <= 0) {
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (this.aabbOverlap(this.hero.x + 2, this.hero.y + 2, this.hero.w - 4, this.hero.h - 4, e.x + 2, e.y + 2, e.w - 4, e.h - 4)) {
          const dmg = e.isBoss ? 28 : e.kind.includes('dragon') ? 25 : 20;
          this.damageHeroCombat(dmg, e.isBoss ? 'BOSS HIT!' : 'HIT!');
          // Recoil charging/melee enemy back to crisp dueling distance after contact
          if (e.kind !== 'boss_eater' && e.kind !== 'crusher_bot') {
            const recoilDir = e.x + e.w / 2 >= this.hero.x + this.hero.w / 2 ? 1 : -1;
            e.x = Math.max(e.patrolMinX - 18, Math.min(e.patrolMaxX + 24, e.x + recoilDir * 24));
            if (e.state === 'charge') {
              e.state = 'patrol';
              e.attackCooldown = e.isBoss ? 1.15 : 1.5;
            }
          }
        }
      }
    }

    // 7. Stage Exit / Queen Rescue! (Unlocked once Chapter Boss is defeated)
    const bossAlive = Boolean(this.getActiveBoss());
    const exitLocked = Boolean(this.stage.exit.requiresBossDefeat) && bossAlive;

    if (!exitLocked && this.hero.x + this.hero.w >= this.stage.exit.x + 4) {
      if (this.mode === 'endless') {
        this.endlessLoops++;
        const nextRemix = buildEndlessRemixStage(this.endlessLoops);
        this.stage = nextRemix;
        this.hero.x = nextRemix.spawn.x;
        this.hero.y = nextRemix.spawn.y;
        this.hero.vy = 0;
        this.hero.lastSafeX = nextRemix.spawn.x;
        this.hero.lastSafeY = nextRemix.spawn.y;
        this.camX = 0;
        this.currentEnvIndex = 0;
        this.activeWorld = nextRemix.world;
        this.bossEngaged = false;
        this.airTeleportDrop = false;
        this.projectiles = [];
        this.beams = [];
        this.hydrateEntities(nextRemix);
        audioManager.setMusicTheme(nextRemix.world);
        audioManager.playStar();
        this.showBanner(`LOOP ${this.endlessLoops + 1} — TRAPS SHUFFLED!`, 1.8);
        return;
      }

      this.finished = true;
      this.flushRunUsedPowerUps();
      this.hero.anim = 'victory';
      this.hero.vx = 0;
      audioManager.playVictory();
      this.vibrate(35);
      this.spawnParticles(this.hero.x + 7, this.hero.y, '#fde047', 24, 120);
      this.pushHud(true);

      const medal = this.calculateMedal();
      const medalBonus = medal === 'gold' ? 18 : medal === 'silver' ? 12 : 6;
      const queenBonus = this.stage.exit.hasQueen ? 40 : 0;

      this.callbacks.onStageClear({
        stageId: this.stage.id,
        stageIndex: this.stage.index,
        stageName: this.stage.name,
        worldCode: this.stage.worldCode,
        storyChapter: this.stage.storyChapter,
        mode: this.mode,
        challengeId: this.challengeId,
        timeSeconds: Number(this.elapsed.toFixed(2)),
        starsCollected: this.starsCollected,
        totalStars: this.totalStars,
        coinsCollected: this.stageCoins,
        bonusCoins: medalBonus + queenBonus,
        secretCollected: this.secretCollected,
        mistakes: this.mistakes,
        medal,
        isNewBestTime: false,
        unlockedNextStage: false,
        queenRescued: Boolean(this.stage.exit.hasQueen),
      });
    }
  }

  /**
   * Instant life loss for holes/pits, spikes, popup spikes, crushers, falling traps, and boulders!
   */
  private instantTrapDeath(label: string): void {
    if (this.finished || this.failed) return;
    this.mistakes++;
    this.hero.hp = 0;
    this.hero.combatHp = 0;
    this.hero.anim = 'comicFail';
    audioManager.playHit();
    this.vibrate(40);
    this.triggerShake(6, 0.25);
    this.triggerFlash('#ef4444', 0.18);
    this.spawnParticles(this.hero.x + 7, Math.min(LOGICAL_H - 12, this.hero.y + 9), '#ef4444', 18, 95);
    this.floatingTexts.push({
      x: this.hero.x - 10,
      y: Math.min(LOGICAL_H - 28, this.hero.y - 14),
      text: label,
      color: '#fca5a5',
      life: 1.0,
    });
    this.triggerGameOver();
  }

  /**
   * Consumes the active Royal Shield to block a trap or enemy hit,
   * marks it for post-game repurchase, and begins the 12-second in-game regeneration timer!
   */
  private consumeShieldBlock(label: string, bounceVy = -135, invulnSec = 1.35): void {
    this.hero.hasShield = false;
    this.shieldRegenTimer = SHIELD_REGEN_DURATION;
    this.runUsedPowerUps.add('shield_charm');
    this.hero.invulnTimer = Math.max(this.hero.invulnTimer, invulnSec);
    if (bounceVy !== 0) {
      this.hero.vy = bounceVy;
      this.hero.grounded = false;
    }
    audioManager.playCounter();
    this.vibrate(22);
    this.triggerFlash('#facc15', 0.14);
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#fde047', 16, 95);
    this.floatingTexts.push({
      x: this.hero.x - 14,
      y: this.hero.y - 16,
      text: label,
      color: '#fde047',
      life: 0.95,
    });
    this.pushHud(true);
  }

  /**
   * Combat Health damage used ONLY when fighting Monsters, Military Soldiers, Dragons & Bosses!
   */
  private damageHeroCombat(amount: number, label: string): void {
    if (this.hero.invulnTimer > 0 || this.finished || this.failed) return;

    if (this.hero.hasShield) {
      this.consumeShieldBlock('SHIELD BLOCK!', -125, 1.3);
      return;
    }

    const dmgMult =
      this.character === 'golem_titan'
        ? 0.65
        : this.character === 'paladin_rohan'
          ? 0.75
          : this.character === 'frost_elena'
            ? 0.8
            : 1.0;
    const finalDmg = Math.max(1, Math.round(amount * dmgMult));
    this.mistakes++;
    this.hero.combatHp = Math.max(0, this.hero.combatHp - finalDmg);
    if (this.hasPowerUp('vitality_boost')) {
      this.runUsedPowerUps.add('vitality_boost');
    }
    this.hero.invulnTimer = 1.2;
    this.hero.anim = 'hit';
    this.hero.animLockTimer = 0.26;
    this.hero.vy = -145;
    audioManager.playHit();
    this.vibrate(30);
    this.triggerShake(4.5, 0.22);
    this.triggerFlash('#ef4444', 0.14);
    this.spawnParticles(this.hero.x + 7, this.hero.y + 9, '#f87171', 12, 80);
    this.floatingTexts.push({
      x: this.hero.x - 10,
      y: this.hero.y - 14,
      text: `${label} -${finalDmg}`,
      color: '#fca5a5',
      life: 0.8,
    });

    if (this.hero.combatHp <= 0) {
      this.hero.hp = 0;
      this.triggerGameOver();
    } else {
      this.pushHud(true);
    }
  }

  private triggerGameOver(): void {
    this.failed = true;
    this.flushRunUsedPowerUps();
    this.hero.anim = 'comicFail';
    this.pushHud(true);
    this.callbacks.onGameOver(
      this.mode === 'endless' ? this.endlessDistance : undefined,
      this.mode === 'endless' ? this.starsCollected : undefined,
      this.stageCoins
    );
  }

  private calculateMedal(): Medal {
    if (
      this.elapsed <= this.stage.goldTime &&
      this.mistakes <= 1 &&
      this.starsCollected >= Math.max(1, this.totalStars - 1)
    ) {
      return 'gold';
    }
    if (this.elapsed <= this.stage.silverTime && this.mistakes <= 3) {
      return 'silver';
    }
    return 'bronze';
  }

  private getBossHp(): number {
    const boss = this.enemies.find((e) => e.isBoss);
    return boss ? Math.max(0, boss.hp) : 0;
  }

  private triggerShake(mag: number, dur: number): void {
    if (!this.settings.screenShake) return;
    this.shakeMag = Math.max(this.shakeMag, mag);
    this.shakeTimer = Math.max(this.shakeTimer, dur);
  }

  private triggerFlash(color: string, dur: number): void {
    if (this.settings.reducedFlash) return;
    this.flashColor = color;
    this.flashTimer = dur;
  }

  private spawnParticles(x: number, y: number, color: string, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 25,
        life: 0.25 + Math.random() * 0.3,
        maxLife: 0.55,
        size: Math.random() > 0.5 ? 3 : 2,
        color,
      });
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 240 * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 20 * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  private aabbOverlap(
    ax: number,
    ay: number,
    aw: number,
    ah: number,
    bx: number,
    by: number,
    bw: number,
    bh: number
  ): boolean {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  private pushHud(force: boolean): void {
    const now = performance.now();
    if (!force && now - this.lastHudPush < 55) return;
    this.lastHudPush = now;
    const boss = this.enemies.find((e) => e.isBoss);
    const showBossHud = Boolean(boss && (this.bossEngaged || this.stage.isBossStage));
    const env = this.getCurrentEnv();
    const envTotal = this.stage.environments?.length ?? 1;
    const progress =
      this.stage.isBossStage && boss
        ? 1 - Math.max(0, boss.hp) / boss.maxHp
        : Math.max(0, Math.min(1, this.hero.x / Math.max(1, this.stage.exit.x)));

    this.callbacks.onHudUpdate({
      stageId: this.stage.id,
      world: this.activeWorld,
      worldCode: this.stage.worldCode,
      stageName: this.stage.name,
      envIndex: env.index + 1,
      envTotal,
      envName: env.name,
      hp: Math.max(0, this.hero.hp),
      maxHp: this.hero.maxHp,
      combatHp: Math.max(0, Math.round(this.hero.combatHp)),
      maxCombatHp: this.hero.maxCombatHp,
      inCombat: this.inCombat,
      hasShield: this.hero.hasShield,
      shieldEquipped: this.hasPowerUp('shield_charm') && this.challengeId !== 'one_life',
      shieldRegenLeft:
        this.hasPowerUp('shield_charm') && this.challengeId !== 'one_life' && !this.hero.hasShield
          ? this.shieldRegenTimer
          : 0,
      stars: this.starsCollected,
      totalStars: this.totalStars,
      stageCoins: this.stageCoins,
      secretFound: this.secretCollected,
      elapsed: this.elapsed,
      mistakes: this.mistakes,
      progress,
      activeAction: this.activeCandidate.actionType,
      promptText: this.activeCandidate.promptText,
      actionReady: this.actionCooldownTimer <= 0,
      cooldownRatio: Math.min(1, this.actionCooldownTimer / ACTION_COOLDOWN),
      heroFacing: this.hero.facing,
      reverseReady: this.reverseCooldownTimer <= 0,
      reverseUnlocked: this.hasPowerUp('reverse_ability'),
      freezeTimeLeft: this.freezeTimer,
      freezeIsChrono: this.freezeTimer > 0 && this.freezeUsedChrono,
      freezesRemaining: this.freezesRemaining,
      usedPowerUpsThisRun: Array.from(this.runUsedPowerUps),
      bossHp: showBossHud && boss ? Math.max(0, boss.hp) : null,
      bossMaxHp: showBossHud && boss ? boss.maxHp : null,
      bossName: showBossHud && boss ? (boss.bossName ?? 'CHAPTER BOSS') : null,
      bannerText: this.bannerText,
      endlessDistance: this.endlessDistance,
      mode: this.mode,
      challengeId: this.challengeId,
    });
  }

  private render(): void {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const shakeX = this.shakeTimer > 0 ? Math.round((Math.random() * 2 - 1) * this.shakeMag) : 0;
    const shakeY = this.shakeTimer > 0 ? Math.round((Math.random() * 2 - 1) * this.shakeMag) : 0;

    drawWorldBackground(ctx, this.activeWorld, this.camX, this.time, LOGICAL_W, LOGICAL_H);

    ctx.save();
    ctx.translate(Math.round(-this.camX + shakeX), shakeY);

    const viewMin = this.camX - 96;
    const viewMax = this.camX + LOGICAL_W + 96;

    // Signposts
    for (const sg of this.stage.signs ?? []) {
      if (sg.x + 24 < viewMin || sg.x - 24 > viewMax) continue;
      ctx.fillStyle = '#161326';
      ctx.fillRect(sg.x + 5, sg.y + 8, 4, 10);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(sg.x + 6, sg.y + 9, 2, 9);
      ctx.fillStyle = '#161326';
      ctx.fillRect(sg.x - 2, sg.y - 2, 18, 12);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(sg.x - 1, sg.y - 1, 16, 10);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(sg.x + 1, sg.y + 2, 12, 2);
      ctx.fillRect(sg.x + 1, sg.y + 5, 9, 2);
      if (Math.abs(this.hero.x - sg.x) < 105) {
        ctx.font = 'bold 6px monospace';
        const tw = ctx.measureText(sg.text).width + 8;
        const bx = Math.round(sg.x + 6 - tw / 2);
        const by = sg.y - 18;
        ctx.fillStyle = 'rgba(13,19,36,0.9)';
        ctx.fillRect(bx, by, tw, 12);
        ctx.strokeStyle = '#fbbf24';
        ctx.strokeRect(bx + 0.5, by + 0.5, tw - 1, 11);
        ctx.fillStyle = '#fef3c7';
        ctx.fillText(sg.text, bx + 4, by + 3);
      }
    }

    // Jump & Slide markers
    for (const jm of this.stage.jumpMarkers) {
      if (jm.x + jm.w < viewMin || jm.x > viewMax) continue;
      const pulse = Math.sin(this.time * 7) * 1.5;
      ctx.fillStyle = jm.boost && jm.boost > 1.05 ? '#facc15' : '#4ade80';
      ctx.fillRect(Math.round(jm.x + 8), Math.round(jm.y + jm.h - 4), 14, 3);
      ctx.fillRect(Math.round(jm.x + 14), Math.round(jm.y + jm.h - 11 + pulse), 2, 5);
      ctx.fillRect(Math.round(jm.x + 12), Math.round(jm.y + jm.h - 9 + pulse), 6, 2);
    }

    for (const sz of this.stage.slideZones ?? []) {
      if (sz.x + sz.w < viewMin || sz.x > viewMax) continue;
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(Math.round(sz.x + 12), Math.round(sz.y + sz.h - 3), 18, 3);
    }

    // Platforms (rendered with active Environment's WorldId tileset!)
    for (const p of this.platforms) {
      if (p.crumbleState === 'vanished') continue;
      if (p.x + p.w < viewMin || p.x > viewMax) continue;
      const crShakeX = p.crumbleState === 'shaking' ? Math.round((Math.random() - 0.5) * 4) : 0;
      const crShakeY = p.crumbleState === 'shaking' ? Math.round((Math.random() - 0.5) * 2) : 0;
      drawPlatformTile(ctx, this.activeWorld, p.x + crShakeX, p.y + crShakeY, p.w, p.h, p.kind);
    }

    // Boss Arena Boundary Posts when Boss is engaged
    const bossAlive = Boolean(this.getActiveBoss());
    if (this.bossEngaged && bossAlive && this.stage.bossArenaStartX) {
      const bx = this.stage.bossArenaStartX;
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(bx, 160, 4, 36);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(bx + 1, 162, 2, 32);
    }

    // Boss Turn Pads
    for (const tp of this.stage.turnPads ?? []) {
      if (!bossAlive && tp.dir === -1) continue;
      ctx.fillStyle = '#161326';
      ctx.fillRect(tp.x, tp.y + 12, 14, 8);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(tp.x + 1, tp.y + 13, 12, 6);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(tp.x + (tp.dir > 0 ? 7 : 3), tp.y + 15, 4, 2);
    }

    // Static Spikes
    const pal = WORLD_PALETTES[this.activeWorld];
    for (const sp of this.stage.spikes) {
      if (sp.x + sp.w < viewMin || sp.x > viewMax) continue;
      for (let sx = sp.x; sx < sp.x + sp.w; sx += 7) {
        ctx.fillStyle = '#161326';
        ctx.fillRect(sx, sp.y + 4, 7, 4);
        ctx.fillRect(sx + 2, sp.y, 3, 4);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(sx + 1, sp.y + 5, 5, 3);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx + 3, sp.y + 1, 1, 4);
      }
    }

    // Surprise Popup Spikes
    for (const ps of this.popupSpikes) {
      if (!ps.armed || ps.x + ps.w < viewMin || ps.x > viewMax) continue;
      ctx.fillStyle = '#161326';
      ctx.fillRect(ps.x, ps.y + 6, ps.w, 3);
      ctx.fillStyle = ps.state === 'warning' ? '#facc15' : '#94a3b8';
      ctx.fillRect(ps.x + 1, ps.y + 7, ps.w - 2, 1);

      if (ps.state === 'warning') {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(ps.x + ps.w / 2 - 2, ps.y - 12, 4, 7);
        ctx.fillRect(ps.x + ps.w / 2 - 2, ps.y - 3, 4, 3);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(ps.x + ps.w / 2 - 1, ps.y - 11, 2, 5);
      } else if (ps.state === 'up') {
        for (let sx = ps.x; sx < ps.x + ps.w; sx += 7) {
          ctx.fillStyle = '#161326';
          ctx.fillRect(sx, ps.y + 4, 7, 4);
          ctx.fillRect(sx + 2, ps.y, 3, 4);
          ctx.fillStyle = '#f43f5e';
          ctx.fillRect(sx + 1, ps.y + 5, 5, 3);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(sx + 3, ps.y + 1, 1, 4);
        }
      }
    }

    // Falling Ceiling Ambush Traps
    for (const ft of this.fallingTraps) {
      if (!ft.armed || ft.x + ft.w < viewMin || ft.x > viewMax) continue;
      drawFallingTrap(ctx, ft.x, ft.y, ft.w, ft.h, ft.state, this.time);
    }

    // Switches & Gates & Levers & Portals & Crates
    for (const c of this.crates) {
      if (c.switchX !== undefined && c.switchX + 20 >= viewMin && c.switchX <= viewMax) {
        ctx.fillStyle = '#161326';
        ctx.fillRect(c.switchX, c.y + c.h - 4, 20, 4);
        ctx.fillStyle = c.switchTriggered ? '#4ade80' : '#ef4444';
        ctx.fillRect(c.switchX + 2, c.y + c.h - (c.switchTriggered ? 2 : 5), 16, c.switchTriggered ? 2 : 4);
      }
    }

    for (const g of this.gates) {
      if (g.openProgress >= 1 || g.x + 12 < viewMin || g.x > viewMax) continue;
      ctx.fillStyle = '#161326';
      ctx.fillRect(Math.round(g.x), Math.round(g.y), 12, Math.round(g.h));
      ctx.fillStyle = '#475569';
      ctx.fillRect(Math.round(g.x + 2), Math.round(g.y + 2), 8, Math.round(g.h - 4));
      for (let gy = g.y + 6; gy < g.y + g.h - 6; gy += 10) {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(Math.round(g.x + 4), Math.round(gy), 4, 4);
      }
    }

    for (const l of this.levers) {
      if (l.x + 16 < viewMin || l.x > viewMax) continue;
      ctx.fillStyle = '#161326';
      ctx.fillRect(l.x, l.y + 12, 14, 6);
      ctx.fillStyle = l.decoy ? '#475569' : '#64748b';
      ctx.fillRect(l.x + 1, l.y + 13, 12, 4);
      const tilt = l.activated ? 8 : 2;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(l.x + tilt, l.y + 2, 3, 11);
      ctx.fillStyle = l.decoy ? '#64748b' : l.activated ? '#4ade80' : '#ef4444';
      ctx.fillRect(l.x + tilt - 1, l.y, 5, 5);
    }

    for (const pt of this.portals) {
      const isHighlighted = this.activeCandidate.targetId === pt.id;
      if (pt.x + 28 >= viewMin && pt.x - 16 <= viewMax) {
        drawPortal(ctx, pt.x, pt.y, pt.color, this.time, isHighlighted, pt.decoy, pt.isZonePortal);
      }
      if (!pt.decoy && !pt.isZonePortal && pt.destX + 24 >= viewMin && pt.destX - 24 <= viewMax) {
        drawPortal(ctx, pt.destX - 4, pt.destY - 8, pt.color, this.time + 1.2, false, false, false);
      }
    }

    // Mischievous Portal Traps (crimson-purple crackling ambush rifts!)
    for (const trap of this.portalTraps) {
      if (!trap.armed || trap.x + 28 < viewMin || trap.x - 16 > viewMax) continue;
      drawPortalTrap(ctx, trap.x, trap.y, this.time, trap.cooldown);
    }

    for (const c of this.crates) {
      if (c.x + c.w < viewMin || c.x > viewMax) continue;
      drawCrate(ctx, c.x, c.y, this.activeCandidate.targetId === c.id, c.decoy);
    }

    // Crushers
    const frozen = this.freezeTimer > 0;
    for (const cr of this.crushers) {
      if (this.stage.isBossStage && this.getBossHp() > 5) continue;
      if (cr.x + cr.w < viewMin || cr.x > viewMax) continue;
      const rx = Math.round(cr.x);
      const ry = Math.round(cr.y);
      if (cr.mode === 'stomp') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(rx + cr.w / 2 - 4, 0, 8, ry);
        ctx.fillStyle = '#161326';
        ctx.fillRect(rx, ry, cr.w, cr.h);
        ctx.fillStyle = frozen ? '#38bdf8' : '#64748b';
        ctx.fillRect(rx + 2, ry + 2, cr.w - 4, cr.h - 4);
        for (let sx = rx + 2; sx < rx + cr.w - 4; sx += 8) {
          ctx.fillStyle = frozen ? '#e0f2fe' : '#f59e0b';
          ctx.fillRect(sx, ry + cr.h - 7, 4, 5);
        }
      } else {
        ctx.fillStyle = '#161326';
        ctx.fillRect(rx, ry, cr.w, cr.h);
        ctx.fillStyle = frozen ? '#38bdf8' : '#94a3b8';
        ctx.fillRect(rx + 2, ry + 2, cr.w - 4, cr.h - 4);
        ctx.fillStyle = frozen ? '#bae6fd' : '#ef4444';
        ctx.fillRect(rx + 7, ry + 7, cr.w - 14, cr.h - 14);
      }
      if (frozen) {
        ctx.strokeStyle = '#e0f2fe';
        ctx.strokeRect(rx + 0.5, ry + 0.5, cr.w - 1, cr.h - 1);
      }
    }

    // Chase boulder
    if (this.stage.chaseBoulder) {
      const bx = Math.round(this.boulderX);
      const by = 196 - 38;
      ctx.fillStyle = '#161326';
      ctx.fillRect(bx, by, 38, 38);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(bx + 3, by + 3, 32, 32);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(bx + 6, by + 6, 18, 12);
      drawChickenNpc(ctx, bx + 12, by - 13, this.time, true);
    }

    // Collectibles & Chickens
    for (const c of this.collectibles) {
      if (!c.collected && c.x + 18 >= viewMin && c.x - 18 <= viewMax) {
        drawCollectible(ctx, c.kind, c.x, c.y, this.time);
      }
    }
    for (const ch of this.chickens) {
      if (ch.x + 20 < viewMin || ch.x - 20 > viewMax) continue;
      drawChickenNpc(ctx, ch.x, ch.y, this.time, ch.excitedTimer > 0);
    }

    // Exit Archway & Queen Pixelia
    const exitLocked = Boolean(this.stage.exit.requiresBossDefeat) && bossAlive;
    drawExitGate(ctx, this.stage.exit.x, this.stage.exit.y, this.time, exitLocked);
    if (this.stage.exit.hasQueen) {
      drawQueenPixelia(ctx, this.stage.exit.x + 6, this.stage.exit.y, this.time, bossAlive);
    }

    // Flamethrower & Lightning Special Attack Beams
    for (const b of this.beams) {
      if (!b.active) continue;
      if (b.kind === 'flamethrower') {
        if (b.warningTimer <= 0) {
          drawFlamethrowerBeam(ctx, b.x, b.y, b.w, b.h, this.time);
        }
      } else {
        drawLightningStrike(ctx, b.x, b.y, b.w, b.h, b.warningTimer > 0, this.time);
      }
    }

    // Enemies & Chapter Bosses
    for (const e of this.enemies) {
      if (!e.alive) continue;
      drawEnemy(
        ctx,
        e.kind,
        e.x,
        e.y,
        e.w,
        e.h,
        e.facing,
        e.state,
        this.time,
        frozen && !e.isBoss,
        e.telegraphRatio,
        e.maxHp > 1 ? e.hp : undefined,
        e.maxHp > 1 ? e.maxHp : undefined
      );
    }

    // Enemy / Boss Projectiles (Arrows, Ice Shards, Dark Orbs, Wisp Orbs, Boss Orbs)
    for (const p of this.projectiles) {
      if (!p.active) continue;
      drawEnemyProjectile(ctx, p.kind, p.x, p.y, p.vx, p.reflected, this.time);
    }

    // Golden Royal Shield aura around hero if active!
    if (this.hero.hasShield) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1;
      ctx.strokeRect(
        Math.round(this.hero.x - 3) + 0.5,
        Math.round(this.hero.y - 3) + 0.5,
        this.hero.w + 6,
        this.hero.h + 5
      );
    }

    // Hero
    drawHero(
      ctx,
      this.hero.x,
      this.hero.y,
      this.hero.facing,
      this.hero.anim,
      this.palette,
      this.time,
      this.hero.invulnTimer,
      this.hero.squashX,
      this.hero.squashY,
      this.character
    );

    // Overhead Player Combat Health Bar (visible ONLY during Monster/Soldier/Dragon/Boss Combat!)
    if (this.inCombat && !this.finished && !this.failed) {
      const ratio = Math.max(0, this.hero.combatHp / this.hero.maxCombatHp);
      const bw = 22;
      const bx = Math.round(this.hero.x + this.hero.w / 2 - bw / 2);
      const by = Math.round(this.hero.y - 10);
      ctx.fillStyle = '#161326';
      ctx.fillRect(bx, by, bw, 4);
      ctx.fillStyle = ratio > 0.5 ? '#22c55e' : ratio > 0.25 ? '#facc15' : '#ef4444';
      ctx.fillRect(bx + 1, by + 1, Math.round((bw - 2) * ratio), 2);
    }

    // Contextual Action Prompt Bubble
    if (!this.finished && !this.failed) {
      drawActionPromptBubble(
        ctx,
        this.hero.x,
        this.hero.y - (this.inCombat ? 7 : 0),
        this.activeCandidate.actionType,
        this.activeCandidate.promptText,
        this.settings.highContrastPrompt,
        this.time
      );
    }

    // Particles & floating comic texts
    for (const pt of this.particles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }
    ctx.font = 'bold 7px monospace';
    ctx.textBaseline = 'top';
    for (const ft of this.floatingTexts) {
      ctx.fillStyle = '#070b16';
      ctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }

    ctx.restore();

    // Time Freeze frost overlay
    if (this.freezeTimer > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, LOGICAL_W - 4, LOGICAL_H - 4);
      ctx.lineWidth = 1;
      for (let i = 0; i < 10; i++) {
        const fx = (i * 47 + this.time * 18) % LOGICAL_W;
        const fy = (i * 29 + this.time * 24) % LOGICAL_H;
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
      }
    }

    if (this.flashTimer > 0 && !this.settings.reducedFlash) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = Math.min(0.28, this.flashTimer * 2);
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.globalAlpha = 1;
    }
  }
}

export function renderTitleDiorama(
  ctx: CanvasRenderingContext2D,
  time: number,
  paletteId: HeroPaletteId,
  characterId: HeroCharacterId = 'knight_leo'
): void {
  const safeTime = Number.isFinite(time) ? Math.max(0, time) : 0;
  ctx.imageSmoothingEnabled = false;
  const scrollX = safeTime * 26;
  drawWorldBackground(ctx, 'meadows', scrollX, safeTime, LOGICAL_W, LOGICAL_H);

  drawPlatformTile(ctx, 'meadows', 0, 196, LOGICAL_W, 44, 'solid');
  drawPlatformTile(ctx, 'meadows', 286, 134, 96, 16, 'solid');
  drawCollectible(ctx, 'coin', 300, 114, safeTime);
  drawCollectible(ctx, 'star', 324, 114, safeTime);
  drawCollectible(ctx, 'secret_button', 348, 114, safeTime);

  // Swooping Fire Dragon + Castle Soldier guard on Title Screen!
  const dragonX = 330 - ((safeTime * 22) % 480);
  drawEnemy(ctx, 'fire_dragon', dragonX, 62 + Math.sin(safeTime * 4) * 8, 30, 22, -1, 'patrol', safeTime, false, 0.35);
  drawEnemy(ctx, 'soldier', 310, 174, 18, 22, -1, 'patrol', safeTime, false, 0);

  drawCrate(ctx, 212, 176, Math.floor(safeTime * 2) % 2 === 0);
  drawChickenNpc(ctx, 250, 182, safeTime, Math.sin(safeTime * 3) > 0.7);

  const heroX = 64 + Math.sin(safeTime * 0.9) * 26;
  const hopPhase = (safeTime * 1.4) % 2;
  const jumping = hopPhase < 0.45;
  const jumpOffset = jumping ? Math.sin((hopPhase / 0.45) * Math.PI) * 28 : 0;
  drawHero(
    ctx,
    heroX,
    178 - jumpOffset,
    1,
    jumping ? 'jump' : 'run',
    paletteId,
    safeTime,
    0,
    jumping ? 0.9 : 1,
    jumping ? 1.12 : 1,
    characterId
  );

  const cycleActions: { action: ActionType; text: string }[] = [
    { action: 'JUMP', text: 'JUMP' },
    { action: 'COUNTER', text: 'COUNTER' },
    { action: 'FREEZE', text: 'FREEZE' },
    { action: 'ATTACK', text: 'STRIKE!' },
    { action: 'TELEPORT', text: 'TELEPORT' },
  ];
  const idx =
    ((Math.floor(safeTime / 1.8) % cycleActions.length) + cycleActions.length) %
    cycleActions.length;
  const cur = cycleActions[idx] ?? cycleActions[0];
  drawActionPromptBubble(ctx, heroX, 178 - jumpOffset, cur.action, cur.text, false, safeTime);
}
