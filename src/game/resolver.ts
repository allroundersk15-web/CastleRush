import { ActionType, ContextCandidate } from './types';

export interface ResolverHeroState {
  x: number;
  y: number;
  w: number;
  h: number;
  facing: 1 | -1;
  grounded: boolean;
  coyoteTimer: number;
  isSliding: boolean;
}

export interface ResolverCrate {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pushed: boolean;
  decoy?: boolean;
}

export interface ResolverLever {
  id: string;
  x: number;
  y: number;
  activated: boolean;
  decoy?: boolean;
}

export interface ResolverPortal {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cooldown: number;
  decoy?: boolean;
  isZonePortal?: boolean;
}

export interface ResolverPortalTrap {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  armed: boolean;
  cooldown: number;
}

export interface ResolverCrusher {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  freezeRange: number;
}

export interface ResolverEnemy {
  id: string;
  kind: string;
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  isBoss?: boolean;
  state: string;
  counterWindow: boolean;
}

export interface ResolverProjectile {
  id: string;
  kind: string;
  x: number;
  y: number;
  reflected: boolean;
  active: boolean;
}

export interface ResolverBeam {
  id: string;
  kind: 'flamethrower' | 'lightning';
  x: number;
  y: number;
  w: number;
  h: number;
  active: boolean;
}

export interface ResolverFallingTrap {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  state: 'idle' | 'warning' | 'falling' | 'landed';
}

export interface ResolverZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ResolverWorldSnapshot {
  hero: ResolverHeroState;
  crates: ResolverCrate[];
  levers: ResolverLever[];
  portals: ResolverPortal[];
  portalTraps: ResolverPortalTrap[];
  crushers: ResolverCrusher[];
  enemies: ResolverEnemy[];
  projectiles: ResolverProjectile[];
  beams: ResolverBeam[];
  fallingTraps: ResolverFallingTrap[];
  jumpMarkers: ResolverZone[];
  slideZones: ResolverZone[];
  spikes: { id: string; x: number; y: number; w: number }[];
  popupSpikes: { id: string; x: number; y: number; w: number; state: 'hidden' | 'warning' | 'up' }[];
  platforms: { id: string; x: number; y: number; w: number; h: number; kind?: string; vanished?: boolean }[];
  freezeActive: boolean;
  freezesRemaining: number | null;
}

const FLYING_KINDS = new Set([
  'dragon',
  'fire_dragon',
  'ice_dragon',
  'storm_dragon',
  'shadow_dragon',
  'gargoyle',
  'wisp',
]);

export function resolveContextAction(world: ResolverWorldSnapshot): ContextCandidate {
  const { hero } = world;
  const heroCx = hero.x + hero.w / 2;
  const heroCy = hero.y + hero.h / 2;
  const candidates: ContextCandidate[] = [];

  // ── PRIORITY 1: Scripted interactions (Portals, Crates, Levers) ──
  for (const portal of world.portals) {
    if (portal.decoy || portal.cooldown > 0) continue;
    const dx = Math.abs(heroCx - (portal.x + portal.w / 2));
    const dy = Math.abs(heroCy - (portal.y + portal.h / 2));
    if (dx <= 28 && dy <= 30) {
      candidates.push({
        id: `portal:${portal.id}`,
        actionType: 'TELEPORT',
        priority: 1,
        distance: dx + dy * 0.5,
        promptText: portal.isZonePortal ? 'NEXT ZONE' : 'TELEPORT',
        targetId: portal.id,
        targetX: portal.x,
        targetY: portal.y,
      });
    }
  }

  for (const crate of world.crates) {
    if (crate.pushed || crate.decoy) continue;
    const crateCx = crate.x + crate.w / 2;
    const ahead = (crateCx - heroCx) * hero.facing;
    const dy = Math.abs(hero.y + hero.h - (crate.y + crate.h));
    if (ahead >= -6 && ahead <= 38 && dy <= 24) {
      candidates.push({
        id: `crate:${crate.id}`,
        actionType: 'PUSH',
        priority: 1,
        distance: Math.abs(ahead),
        promptText: 'PUSH',
        targetId: crate.id,
        targetX: crate.x,
        targetY: crate.y,
      });
    }
  }

  for (const lever of world.levers) {
    if (lever.activated || lever.decoy) continue;
    const dx = Math.abs(heroCx - (lever.x + 6));
    const dy = Math.abs(heroCy - lever.y);
    if (dx <= 28 && dy <= 28) {
      candidates.push({
        id: `lever:${lever.id}`,
        actionType: 'PUSH',
        priority: 1,
        distance: dx,
        promptText: 'SWITCH',
        targetId: lever.id,
        targetX: lever.x,
        targetY: lever.y,
      });
    }
  }

  // ── PRIORITY 2: Imminent Combat Danger (Reflect Projectiles, Counter Telegraphs, Dodge Flamethrower/Lightning, Freeze Crushers) ──
  for (const proj of world.projectiles) {
    if (!proj.active || proj.reflected) continue;
    const dx = Math.abs(proj.x - heroCx);
    const dy = Math.abs(proj.y - heroCy);
    if (dx <= 96 && dy <= 44) {
      candidates.push({
        id: `counter_proj:${proj.id}`,
        actionType: 'COUNTER',
        priority: 2,
        distance: dx,
        promptText: 'COUNTER',
        targetId: proj.id,
        targetX: proj.x,
        targetY: proj.y,
      });
    }
  }

  for (const enemy of world.enemies) {
    if (!enemy.alive) continue;
    if (enemy.counterWindow) {
      const ex = enemy.x + enemy.w / 2;
      const dx = Math.abs(ex - heroCx);
      const maxDx = enemy.isBoss ? 165 : 130;
      if (dx <= maxDx) {
        candidates.push({
          id: `counter:${enemy.id}`,
          actionType: 'COUNTER',
          priority: 2,
          distance: dx,
          promptText: 'COUNTER',
          targetId: enemy.id,
          targetX: enemy.x,
          targetY: enemy.y,
        });
      }
    }
  }

  const canJump = hero.grounded || hero.coyoteTimer > 0;
  // Dodge low Flamethrower streams or Lightning strike zones with JUMP!
  if (canJump) {
    for (const beam of world.beams) {
      if (!beam.active) continue;
      const beamCx = beam.x + beam.w / 2;
      const dx = Math.abs(beamCx - heroCx);
      if (dx <= beam.w / 2 + 28) {
        candidates.push({
          id: `dodge_beam:${beam.id}`,
          actionType: 'JUMP',
          priority: 2,
          distance: dx,
          promptText: 'DODGE!',
          targetId: beam.id,
        });
      }
    }
  }

  const canFreeze = !world.freezeActive && (world.freezesRemaining === null || world.freezesRemaining > 0);
  if (canFreeze) {
    for (const crusher of world.crushers) {
      const cx = crusher.x + crusher.w / 2;
      const ahead = (cx - heroCx) * hero.facing;
      const dy = Math.abs(heroCy - (crusher.y + crusher.h / 2));
      if (ahead >= -12 && ahead <= crusher.freezeRange && dy <= 85) {
        candidates.push({
          id: `freeze:${crusher.id}`,
          actionType: 'FREEZE',
          priority: 2,
          distance: Math.abs(ahead),
          promptText: 'FREEZE',
          targetId: crusher.id,
          targetX: crusher.x,
          targetY: crusher.y,
        });
      }
    }
    for (const enemy of world.enemies) {
      if (!enemy.alive || enemy.kind !== 'crusher_bot') continue;
      const ex = enemy.x + enemy.w / 2;
      const ahead = (ex - heroCx) * hero.facing;
      if (ahead >= -10 && ahead <= 68 && !enemy.counterWindow) {
        candidates.push({
          id: `freeze_bot:${enemy.id}`,
          actionType: 'FREEZE',
          priority: 2,
          distance: Math.abs(ahead),
          promptText: 'FREEZE',
          targetId: enemy.id,
          targetX: enemy.x,
          targetY: enemy.y,
        });
      }
    }
  }

  // Falling Ceiling Ambush Traps -> JUMP over or FREEZE!
  for (const ft of world.fallingTraps) {
    if (ft.state === 'idle') continue;
    const fcx = ft.x + ft.w / 2;
    const ahead = (fcx - heroCx) * hero.facing;
    if (ft.state === 'landed' && canJump && ahead >= -6 && ahead <= 46) {
      candidates.push({
        id: `jump_fall:${ft.id}`,
        actionType: 'JUMP',
        priority: 3,
        distance: Math.abs(ahead),
        promptText: 'JUMP!',
        targetId: ft.id,
      });
    } else if (
      (ft.state === 'warning' || ft.state === 'falling') &&
      ahead >= -10 &&
      ahead <= 60 &&
      (canJump || canFreeze)
    ) {
      candidates.push({
        id: `avoid_fall:${ft.id}`,
        actionType: canJump ? 'JUMP' : 'FREEZE',
        priority: 2,
        distance: Math.abs(ahead),
        promptText: canJump ? 'DODGE!' : 'FREEZE',
        targetId: ft.id,
      });
    }
  }

  // ── PRIORITY 3: Enemy / Soldier / Dragon / Boss Melee Strike (ATTACK) ──
  for (const enemy of world.enemies) {
    if (!enemy.alive || enemy.kind === 'crusher_bot') continue;
    const ex = enemy.x + enemy.w / 2;
    const ahead = (ex - heroCx) * hero.facing;
    const dy = Math.abs(heroCy - (enemy.y + enemy.h / 2));
    const isFlying = FLYING_KINDS.has(enemy.kind);
    const maxRange =
      enemy.kind === 'boss_eater'
        ? 122
        : enemy.isBoss
          ? 98
          : isFlying
            ? 84
            : enemy.kind === 'soldier' || enemy.kind === 'archer'
              ? 68
              : 62;
    const maxDy = enemy.isBoss ? 78 : isFlying ? 68 : 42;
    if (ahead >= -14 && ahead <= maxRange && dy <= maxDy) {
      candidates.push({
        id: `attack:${enemy.id}`,
        actionType: 'ATTACK',
        priority: 3,
        distance: Math.abs(ahead),
        promptText: enemy.isBoss ? 'STRIKE!' : 'ATTACK',
        targetId: enemy.id,
        targetX: enemy.x,
        targetY: enemy.y,
      });
    }
  }

  // ── PRIORITY 4: Traversal (SLIDE or JUMP) ──
  if (!hero.isSliding) {
    for (const sz of world.slideZones) {
      if (
        heroCx >= sz.x - 10 &&
        heroCx <= sz.x + sz.w + 4 &&
        hero.y + hero.h >= sz.y &&
        hero.y <= sz.y + sz.h + 10
      ) {
        candidates.push({
          id: `slide:${sz.id}`,
          actionType: 'SLIDE',
          priority: 4,
          distance: Math.abs(heroCx - sz.x),
          promptText: 'SLIDE',
          targetId: sz.id,
        });
      }
    }
  }

  if (canJump) {
    for (const jm of world.jumpMarkers) {
      if (
        heroCx >= jm.x - 14 &&
        heroCx <= jm.x + jm.w + 10 &&
        hero.y + hero.h >= jm.y - 18 &&
        hero.y <= jm.y + jm.h + 24
      ) {
        candidates.push({
          id: `jump_marker:${jm.id}`,
          actionType: 'JUMP',
          priority: 4,
          distance: Math.abs(heroCx - (jm.x + jm.w / 2)),
          promptText: 'JUMP',
          targetId: jm.id,
        });
      }
    }

    for (const sp of world.spikes) {
      const ahead = (sp.x - heroCx) * hero.facing;
      const dy = Math.abs(hero.y + hero.h - (sp.y + 8));
      if (ahead >= -4 && ahead <= 54 && dy <= 24) {
        candidates.push({
          id: `jump_spike:${sp.id}`,
          actionType: 'JUMP',
          priority: 4,
          distance: Math.abs(ahead),
          promptText: 'JUMP',
          targetId: sp.id,
        });
      }
    }

    for (const ps of world.popupSpikes) {
      if (ps.state === 'hidden') continue;
      const ahead = (ps.x - heroCx) * hero.facing;
      const dy = Math.abs(hero.y + hero.h - (ps.y + 8));
      if (ahead >= -4 && ahead <= 62 && dy <= 24) {
        candidates.push({
          id: `jump_popup:${ps.id}`,
          actionType: 'JUMP',
          priority: 4,
          distance: Math.abs(ahead),
          promptText: 'JUMP!',
          targetId: ps.id,
        });
      }
    }

    // Portal Traps -> JUMP over them before they warp you!
    for (const pt of world.portalTraps) {
      if (!pt.armed || pt.cooldown > 0) continue;
      const ahead = (pt.x + pt.w / 2 - heroCx) * hero.facing;
      const dy = Math.abs(hero.y + hero.h - (pt.y + pt.h));
      if (ahead >= -2 && ahead <= 56 && dy <= 28) {
        candidates.push({
          id: `jump_ptrap:${pt.id}`,
          actionType: 'JUMP',
          priority: 4,
          distance: Math.abs(ahead),
          promptText: 'JUMP!',
          targetId: pt.id,
        });
      }
    }

    // Ledge / vanished crumbling floor gap detection
    const probeX = heroCx + hero.facing * 24;
    const feetY = hero.y + hero.h;
    const groundAhead = world.platforms.some(
      (p) =>
        !p.vanished &&
        p.kind !== 'low_ceiling' &&
        p.kind !== 'secret_wall' &&
        probeX >= p.x - 2 &&
        probeX <= p.x + p.w + 2 &&
        p.y >= feetY - 12 &&
        p.y <= feetY + 26
    );
    if (!groundAhead) {
      candidates.push({
        id: 'jump_ledge_gap',
        actionType: 'JUMP',
        priority: 4,
        distance: 20,
        promptText: 'JUMP',
      });
    }

    const stepAhead = world.platforms.some(
      (p) =>
        !p.vanished &&
        p.kind !== 'low_ceiling' &&
        p.kind !== 'secret_wall' &&
        (p.x - heroCx) * hero.facing > 4 &&
        (p.x - heroCx) * hero.facing < 44 &&
        p.y < feetY - 8 &&
        p.y >= feetY - 56
    );
    if (stepAhead) {
      candidates.push({
        id: 'jump_step_ahead',
        actionType: 'JUMP',
        priority: 4,
        distance: 22,
        promptText: 'JUMP',
      });
    }
  }

  if (candidates.length === 0) {
    return {
      id: 'neutral:flourish',
      actionType: 'FLOURISH',
      priority: 5,
      distance: 0,
      promptText: 'READY',
    };
  }

  candidates.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    if (Math.abs(a.distance - b.distance) > 0.5) return a.distance - b.distance;
    return a.id.localeCompare(b.id);
  });

  return candidates[0];
}

export function getActionAccentColor(action: ActionType): string {
  switch (action) {
    case 'JUMP':
      return '#22c55e';
    case 'FREEZE':
      return '#38bdf8';
    case 'PUSH':
      return '#f97316';
    case 'TELEPORT':
      return '#d946ef';
    case 'ATTACK':
      return '#ef4444';
    case 'COUNTER':
      return '#eab308';
    case 'SLIDE':
      return '#3b82f6';
    case 'REVERSE':
      return '#14b8a6';
    default:
      return '#dc2626';
  }
}
