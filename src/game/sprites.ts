import { ActionType, HeroAnimState, HeroCharacterId, HeroPaletteId, WorldId } from './types';

export interface WorldPalette {
  skyTop: string;
  skyBottom: string;
  farHill: string;
  midHill: string;
  tileTop: string;
  tileTopHighlight: string;
  tileBody: string;
  tileShadow: string;
  outline: string;
  accent: string;
  hazard: string;
}

export const WORLD_PALETTES: Record<WorldId, WorldPalette> = {
  meadows: {
    skyTop: '#2e86de',
    skyBottom: '#82ccdd',
    farHill: '#4ea8de',
    midHill: '#38a169',
    tileTop: '#4ade80',
    tileTopHighlight: '#bbf7d0',
    tileBody: '#92400e',
    tileShadow: '#5c2808',
    outline: '#161326',
    accent: '#facc15',
    hazard: '#ef4444',
  },
  factory: {
    skyTop: '#162447',
    skyBottom: '#2d4a7c',
    farHill: '#1f365c',
    midHill: '#355c8d',
    tileTop: '#7dd3fc',
    tileTopHighlight: '#e0f2fe',
    tileBody: '#475569',
    tileShadow: '#263142',
    outline: '#0f172a',
    accent: '#38bdf8',
    hazard: '#f97316',
  },
  sandstorm: {
    skyTop: '#c2410c',
    skyBottom: '#fdba74',
    farHill: '#ea580c',
    midHill: '#d97706',
    tileTop: '#fcd34d',
    tileTopHighlight: '#fef3c7',
    tileBody: '#b45309',
    tileShadow: '#78350f',
    outline: '#23140e',
    accent: '#fb7185',
    hazard: '#dc2626',
  },
  glitchgate: {
    skyTop: '#1e1038',
    skyBottom: '#4c1d95',
    farHill: '#31175e',
    midHill: '#581c87',
    tileTop: '#e879f9',
    tileTopHighlight: '#fae8ff',
    tileBody: '#3b0764',
    tileShadow: '#1e0536',
    outline: '#0d0417',
    accent: '#22d3ee',
    hazard: '#f43f5e',
  },
  tower: {
    skyTop: '#171c4a',
    skyBottom: '#3b2478',
    farHill: '#252666',
    midHill: '#432d8f',
    tileTop: '#fbbf24',
    tileTopHighlight: '#fef08a',
    tileBody: '#312e81',
    tileShadow: '#1e1b4b',
    outline: '#0d0b1e',
    accent: '#ef4444',
    hazard: '#f43f5e',
  },
};

const HERO_COLORS: Record<
  HeroPaletteId,
  { headband: string; tunic: string; tunicShade: string; accent: string; hair: string; skin: string }
> = {
  classic: {
    headband: '#ef4444',
    tunic: '#2563eb',
    tunicShade: '#1d4ed8',
    accent: '#facc15',
    hair: '#5c2e16',
    skin: '#fcd5b5',
  },
  cobalt: {
    headband: '#38bdf8',
    tunic: '#1e3a8a',
    tunicShade: '#172554',
    accent: '#e0f2fe',
    hair: '#1e293b',
    skin: '#fcd5b5',
  },
  mint: {
    headband: '#34d399',
    tunic: '#581c87',
    tunicShade: '#3b0764',
    accent: '#f472b6',
    hair: '#312e81',
    skin: '#fde6cc',
  },
  gold: {
    headband: '#fbbf24',
    tunic: '#991b1b',
    tunicShade: '#7f1d1d',
    accent: '#fef08a',
    hair: '#78350f',
    skin: '#fcd5b5',
  },
};

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function drawWorldBackground(
  ctx: CanvasRenderingContext2D,
  world: WorldId,
  camX: number,
  time: number,
  w: number,
  h: number
): void {
  const pal = WORLD_PALETTES[world];
  // 16-bit stepped sky bands (crisp retro gradient)
  const bands = 6;
  const bandH = Math.ceil(h / bands);
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = blendHex(pal.skyTop, pal.skyBottom, i / (bands - 1));
    ctx.fillRect(0, i * bandH, w, bandH);
  }

  // Distant celestial body / tower silhouette
  if (world === 'meadows') {
    // Pixel sun
    px(ctx, 355, 22, 18, 18, '#fef08a');
    px(ctx, 358, 25, 12, 12, '#fde047');
    // Distant clouds
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 110 - camX * 0.08 + time * 4) % (w + 90)) - 45;
      const cy = 24 + (i % 3) * 18;
      px(ctx, cx, cy, 34, 8, '#ffffff');
      px(ctx, cx + 6, cy - 5, 20, 6, '#ffffff');
      px(ctx, cx + 2, cy + 7, 30, 2, '#dbeafe');
    }
    // Distant Button Master Tower silhouette on horizon
    const tx = 290 - (camX * 0.05) % 450;
    px(ctx, tx, 56, 26, 95, '#3b5998');
    px(ctx, tx + 4, 42, 18, 14, '#3b5998');
    px(ctx, tx + 9, 30, 8, 12, '#2d4373');
    px(ctx, tx + 11, 24, 4, 6, '#ef4444'); // giant red button roof
  } else if (world === 'factory') {
    // Giant background gears
    for (let i = 0; i < 5; i++) {
      const gx = ((i * 120 - camX * 0.12) % (w + 120) + (w + 120)) % (w + 120) - 60;
      const gy = 54 + (i % 2) * 34;
      drawPixelGear(ctx, gx, gy, 18, time * (i % 2 === 0 ? 0.8 : -0.7), '#233b66');
    }
    // Hanging frosted pipes
    for (let i = 0; i < 6; i++) {
      const pipeX = ((i * 96 - camX * 0.18) % (w + 96) + (w + 96)) % (w + 96) - 32;
      px(ctx, pipeX, 0, 12, 56 + (i % 2) * 18, '#1e3257');
      px(ctx, pipeX + 2, 0, 3, 54 + (i % 2) * 18, '#38598b');
      px(ctx, pipeX - 2, 52 + (i % 2) * 18, 16, 6, '#38bdf8');
    }
  } else if (world === 'sandstorm') {
    // Large retro sunset sun
    px(ctx, 320, 30, 34, 34, '#fef08a');
    px(ctx, 316, 36, 42, 22, '#fde047');
    px(ctx, 316, 48, 42, 4, '#fb923c');
    // Distant pyramids
    for (let i = 0; i < 4; i++) {
      const px0 = ((i * 150 - camX * 0.1) % (w + 150) + (w + 150)) % (w + 150) - 70;
      for (let row = 0; row < 48; row += 4) {
        px(ctx, px0 + row, 160 - 48 + row, 96 - row * 2, 4, '#c2410c');
        px(ctx, px0 + 48, 160 - 48 + row, Math.max(0, 48 - row), 4, '#9a3412');
      }
    }
  } else if (world === 'glitchgate') {
    // Twinkling pixel stars & floating monoliths
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 53 - camX * 0.06) % w + w) % w;
      const sy = 14 + ((i * 37) % 120);
      const blink = Math.sin(time * 4 + i) > 0;
      px(ctx, sx, sy, blink ? 3 : 2, blink ? 3 : 2, i % 3 === 0 ? '#22d3ee' : '#e879f9');
    }
    for (let i = 0; i < 5; i++) {
      const mx = ((i * 115 - camX * 0.16) % (w + 115) + (w + 115)) % (w + 115) - 40;
      const my = 52 + Math.sin(time * 1.5 + i) * 6 + (i % 2) * 20;
      px(ctx, mx, my, 18, 42, '#2e1065');
      px(ctx, mx + 2, my + 2, 4, 38, '#581c87');
      px(ctx, mx + 7, my + 12, 4, 14, '#22d3ee');
    }
  } else if (world === 'tower') {
    // Grand cathedral pillars & stained glass button emblems
    for (let i = 0; i < 6; i++) {
      const px0 = ((i * 90 - camX * 0.14) % (w + 90) + (w + 90)) % (w + 90) - 30;
      px(ctx, px0, 0, 22, h, '#241f57');
      px(ctx, px0 + 3, 0, 4, h, '#383080');
      // Stained glass red button emblem between pillars
      const wx = px0 + 38;
      px(ctx, wx, 34, 24, 40, '#1e1b4b');
      px(ctx, wx + 2, 36, 20, 36, '#4338ca');
      px(ctx, wx + 6, 46, 12, 12, '#ef4444');
      px(ctx, wx + 8, 48, 5, 4, '#fca5a5');
    }
  }

  // Far parallax hills
  for (let x = -40; x < w + 60; x += 32) {
    const worldX = x + ((camX * 0.18) % 32);
    const idx = Math.floor((x + camX * 0.18) / 32);
    const hillH = 38 + Math.abs(Math.sin(idx * 0.9)) * 32;
    px(ctx, x - (camX * 0.18) % 32, h - hillH - 36, 34, hillH + 40, pal.farHill);
    void worldX;
  }

  // Midground landmarks (windmills in meadows, factory silhouettes, dunes)
  for (let i = 0; i < 6; i++) {
    const lx = ((i * 130 - camX * 0.32) % (w + 130) + (w + 130)) % (w + 130) - 50;
    const baseY = h - 42;
    if (world === 'meadows') {
      // Rolling midground hill + cute pixel windmill
      px(ctx, lx - 22, baseY - 12, 64, 54, pal.midHill);
      px(ctx, lx - 14, baseY - 18, 48, 8, '#4ade80');
      if (i % 2 === 0) {
        // Windmill tower
        px(ctx, lx + 4, baseY - 46, 12, 30, '#e2e8f0');
        px(ctx, lx + 6, baseY - 50, 8, 4, '#dc2626');
        px(ctx, lx + 8, baseY - 26, 4, 10, '#78350f');
        // Spinning blades
        const angle = time * 1.8 + i;
        ctx.save();
        ctx.translate(Math.round(lx + 10), Math.round(baseY - 42));
        ctx.rotate(angle);
        px(ctx, -14, -2, 28, 4, '#fef3c7');
        px(ctx, -2, -14, 4, 28, '#fef3c7');
        px(ctx, -2, -2, 4, 4, '#b45309');
        ctx.restore();
      }
    } else if (world === 'sandstorm') {
      px(ctx, lx - 20, baseY - 10, 72, 52, pal.midHill);
      if (i % 2 === 1) {
        // Sandstone arch
        px(ctx, lx, baseY - 34, 8, 26, '#9a3412');
        px(ctx, lx + 22, baseY - 34, 8, 26, '#9a3412');
        px(ctx, lx - 2, baseY - 38, 34, 6, '#fbbf24');
      }
    }
  }
}

function drawPixelGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  rot: number,
  color: string
) {
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  ctx.rotate(rot);
  px(ctx, -r * 0.7, -r * 0.7, r * 1.4, r * 1.4, color);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 4);
    px(ctx, -4, -r, 8, r * 2, color);
  }
  px(ctx, -5, -5, 10, 10, '#162447');
  ctx.restore();
}

export function drawPlatformTile(
  ctx: CanvasRenderingContext2D,
  world: WorldId,
  x: number,
  y: number,
  w: number,
  h: number,
  kind: string = 'solid'
): void {
  const pal = WORLD_PALETTES[world];
  const rx = Math.round(x);
  const ry = Math.round(y);
  const rw = Math.round(w);
  const rh = Math.round(h);

  if (kind === 'secret_wall') {
    // Cracked suspicious wall hiding a secret token!
    px(ctx, rx, ry, rw, rh, pal.tileBody);
    px(ctx, rx, ry, rw, 2, pal.outline);
    px(ctx, rx, ry, 2, rh, pal.outline);
    px(ctx, rx + rw - 2, ry, 2, rh, pal.outline);
    // Tell-tale crack zig-zag
    px(ctx, rx + 5, ry + 6, 4, 2, '#facc15');
    px(ctx, rx + 7, ry + 8, 2, 6, '#facc15');
    px(ctx, rx + 5, ry + 14, 4, 2, '#facc15');
    return;
  }

  if (kind === 'low_ceiling') {
    // Overhead beam / stone arch you must SLIDE under
    px(ctx, rx, ry, rw, rh, pal.outline);
    px(ctx, rx + 2, ry + 2, rw - 4, rh - 4, pal.tileShadow);
    for (let tx = rx + 4; tx < rx + rw - 8; tx += 12) {
      px(ctx, tx, ry + rh - 6, 6, 3, '#f59e0b'); // hazard yellow stripes
    }
    return;
  }

  // Outer pixel outline
  px(ctx, rx, ry, rw, rh, pal.outline);
  // Main tile body
  px(
    ctx,
    rx + 1,
    ry + 1,
    rw - 2,
    rh - 2,
    kind === 'ice' ? '#38bdf8' : kind === 'crumble' ? '#7c2d12' : pal.tileBody
  );

  // Crumble warning cracks!
  if (kind === 'crumble') {
    for (let cx = rx + 6; cx < rx + rw - 6; cx += 12) {
      px(ctx, cx, ry + 3, 2, 5, '#161326');
      px(ctx, cx + 2, ry + 7, 3, 2, '#161326');
      px(ctx, cx + 1, ry + 4, 2, 3, '#fbbf24');
    }
  }

  // Subtle brick / earth pattern
  const bodyShade = kind === 'ice' ? '#0284c7' : pal.tileShadow;
  for (let ty = ry + 8; ty < ry + rh - 4; ty += 12) {
    px(ctx, rx + 2, ty, rw - 4, 1, bodyShade);
    const offset = ((ty - ry) / 12) % 2 === 0 ? 0 : 8;
    for (let tx = rx + 8 + offset; tx < rx + rw - 4; tx += 16) {
      px(ctx, tx, ty, 1, Math.min(12, ry + rh - ty - 2), bodyShade);
    }
  }

  // Top grass / metal / sandstone cap
  const topColor = kind === 'ice' ? '#bae6fd' : kind === 'moving' ? '#f59e0b' : pal.tileTop;
  const topHi = kind === 'ice' ? '#ffffff' : pal.tileTopHighlight;
  px(ctx, rx + 1, ry + 1, rw - 2, Math.min(6, rh - 2), topColor);
  px(ctx, rx + 2, ry + 2, rw - 4, 2, topHi);

  // Pixel grass overhang notches in Meadows
  if (world === 'meadows' && kind === 'solid') {
    for (let tx = rx + 4; tx < rx + rw - 6; tx += 10) {
      px(ctx, tx, ry + 7, 4, 2, pal.tileTop);
    }
  }
}

function isMonsterBodyHero(characterId: HeroCharacterId): boolean {
  return (
    characterId === 'caveman_gronk' ||
    characterId === 'slime_king_blop' ||
    characterId === 'golem_titan' ||
    characterId === 'orc_krush' ||
    characterId === 'drake_ignis'
  );
}

function drawMonsterBodyHero(
  ctx: CanvasRenderingContext2D,
  anim: HeroAnimState,
  paletteId: HeroPaletteId,
  time: number,
  characterId: HeroCharacterId
): void {
  const col = HERO_COLORS[paletteId];
  const runCycle = Math.floor(time * 12) % 4;
  const bob =
    anim === 'run'
      ? runCycle % 2 === 0
        ? 0
        : -1
      : anim === 'idle'
        ? Math.round(Math.sin(time * 4))
        : 0;
  const armOffset = anim === 'run' ? (runCycle % 2 === 0 ? 1 : -1) : 0;
  const leftLegX =
    anim === 'run'
      ? runCycle === 0
        ? -6
        : runCycle === 2
          ? 2
          : -3
      : anim === 'jump'
        ? -6
        : -5;
  const rightLegX =
    anim === 'run'
      ? runCycle === 0
        ? 2
        : runCycle === 2
          ? -6
          : 1
      : anim === 'jump'
        ? 2
        : 1;
  const leftLegY = anim === 'jump' ? -5 : -4;
  const rightLegY = anim === 'jump' ? -3 : -4;

  // Compact low-profile slide pose for all monster-body heroes
  if (anim === 'slide') {
    if (characterId === 'caveman_gronk') {
      px(ctx, -10, -10, 20, 9, '#161326');
      px(ctx, -9, -9, 18, 7, '#d97706');
      px(ctx, -7, -8, 4, 3, '#78350f');
      px(ctx, 2, -11, 7, 7, '#e2a373');
      px(ctx, 1, -12, 8, 4, '#5c3317');
      px(ctx, 6, -9, 2, 2, '#161326');
      // Wooden hammer gripped low during slide
      px(ctx, 7, -8, 9, 2, '#92400e');
      px(ctx, 13, -11, 5, 8, '#78350f');
      px(ctx, 14, -10, 3, 6, '#b45309');
    } else if (characterId === 'slime_king_blop') {
      px(ctx, -11, -8, 22, 8, '#161326');
      px(ctx, -10, -7, 20, 6, '#10b981');
      px(ctx, -7, -6, 6, 2, '#a7f3d0');
      px(ctx, 1, -11, 6, 3, '#facc15');
      px(ctx, 3, -5, 2, 2, '#161326');
      px(ctx, 7, -5, 2, 2, '#161326');
    } else if (characterId === 'golem_titan') {
      px(ctx, -11, -10, 22, 9, '#161326');
      px(ctx, -10, -9, 20, 7, '#64748b');
      px(ctx, -8, -8, 16, 3, '#94a3b8');
      px(ctx, 4, -7, 3, 2, '#38bdf8');
      px(ctx, 8, -7, 2, 2, '#38bdf8');
    } else if (characterId === 'orc_krush') {
      px(ctx, -10, -10, 20, 9, '#161326');
      px(ctx, -9, -9, 18, 7, '#4d7c0f');
      px(ctx, 2, -11, 7, 7, '#65a30d');
      px(ctx, 6, -9, 2, 2, '#fde047');
      px(ctx, 7, -6, 2, 2, '#ffffff');
    } else {
      // Dragonkin Ignis low fire-glide
      px(ctx, -10, -10, 20, 9, '#161326');
      px(ctx, -9, -9, 18, 7, '#dc2626');
      px(ctx, -6, -5, 12, 3, '#facc15');
      px(ctx, 5, -9, 2, 2, '#fde047');
    }
    px(ctx, -12, -4, 5, 4, '#ffffff');
    return;
  }

  // ── 1. CAVEMAN GRONK (Bulky Muscular Brute with Big Wooden Hammer in Hand!) ──
  if (characterId === 'caveman_gronk') {
    const skin = '#e2a373';
    const skinShade = '#c68352';

    // Thick bare feet / leather sandals
    px(ctx, leftLegX - 1, leftLegY - 1, 7, 5, '#161326');
    px(ctx, leftLegX, leftLegY, 5, 3, skinShade);
    px(ctx, rightLegX - 1, rightLegY - 1, 7, 5, '#161326');
    px(ctx, rightLegX, rightLegY, 5, 3, skin);
    px(ctx, rightLegX, rightLegY + 2, 5, 1, '#78350f');

    // Broad muscular caveman torso + spotted tiger-pelt tunic!
    px(ctx, -9, -15 + bob, 17, 12, '#161326');
    px(ctx, -8, -14 + bob, 15, 10, skin);
    px(ctx, -8, -10 + bob, 15, 6, '#f59e0b'); // tiger-pelt skirt/tunic
    px(ctx, -7, -14 + bob, 8, 6, '#f59e0b'); // diagonal shoulder strap pelt
    px(ctx, -6, -13 + bob, 2, 2, '#78350f'); // tiger spots
    px(ctx, -3, -9 + bob, 2, 2, '#78350f');
    px(ctx, 2, -8 + bob, 2, 2, '#78350f');
    px(ctx, -8, -6 + bob, 15, 2, col.headband); // palette belt accent
    px(ctx, 3, -13 + bob, 3, 3, skinShade); // muscular chest shade

    // Back arm behind body
    px(ctx, -10, -13 + bob - armOffset, 4, 7, '#161326');
    px(ctx, -9, -12 + bob - armOffset, 2, 5, skinShade);

    // Rugged caveman head + wild messy hair + thick brow + bushy beard!
    px(ctx, -7, -24 + bob, 14, 11, '#161326');
    px(ctx, -6, -23 + bob, 12, 9, skin);
    // Shaggy wild hair
    px(ctx, -8, -26 + bob, 15, 5, '#5c3317');
    px(ctx, -9, -23 + bob, 4, 8, '#5c3317');
    px(ctx, -5, -27 + bob, 4, 2, '#78350f');
    px(ctx, 1, -27 + bob, 5, 2, '#78350f');
    px(ctx, -6, -22 + bob, 12, 2, col.headband); // caveman bone/cloth brow band
    // Bushy caveman beard
    px(ctx, -5, -16 + bob, 11, 3, '#5c3317');
    px(ctx, -3, -14 + bob, 8, 2, '#451a03');
    // Eyes
    if (anim === 'hit' || anim === 'comicFail') {
      px(ctx, 0, -19 + bob, 2, 2, '#161326');
      px(ctx, 3, -19 + bob, 2, 2, '#161326');
      const starX = Math.cos(time * 12) * 6;
      px(ctx, starX - 1, -30, 3, 3, '#fde047');
    } else {
      px(ctx, -1, -20 + bob, 7, 1, '#451a03'); // heavy caveman unibrow
      px(ctx, 0, -19 + bob, 2, 2, '#161326');
      px(ctx, 3, -19 + bob, 2, 2, '#161326');
      px(ctx, 0, -19 + bob, 1, 1, '#ffffff');
      px(ctx, 3, -19 + bob, 1, 1, '#ffffff');
    }

    // ── BIG WOODEN HAMMER HELD IN HAND! ──
    if (anim === 'attack') {
      // Swinging giant wooden hammer smash forward!
      px(ctx, 5, -13 + bob, 5, 5, '#161326');
      px(ctx, 6, -12 + bob, 3, 3, skin);
      // Horizontal wooden handle
      px(ctx, 8, -12 + bob, 11, 3, '#161326');
      px(ctx, 8, -11 + bob, 10, 2, '#92400e');
      // Heavy smashed wooden hammerhead
      px(ctx, 15, -19 + bob, 9, 14, '#161326');
      px(ctx, 16, -18 + bob, 7, 12, '#78350f');
      px(ctx, 17, -17 + bob, 5, 4, '#b45309');
      px(ctx, 17, -11 + bob, 5, 2, '#e2e8f0'); // lashed rope strap
      // Impact shockwave burst
      px(ctx, 23, -21 + bob, 4, 3, '#fde047');
      px(ctx, 25, -14 + bob, 4, 4, '#ffffff');
      px(ctx, 23, -7 + bob, 4, 3, '#f97316');
    } else {
      // Front muscular hand gripping upright chunky wooden hammer!
      const hx = 5 + armOffset;
      const hy = -12 + bob;
      // Wooden handle extending up into mallet head
      px(ctx, hx + 2, hy - 8, 4, 13, '#161326');
      px(ctx, hx + 3, hy - 7, 2, 11, '#92400e');
      // Big chunky wooden hammer head at top of handle!
      px(ctx, hx - 2, hy - 14, 12, 8, '#161326');
      px(ctx, hx - 1, hy - 13, 10, 6, '#78350f');
      px(ctx, hx, hy - 12, 8, 2, '#b45309'); // wood grain highlight
      px(ctx, hx + 2, hy - 13, 3, 6, '#cbd5e1'); // bone/rope lash binding
      px(ctx, hx + 3, hy - 12, 1, 4, '#f8fafc');
      // Gronk's hand clenched around hammer shaft
      px(ctx, hx, hy, 6, 5, '#161326');
      px(ctx, hx + 1, hy + 1, 4, 3, skin);
      if (anim === 'freeze') {
        px(ctx, hx + 1, hy - 16, 4, 4, '#38bdf8');
      }
    }
    return;
  }

  // ── 2. KING BLOP (Bouncy Crowned Royal Slime Monster Hero) ──
  if (characterId === 'slime_king_blop') {
    const bounce = anim === 'run' ? (runCycle % 2 === 0 ? 1 : -1) : Math.round(Math.sin(time * 6));
    const sw = bounce > 0 ? 1 : -1;
    // Outer translucent jelly dome
    px(ctx, -10 - sw, -17 + sw + bob, 20 + sw * 2, 17 - sw, '#161326');
    px(ctx, -9 - sw, -16 + sw + bob, 18 + sw * 2, 15 - sw, '#10b981');
    px(ctx, -8 - sw, -15 + sw + bob, 16 + sw * 2, 7, '#34d399');
    px(ctx, -9 - sw, -5 + bob, 18 + sw * 2, 4, '#059669');
    // Glossy jelly shine bubbles & palette core
    px(ctx, -6, -13 + sw + bob, 4, 3, '#d1fae5');
    px(ctx, -5, -9 + bob, 3, 2, col.accent);
    // Cute wide royal slime eyes
    if (anim === 'hit' || anim === 'comicFail') {
      px(ctx, -2, -10 + bob, 2, 2, '#fef08a');
      px(ctx, 4, -10 + bob, 2, 2, '#fef08a');
    } else {
      px(ctx, -1, -11 + sw + bob, 3, 4, '#161326');
      px(ctx, 4, -11 + sw + bob, 3, 4, '#161326');
      px(ctx, 0, -11 + sw + bob, 1, 2, '#ffffff');
      px(ctx, 5, -11 + sw + bob, 1, 2, '#ffffff');
      px(ctx, -3, -8 + sw + bob, 2, 1, '#fb7185');
      px(ctx, 7, -8 + sw + bob, 2, 1, '#fb7185');
    }
    // Tiny golden royal crown perched on slime head!
    px(ctx, -5, -22 + sw + bob, 10, 6, '#161326');
    px(ctx, -4, -20 + sw + bob, 8, 3, '#f59e0b');
    px(ctx, -4, -22 + sw + bob, 2, 2, '#fef08a');
    px(ctx, -1, -23 + sw + bob, 2, 3, '#fef08a');
    px(ctx, 2, -22 + sw + bob, 2, 2, '#fef08a');
    px(ctx, -1, -19 + sw + bob, 2, 2, col.headband); // crown gem

    if (anim === 'attack') {
      px(ctx, 9, -15 + bob, 13, 3, '#6ee7b7');
      px(ctx, 11, -12 + bob, 14, 5, '#34d399');
      px(ctx, 14, -11 + bob, 9, 3, '#ffffff');
      px(ctx, 10, -7 + bob, 11, 3, '#10b981');
    } else if (anim === 'freeze') {
      px(ctx, 6, -16 + bob, 6, 6, '#38bdf8');
      px(ctx, 8, -14 + bob, 2, 2, '#ffffff');
    }
    return;
  }

  // ── 3. STONE GOLEM CRAG (Hulking Mossy Granite Monster with Glowing Rune Core) ──
  if (characterId === 'golem_titan') {
    // Heavy stone pillar legs
    px(ctx, leftLegX - 1, leftLegY - 2, 7, 6, '#161326');
    px(ctx, leftLegX, leftLegY - 1, 5, 4, '#475569');
    px(ctx, rightLegX - 1, rightLegY - 2, 7, 6, '#161326');
    px(ctx, rightLegX, rightLegY - 1, 5, 4, '#64748b');

    // Massive broad granite monster torso + mossy shoulder ledges!
    px(ctx, -10, -18 + bob, 20, 14, '#161326');
    px(ctx, -9, -17 + bob, 18, 12, '#64748b');
    px(ctx, -9, -17 + bob, 18, 4, '#94a3b8'); // stone highlight top
    px(ctx, -8, -18 + bob, 6, 3, '#22c55e'); // green moss on shoulder
    px(ctx, 4, -17 + bob, 4, 2, '#16a34a');
    // Glowing cyan rune crystal core in chest
    px(ctx, -2, -13 + bob, 5, 6, '#161326');
    px(ctx, -1, -12 + bob, 3, 4, '#38bdf8');
    px(ctx, 0, -11 + bob, 1, 2, '#e0f2fe');
    px(ctx, -9, -7 + bob, 18, 2, col.tunic); // palette rune belt

    // Monolithic blocky stone head
    px(ctx, -6, -26 + bob, 12, 9, '#161326');
    px(ctx, -5, -25 + bob, 10, 7, '#64748b');
    px(ctx, -5, -25 + bob, 10, 2, '#cbd5e1');
    px(ctx, -4, -26 + bob, 4, 2, '#22c55e'); // top moss tuft
    // Glowing rune eyes
    const eyeCol = anim === 'hit' || anim === 'comicFail' ? '#ef4444' : '#38bdf8';
    px(ctx, -1, -22 + bob, 3, 2, eyeCol);
    px(ctx, 3, -22 + bob, 2, 2, eyeCol);

    // Oversized heavy boulder fists!
    if (anim === 'attack') {
      px(ctx, 8, -16 + bob, 12, 11, '#161326');
      px(ctx, 9, -15 + bob, 10, 9, '#94a3b8');
      px(ctx, 11, -13 + bob, 6, 5, '#38bdf8');
      px(ctx, 19, -18 + bob, 5, 14, '#7dd3fc');
      px(ctx, 21, -15 + bob, 4, 8, '#ffffff');
    } else {
      px(ctx, 5 + armOffset, -13 + bob, 8, 8, '#161326');
      px(ctx, 6 + armOffset, -12 + bob, 6, 6, '#94a3b8');
      px(ctx, 7 + armOffset, -10 + bob, 4, 2, '#38bdf8');
    }
    return;
  }

  // ── 4. ORC WARLORD KRUSH (Hulking Green Tusked Orc with Spiked War-Mace!) ──
  if (characterId === 'orc_krush') {
    const orcGreen = '#65a30d';
    const orcDark = '#3f6212';

    // Iron-shod war boots
    px(ctx, leftLegX - 1, leftLegY - 1, 7, 5, '#161326');
    px(ctx, leftLegX, leftLegY, 5, 3, '#475569');
    px(ctx, rightLegX - 1, rightLegY - 1, 7, 5, '#161326');
    px(ctx, rightLegX, rightLegY, 5, 3, '#64748b');

    // Broad muscular orc chest + spiked pauldron + war belt
    px(ctx, -9, -15 + bob, 17, 12, '#161326');
    px(ctx, -8, -14 + bob, 15, 10, orcGreen);
    px(ctx, -8, -10 + bob, 15, 6, orcDark);
    // Spiked metal shoulder armor
    px(ctx, -10, -16 + bob, 7, 6, '#161326');
    px(ctx, -9, -15 + bob, 5, 4, '#64748b');
    px(ctx, -10, -18 + bob, 2, 3, '#e2e8f0'); // shoulder spike
    px(ctx, -7, -18 + bob, 2, 3, '#e2e8f0');
    // Leather war belt + palette war-paint sash
    px(ctx, -8, -7 + bob, 15, 3, '#451a03');
    px(ctx, -1, -7 + bob, 4, 3, col.accent);

    // Fierce tusked orc head + Mohawk
    px(ctx, -7, -24 + bob, 14, 10, '#161326');
    px(ctx, -6, -23 + bob, 12, 8, orcGreen);
    px(ctx, -3, -27 + bob, 6, 4, '#161326'); // Mohawk
    px(ctx, -2, -26 + bob, 4, 3, col.headband);
    // Pointy orc ear
    px(ctx, -9, -21 + bob, 3, 3, orcDark);
    // Fierce eyes & upward white tusks!
    px(ctx, 0, -20 + bob, 2, 2, '#ef4444');
    px(ctx, 3, -20 + bob, 2, 2, '#ef4444');
    px(ctx, -1, -17 + bob, 2, 3, '#ffffff'); // left tusk
    px(ctx, 4, -17 + bob, 2, 3, '#ffffff'); // right tusk

    // Heavy Spiked Iron War-Mace held in hand!
    if (anim === 'attack') {
      px(ctx, 6, -13 + bob, 11, 3, '#78350f');
      px(ctx, 14, -18 + bob, 10, 11, '#161326');
      px(ctx, 15, -17 + bob, 8, 9, '#94a3b8');
      px(ctx, 22, -19 + bob, 4, 3, '#fef08a');
      px(ctx, 23, -13 + bob, 5, 4, '#bef264');
      px(ctx, 21, -7 + bob, 4, 3, '#f97316');
    } else {
      const mx = 5 + armOffset;
      const my = -12 + bob;
      // Steel shaft
      px(ctx, mx + 2, my - 7, 3, 12, '#161326');
      px(ctx, mx + 3, my - 6, 1, 10, '#94a3b8');
      // Spiked mace ball
      px(ctx, mx - 1, my - 14, 9, 8, '#161326');
      px(ctx, mx, my - 13, 7, 6, '#64748b');
      px(ctx, mx + 1, my - 12, 3, 3, '#cbd5e1');
      px(ctx, mx + 2, my - 16, 2, 2, '#f8fafc'); // top spike
      px(ctx, mx + 8, my - 11, 2, 2, '#f8fafc'); // side spike
      px(ctx, mx - 3, my - 11, 2, 2, '#f8fafc');
      // Green orc fist
      px(ctx, mx, my, 6, 5, '#161326');
      px(ctx, mx + 1, my + 1, 4, 3, orcGreen);
    }
    return;
  }

  // ── 5. DRAGONKIN BRUTE IGNIS (Scaled Crimson Dragon-Body Hero with Wings, Horns & Tail!) ──
  const flap = Math.round(Math.sin(time * 12) * 2);
  const scaleMain = '#dc2626';
  const scaleDark = '#991b1b';

  // Spiky wagging dragon tail + flapping back wing!
  px(ctx, -14, -8 + bob + flap, 7, 4, '#161326');
  px(ctx, -13, -7 + bob + flap, 5, 2, scaleMain);
  px(ctx, -15, -10 + bob + flap, 3, 3, '#facc15');
  px(ctx, -14, -20 + bob - flap, 8, 9, '#161326');
  px(ctx, -13, -19 + bob - flap, 6, 7, scaleDark);
  px(ctx, -12, -17 + bob - flap, 4, 4, '#f97316');

  // Clawed dragon legs
  px(ctx, leftLegX - 1, leftLegY - 1, 7, 5, '#161326');
  px(ctx, leftLegX, leftLegY, 5, 3, scaleDark);
  px(ctx, rightLegX - 1, rightLegY - 1, 7, 5, '#161326');
  px(ctx, rightLegX, rightLegY, 5, 3, scaleMain);
  px(ctx, rightLegX + 4, rightLegY + 1, 2, 2, '#fef08a'); // toe claw

  // Scaled dragon chest + golden belly plates
  px(ctx, -8, -15 + bob, 16, 12, '#161326');
  px(ctx, -7, -14 + bob, 14, 10, scaleMain);
  px(ctx, -1, -13 + bob, 7, 8, '#facc15'); // golden dragon belly
  px(ctx, 0, -10 + bob, 6, 1, '#d97706');
  px(ctx, 0, -7 + bob, 6, 1, '#d97706');
  px(ctx, -7, -6 + bob, 14, 2, col.tunic); // palette belt accent

  // Horned Dragon Head & Extended Snout!
  px(ctx, -6, -24 + bob, 15, 10, '#161326');
  px(ctx, -5, -23 + bob, 13, 8, scaleMain);
  px(ctx, 4, -20 + bob, 6, 5, '#161326'); // protruding dragon snout
  px(ctx, 4, -19 + bob, 5, 3, scaleMain);
  px(ctx, 7, -19 + bob, 2, 1, '#fde047'); // nostril spark
  // Curved golden dragon horns
  px(ctx, -7, -28 + bob, 4, 5, '#f59e0b');
  px(ctx, -6, -29 + bob, 2, 2, '#fef08a');
  px(ctx, -1, -27 + bob, 3, 4, '#f59e0b');
  // Fierce golden dragon eye
  px(ctx, 1, -21 + bob, 3, 3, '#fde047');
  px(ctx, 2, -20 + bob, 1, 2, '#161326');

  // Blazing fire claws!
  if (anim === 'attack') {
    px(ctx, 6, -14 + bob, 6, 6, '#f97316');
    px(ctx, 10, -19 + bob, 15, 4, '#ef4444');
    px(ctx, 13, -15 + bob, 14, 5, '#f97316');
    px(ctx, 15, -14 + bob, 10, 3, '#fef08a');
    px(ctx, 11, -10 + bob, 12, 3, '#facc15');
  } else {
    const cx = 4 + armOffset;
    px(ctx, cx, -11 + bob, 6, 5, '#161326');
    px(ctx, cx + 1, -10 + bob, 4, 3, scaleMain);
    px(ctx, cx + 5, -11 + bob, 2, 4, '#f97316'); // glowing flame claws
    px(ctx, cx + 6, -10 + bob, 1, 2, '#fef08a');
  }
}

export function drawHero(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  anim: HeroAnimState,
  paletteId: HeroPaletteId,
  time: number,
  invulnTimer: number,
  squashX: number,
  squashY: number,
  characterId: HeroCharacterId = 'knight_leo'
): void {
  if (invulnTimer > 0 && Math.floor(time * 20) % 2 === 0) return;

  const col = HERO_COLORS[paletteId];
  const cx = Math.round(x + 8);
  const by = Math.round(y + 18);

  // Route monster-body heroes to their dedicated chunky 16-bit monster renderer!
  if (isMonsterBodyHero(characterId)) {
    ctx.save();
    ctx.translate(cx, by);
    ctx.scale(facing * squashX, squashY);
    if (anim === 'teleport') {
      ctx.globalAlpha = 0.65 + Math.sin(time * 40) * 0.35;
    }
    drawMonsterBodyHero(ctx, anim, paletteId, time, characterId);
    ctx.restore();
    return;
  }

  const isFemale =
    characterId === 'valkyrie_aria' ||
    characterId === 'mage_lyra' ||
    characterId === 'ranger_zara' ||
    characterId === 'queen_pixelia' ||
    characterId === 'frost_elena';

  const charHair =
    characterId === 'valkyrie_aria' || characterId === 'queen_pixelia'
      ? '#facc15'
      : characterId === 'mage_lyra'
        ? '#c084fc'
        : characterId === 'frost_elena'
          ? '#7dd3fc'
          : characterId === 'ranger_zara'
            ? '#b45309'
            : characterId === 'shadow_kael' || characterId === 'samurai_kenji'
              ? '#0f172a'
              : col.hair;

  const charTrim =
    characterId === 'valkyrie_aria' || characterId === 'queen_pixelia'
      ? '#fde047'
      : characterId === 'shadow_kael' || characterId === 'frost_elena'
        ? '#38bdf8'
        : characterId === 'mage_lyra'
          ? '#e879f9'
          : characterId === 'paladin_rohan'
            ? '#facc15'
            : characterId === 'samurai_kenji'
              ? '#fb923c'
              : characterId === 'ranger_zara'
                ? '#4ade80'
                : col.accent;

  ctx.save();
  ctx.translate(cx, by);
  ctx.scale(facing * squashX, squashY);

  // Sliding pose (compact low profile!)
  if (anim === 'slide') {
    px(ctx, -9, -9, 18, 8, '#161326');
    px(
      ctx,
      -8,
      -8,
      16,
      6,
      characterId === 'queen_pixelia'
        ? '#ec4899'
        : characterId === 'frost_elena'
          ? '#0284c7'
          : characterId === 'samurai_kenji'
            ? '#991b1b'
            : col.tunic
    );
    px(ctx, 2, -10, 7, 6, characterId === 'paladin_rohan' ? '#cbd5e1' : col.skin);
    px(
      ctx,
      1,
      -11,
      8,
      3,
      characterId === 'queen_pixelia'
        ? '#facc15'
        : characterId === 'shadow_kael'
          ? '#1e293b'
          : characterId === 'samurai_kenji'
            ? '#dc2626'
            : col.headband
    );
    if (isFemale) {
      px(ctx, -5, -10, 6, 3, charHair);
    }
    px(ctx, 6, -8, 2, 2, characterId === 'shadow_kael' ? '#38bdf8' : '#161326');
    px(ctx, -10, -4, 5, 4, '#ffffff');
    ctx.restore();
    return;
  }

  // Teleport flash dissolve
  if (anim === 'teleport') {
    ctx.globalAlpha = 0.65 + Math.sin(time * 40) * 0.35;
  }

  const runCycle = Math.floor(time * 12) % 4;
  const bob =
    anim === 'run'
      ? runCycle % 2 === 0
        ? 0
        : -1
      : anim === 'idle'
        ? Math.round(Math.sin(time * 4))
        : 0;
  const tailWave = Math.round(Math.sin(time * 16) * 1.5);

  // Back accessories (ponytail, cape, cloak, scarf, wings, headband tail)
  if (characterId === 'knight_leo') {
    // Classic flowing headband tail
    px(ctx, -10, -16 + bob + tailWave, 5, 3, col.headband);
    px(ctx, -12, -15 + bob - tailWave, 3, 2, col.headband);
  } else if (characterId === 'valkyrie_aria') {
    // Small feathered wing + flowing golden high ponytail
    px(ctx, -11, -13 + bob, 6, 4, '#f8fafc');
    px(ctx, -12, -12 + bob + tailWave, 4, 2, '#fde047');
    px(ctx, -11, -20 + bob + tailWave, 6, 4, '#161326');
    px(ctx, -10, -19 + bob + tailWave, 5, 3, charHair);
    px(ctx, -13, -17 + bob - tailWave, 4, 3, '#fde047');
  } else if (characterId === 'shadow_kael') {
    // Long flowing shinobi scarf
    px(ctx, -11, -13 + bob + tailWave, 6, 3, col.headband);
    px(ctx, -14, -12 + bob - tailWave, 4, 2, '#38bdf8');
  } else if (characterId === 'mage_lyra') {
    // Mystic flowing violet braid
    px(ctx, -10, -16 + bob + tailWave, 4, 7, '#161326');
    px(ctx, -9, -15 + bob + tailWave, 3, 6, charHair);
    px(ctx, -9, -10 + bob + tailWave, 2, 2, '#fde047');
  } else if (characterId === 'paladin_rohan') {
    // Heroic royal knight cape
    px(ctx, -11, -12 + bob, 6, 9, '#161326');
    px(ctx, -10, -11 + bob + Math.max(0, tailWave), 5, 7, col.headband);
    px(ctx, -10, -6 + bob + Math.max(0, tailWave), 5, 2, '#facc15');
  } else if (characterId === 'ranger_zara') {
    // Emerald forest ranger cloak
    px(ctx, -11, -13 + bob, 6, 9, '#161326');
    px(ctx, -10, -12 + bob + Math.max(0, tailWave), 5, 7, '#15803d');
    px(ctx, -9, -11 + bob, 3, 4, '#22c55e');
  } else if (characterId === 'queen_pixelia') {
    // Flowing golden royal hair + pink/gold royal mantle cape!
    px(ctx, -12, -13 + bob, 7, 10, '#161326');
    px(ctx, -11, -12 + bob + Math.max(0, tailWave), 6, 8, '#db2777');
    px(ctx, -11, -6 + bob + Math.max(0, tailWave), 6, 2, '#fde047');
    px(ctx, -10, -20 + bob + tailWave, 5, 9, '#161326');
    px(ctx, -9, -19 + bob + tailWave, 4, 8, '#facc15');
  } else if (characterId === 'samurai_kenji') {
    // Flowing crimson samurai battle sash
    px(ctx, -11, -12 + bob + tailWave, 6, 4, '#dc2626');
    px(ctx, -13, -10 + bob - tailWave, 4, 3, '#f59e0b');
  } else if (characterId === 'frost_elena') {
    // Shimmering icy crystal cloak + flowing glacier hair
    px(ctx, -12, -13 + bob, 7, 10, '#161326');
    px(ctx, -11, -12 + bob + Math.max(0, tailWave), 6, 8, '#0284c7');
    px(ctx, -10, -11 + bob, 4, 5, '#bae6fd');
    px(ctx, -10, -19 + bob + tailWave, 4, 7, '#7dd3fc');
  }

  // Legs & boots
  const leftLegX =
    anim === 'run'
      ? runCycle === 0
        ? -5
        : runCycle === 2
          ? 2
          : -2
      : anim === 'jump'
        ? -5
        : -4;
  const rightLegX =
    anim === 'run'
      ? runCycle === 0
        ? 2
        : runCycle === 2
          ? -5
          : 1
      : anim === 'jump'
        ? 2
        : 1;
  const leftLegY = anim === 'jump' ? -5 : -4;
  const rightLegY = anim === 'jump' ? -3 : -4;

  const bootColor =
    characterId === 'shadow_kael' || characterId === 'samurai_kenji'
      ? '#334155'
      : characterId === 'paladin_rohan'
        ? '#cbd5e1'
        : characterId === 'queen_pixelia'
          ? '#fde047'
          : characterId === 'frost_elena'
            ? '#bae6fd'
            : characterId === 'ranger_zara'
              ? '#78350f'
              : '#f8fafc';

  px(ctx, leftLegX - 1, leftLegY - 1, 6, 5, '#161326');
  px(ctx, leftLegX, leftLegY, 4, 3, bootColor);
  px(ctx, rightLegX - 1, rightLegY - 1, 6, 5, '#161326');
  px(ctx, rightLegX, rightLegY, 4, 3, bootColor);
  px(ctx, rightLegX + 2, rightLegY + 2, 2, 1, charTrim);

  // Torso / tunic / armor / robe / royal gown
  px(ctx, -6, -12 + bob, 12, 9, '#161326');
  if (characterId === 'queen_pixelia') {
    // Iconic Queen Pixelia royal pink gown + flared hem + golden sash!
    px(ctx, -6, -11 + bob, 12, 9, '#ec4899');
    px(ctx, -7, -6 + bob, 14, 4, '#161326');
    px(ctx, -6, -6 + bob, 12, 3, '#ec4899');
    px(ctx, -3, -11 + bob, 6, 8, '#f472b6');
    px(ctx, -5, -8 + bob, 10, 2, '#fde047'); // golden sash
    px(ctx, 0, -10 + bob, 2, 2, col.accent); // palette brooch jewel
  } else if (characterId === 'samurai_kenji') {
    // Crimson-gold lacquered samurai armor plates
    px(ctx, -5, -11 + bob, 10, 7, '#991b1b');
    px(ctx, -5, -10 + bob, 10, 2, '#dc2626');
    px(ctx, -5, -7 + bob, 10, 2, '#1e293b');
    px(ctx, -1, -11 + bob, 3, 6, '#f59e0b');
    px(ctx, 0, -7 + bob, 2, 2, col.accent);
  } else if (characterId === 'frost_elena') {
    // Ice Empress frost robe with sparkling diamond hem
    px(ctx, -5, -11 + bob, 10, 8, '#0284c7');
    px(ctx, -6, -5 + bob, 12, 2, '#bae6fd');
    px(ctx, -2, -11 + bob, 5, 7, '#38bdf8');
    px(ctx, 0, -9 + bob, 2, 3, '#ffffff');
  } else if (characterId === 'paladin_rohan') {
    // Plated steel knight chestplate + palette crest
    px(ctx, -5, -11 + bob, 10, 7, '#cbd5e1');
    px(ctx, -5, -7 + bob, 10, 3, '#64748b');
    px(ctx, -2, -10 + bob, 5, 5, col.tunic);
    px(ctx, 0, -9 + bob, 2, 3, '#facc15');
  } else if (characterId === 'shadow_kael') {
    // Dark shinobi vest + glowing belt sash
    px(ctx, -5, -11 + bob, 10, 7, '#1e293b');
    px(ctx, -4, -10 + bob, 8, 4, col.tunicShade);
    px(ctx, -5, -6 + bob, 10, 2, col.headband);
    px(ctx, 0, -6 + bob, 3, 2, '#38bdf8');
  } else if (characterId === 'mage_lyra') {
    // Mystic sorceress robe with flared hem
    px(ctx, -5, -11 + bob, 10, 8, col.tunic);
    px(ctx, -6, -5 + bob, 12, 2, col.tunicShade);
    px(ctx, -1, -11 + bob, 3, 7, '#c084fc');
    px(ctx, 0, -6 + bob, 2, 2, '#fde047');
  } else if (characterId === 'valkyrie_aria') {
    // Valkyrie armored tunic + flared skirt hem
    px(ctx, -5, -11 + bob, 10, 7, col.tunic);
    px(ctx, -6, -6 + bob, 12, 3, col.headband);
    px(ctx, -5, -7 + bob, 10, 2, '#161326');
    px(ctx, 0, -7 + bob, 3, 2, '#fde047');
  } else if (characterId === 'ranger_zara') {
    // Agile forest ranger tunic + quiver strap
    px(ctx, -5, -11 + bob, 10, 7, '#166534');
    px(ctx, -5, -7 + bob, 10, 3, col.tunicShade);
    px(ctx, -4, -11 + bob, 2, 6, '#92400e');
    px(ctx, -5, -6 + bob, 10, 2, '#161326');
    px(ctx, 0, -6 + bob, 3, 2, '#4ade80');
  } else {
    // Sir Leo classic hero tunic
    px(ctx, -5, -11 + bob, 10, 7, col.tunic);
    px(ctx, -5, -7 + bob, 10, 3, col.tunicShade);
    px(ctx, -5, -6 + bob, 10, 2, '#161326');
    px(ctx, 0, -6 + bob, 3, 2, col.accent);
  }

  // Head & Character-specific Hair / Helmet / Crown / Hat / Hood
  px(ctx, -6, -21 + bob, 12, 10, '#161326');
  if (characterId === 'paladin_rohan') {
    // Steel knight helmet + glowing visor + palette crest plume
    px(ctx, -5, -20 + bob, 10, 8, '#e2e8f0');
    px(ctx, -5, -15 + bob, 10, 3, '#94a3b8');
    px(ctx, -1, -17 + bob, 6, 2, '#161326'); // visor slit
    px(ctx, 1, -17 + bob, 3, 1, '#fde047'); // knight glint
    // Plumed crest on top of helmet
    px(ctx, -5, -24 + bob, 7, 3, '#161326');
    px(ctx, -4, -23 + bob, 6, 2, col.headband);
    px(ctx, -7, -23 + bob + tailWave, 3, 2, '#facc15');
  } else if (characterId === 'shadow_kael') {
    // Masked shinobi cowl
    px(ctx, -5, -20 + bob, 10, 8, '#1e293b');
    px(ctx, -2, -17 + bob, 7, 3, col.skin); // narrow eye band
    px(ctx, -6, -22 + bob, 12, 3, '#0f172a');
    px(ctx, -6, -19 + bob, 12, 2, col.headband);
  } else if (characterId === 'samurai_kenji') {
    // Horned crimson samurai kabuto helmet + golden crescent crest!
    px(ctx, -5, -20 + bob, 10, 8, col.skin);
    px(ctx, -7, -23 + bob, 14, 5, '#161326');
    px(ctx, -6, -22 + bob, 12, 4, '#991b1b');
    px(ctx, -7, -19 + bob, 3, 6, '#7f1d1d'); // kabuto neck guard
    // Golden samurai crescent horns!
    px(ctx, -2, -26 + bob, 2, 4, '#facc15');
    px(ctx, 3, -26 + bob, 2, 4, '#facc15');
    px(ctx, 0, -24 + bob, 3, 2, '#fef08a');
    px(ctx, -5, -14 + bob, 10, 2, '#1e293b'); // dark samurai chin mask
  } else {
    // Human face
    px(ctx, -5, -20 + bob, 10, 8, col.skin);
    if (characterId === 'queen_pixelia') {
      // Queen Pixelia golden side locks + 3-point Royal Crown!
      px(ctx, -6, -22 + bob, 12, 4, '#facc15');
      px(ctx, -7, -21 + bob, 3, 9, '#facc15');
      px(ctx, 4, -20 + bob, 2, 5, '#facc15');
      // 3-point golden Royal Crown
      px(ctx, -5, -26 + bob, 10, 5, '#161326');
      px(ctx, -4, -25 + bob, 8, 3, '#f59e0b');
      px(ctx, -4, -27 + bob, 2, 2, '#fef08a');
      px(ctx, -1, -28 + bob, 2, 3, '#fef08a');
      px(ctx, 2, -27 + bob, 2, 2, '#fef08a');
      px(ctx, -1, -24 + bob, 2, 2, '#ec4899'); // royal ruby gem
    } else if (characterId === 'frost_elena') {
      // Flowing ice-blue hair + crystal tiara!
      px(ctx, -6, -22 + bob, 12, 4, '#7dd3fc');
      px(ctx, -7, -20 + bob, 3, 8, '#38bdf8');
      px(ctx, -4, -25 + bob, 8, 3, '#bae6fd');
      px(ctx, -1, -27 + bob, 3, 3, '#ffffff');
      px(ctx, 0, -26 + bob, 1, 2, '#38bdf8');
    } else if (characterId === 'valkyrie_aria') {
      // Golden bangs + winged tiara circlet
      px(ctx, -6, -22 + bob, 12, 4, charHair);
      px(ctx, -7, -20 + bob, 3, 6, charHair);
      px(ctx, 2, -21 + bob, 4, 3, '#fde047');
      px(ctx, -6, -19 + bob, 12, 2, '#facc15'); // tiara band
      px(ctx, 1, -22 + bob, 3, 3, col.headband); // tiara gem
    } else if (characterId === 'mage_lyra') {
      // Pointed wizard hat + soft lavender bangs
      px(ctx, -6, -20 + bob, 12, 3, charHair);
      px(ctx, -7, -18 + bob, 3, 5, charHair);
      // Hat brim
      px(ctx, -8, -22 + bob, 16, 3, '#161326');
      px(ctx, -7, -21 + bob, 14, 2, col.tunic);
      // Pointed hat cone
      px(ctx, -5, -26 + bob, 9, 4, '#161326');
      px(ctx, -4, -25 + bob, 7, 3, col.tunic);
      px(ctx, -6, -28 + bob, 6, 3, col.tunicShade);
      px(ctx, -1, -24 + bob, 2, 2, '#fde047'); // star emblem
    } else if (characterId === 'ranger_zara') {
      // Ranger hood + side-swept auburn hair
      px(ctx, -6, -22 + bob, 12, 4, '#15803d');
      px(ctx, -7, -21 + bob, 4, 8, '#166534');
      px(ctx, -3, -20 + bob, 8, 2, charHair);
      px(ctx, 3, -19 + bob, 3, 3, charHair);
      px(ctx, -6, -22 + bob, 12, 1, '#4ade80');
    } else {
      // Sir Leo spiky hair + headband
      px(ctx, -6, -22 + bob, 12, 4, col.hair);
      px(ctx, -7, -20 + bob, 3, 5, col.hair);
      px(ctx, 3, -22 + bob, 4, 2, col.hair);
      px(ctx, -6, -18 + bob, 12, 2, col.headband);
    }
  }

  // Expressive eyes (skipped for closed-visor Paladin unless dizzy/victory)
  if (anim === 'hit' || anim === 'comicFail') {
    if (characterId !== 'paladin_rohan') {
      px(ctx, -1, -15 + bob, 2, 2, '#161326');
      px(ctx, 3, -15 + bob, 2, 2, '#161326');
      px(ctx, 0, -13 + bob, 3, 1, '#dc2626');
    }
    const starX = Math.cos(time * 12) * 6;
    px(ctx, starX - 1, -27, 3, 3, '#fde047');
    px(ctx, -starX - 1, -26, 2, 2, '#ffffff');
  } else if (anim === 'victory') {
    if (characterId !== 'paladin_rohan') {
      px(ctx, 0, -16 + bob, 2, 1, '#161326');
      px(ctx, 3, -16 + bob, 2, 1, '#161326');
    }
    px(ctx, 5, -24 + bob, 5, 5, '#161326');
    px(ctx, 6, -23 + bob, 3, 3, '#ffffff');
  } else if (characterId === 'shadow_kael') {
    // Glowing cyan ninja eyes
    px(ctx, 0, -16 + bob, 2, 2, '#38bdf8');
    px(ctx, 3, -16 + bob, 2, 2, '#38bdf8');
  } else if (characterId !== 'paladin_rohan') {
    px(ctx, 0, -16 + bob, 2, 3, '#161326');
    px(ctx, 3, -16 + bob, 2, 3, '#161326');
    px(ctx, 0, -16 + bob, 1, 1, '#ffffff');
    px(ctx, 3, -16 + bob, 1, 1, '#ffffff');
    if (isFemale) {
      // Cute rosy cheek pixel for female & royal heroes
      px(ctx, -2, -14 + bob, 1, 1, '#fb7185');
      px(ctx, 4, -14 + bob, 1, 1, '#fb7185');
    }
  }

  // Gloves, Held Signature Weapons & Character-Themed Weapon Slash / Action Visuals
  if (anim === 'push') {
    px(ctx, 5, -12 + bob, 6, 6, '#161326');
    px(ctx, 6, -11 + bob, 4, 4, '#ffffff');
  } else if (anim === 'freeze') {
    px(ctx, 4, -18 + bob, 6, 6, '#161326');
    px(
      ctx,
      5,
      -17 + bob,
      4,
      4,
      characterId === 'mage_lyra'
        ? '#c084fc'
        : characterId === 'queen_pixelia'
          ? '#f472b6'
          : '#38bdf8'
    );
    px(ctx, 6, -16 + bob, 2, 2, '#ffffff');
  } else if (anim === 'attack') {
    const slashOuter =
      characterId === 'shadow_kael' || characterId === 'frost_elena'
        ? '#38bdf8'
        : characterId === 'mage_lyra'
          ? '#c084fc'
          : characterId === 'queen_pixelia'
            ? '#f472b6'
            : characterId === 'samurai_kenji'
              ? '#ef4444'
              : characterId === 'ranger_zara'
                ? '#4ade80'
                : characterId === 'paladin_rohan'
                  ? '#f97316'
                  : '#fef08a';
    const slashInner =
      characterId === 'valkyrie_aria' ||
      characterId === 'paladin_rohan' ||
      characterId === 'queen_pixelia' ||
      characterId === 'samurai_kenji'
        ? '#fde047'
        : '#38bdf8';
    px(ctx, 5, -12 + bob, 5, 5, '#ffffff');
    px(ctx, 9, -18 + bob, 14, 3, slashOuter);
    px(ctx, 13, -15 + bob, 12, 4, '#ffffff');
    px(ctx, 10, -11 + bob, 13, 3, slashInner);
  } else {
    const armOffset = anim === 'run' ? (runCycle % 2 === 0 ? 1 : -2) : 0;
    const gx = 3 + armOffset;
    const gy = -10 + bob;

    // Signature visible held weapons for Queen Pixelia, Samurai Kenji & Frost Elena!
    if (characterId === 'queen_pixelia') {
      // Royal Star Scepter held upright!
      px(ctx, gx + 3, gy - 11, 3, 15, '#161326');
      px(ctx, gx + 4, gy - 10, 1, 13, '#f59e0b');
      px(ctx, gx + 2, gy - 14, 5, 5, '#fde047');
      px(ctx, gx + 3, gy - 13, 3, 3, '#f472b6');
      px(ctx, gx + 4, gy - 12, 1, 1, '#ffffff');
    } else if (characterId === 'samurai_kenji') {
      // Gleaming Samurai Katana held upright!
      px(ctx, gx + 3, gy - 13, 3, 14, '#161326');
      px(ctx, gx + 4, gy - 12, 2, 10, '#e2e8f0');
      px(ctx, gx + 4, gy - 11, 1, 8, '#ffffff');
      px(ctx, gx + 2, gy - 2, 5, 2, '#f59e0b'); // gold tsuba guard
    } else if (characterId === 'frost_elena') {
      // Glowing Crystal Ice Staff held upright!
      px(ctx, gx + 3, gy - 11, 3, 15, '#161326');
      px(ctx, gx + 4, gy - 10, 1, 13, '#bae6fd');
      px(ctx, gx + 2, gy - 15, 5, 6, '#38bdf8');
      px(ctx, gx + 3, gy - 14, 3, 4, '#e0f2fe');
    }

    px(ctx, gx, gy, 5, 5, '#161326');
    px(
      ctx,
      gx + 1,
      gy + 1,
      3,
      3,
      characterId === 'shadow_kael' || characterId === 'samurai_kenji'
        ? '#475569'
        : characterId === 'queen_pixelia'
          ? '#fde6cc'
          : '#ffffff'
    );
  }

  ctx.restore();
}

export function drawEnemy(
  ctx: CanvasRenderingContext2D,
  kind: string,
  x: number,
  y: number,
  w: number,
  h: number,
  facing: 1 | -1,
  state: string,
  time: number,
  frozen: boolean,
  telegraphRatio: number,
  hp?: number,
  maxHp?: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);

  ctx.save();
  if (kind === 'slime') {
    const bounce = state === 'dizzy' ? 0 : Math.abs(Math.sin(time * 7)) * 3;
    const sq = bounce > 1.5 ? 1 : -1;
    px(ctx, rx - sq, ry + 2 + sq, w + sq * 2, h - 2 - sq, '#161326');
    px(ctx, rx + 1 - sq, ry + 3 + sq, w - 2 + sq * 2, h - 4 - sq, frozen ? '#67e8f9' : '#22c55e');
    px(ctx, rx + 3, ry + 5 + sq, 4, 2, '#bbf7d0');
    // Eyes
    if (state === 'dizzy') {
      px(ctx, rx + 4, ry + 8, 3, 3, '#fef08a');
      px(ctx, rx + 10, ry + 8, 3, 3, '#fef08a');
      const sx = Math.cos(time * 14) * 5;
      px(ctx, rx + 7 + sx, ry - 4, 3, 3, '#fde047');
    } else {
      const ex = facing > 0 ? 2 : -1;
      px(ctx, rx + 4 + ex, ry + 8 + sq, 2, 3, '#161326');
      px(ctx, rx + 10 + ex, ry + 8 + sq, 2, 3, '#161326');
    }
  } else if (kind === 'crab') {
    // Clockwork Crab with spinning golden wind-up key!
    px(ctx, rx, ry + 4, w, h - 4, '#161326');
    px(ctx, rx + 1, ry + 5, w - 2, h - 6, frozen ? '#67e8f9' : '#ef4444');
    px(ctx, rx + 3, ry + 6, w - 6, 3, '#fca5a5');
    // Claws
    px(ctx, rx - 3, ry + 6, 4, 5, '#dc2626');
    px(ctx, rx + w - 1, ry + 6, 4, 5, '#dc2626');
    // Eyes
    px(ctx, rx + 4, ry + 8, 3, 3, '#ffffff');
    px(ctx, rx + 11, ry + 8, 3, 3, '#ffffff');
    px(ctx, rx + 5, ry + 9, 1, 2, '#161326');
    px(ctx, rx + 12, ry + 9, 1, 2, '#161326');
    // Wind-up key on back (spins faster during telegraph!)
    const spinSpeed = state === 'telegraph' ? 28 : 6;
    const keyW = Math.max(2, Math.round(Math.abs(Math.cos(time * spinSpeed)) * 8));
    px(ctx, rx + w / 2 - 1, ry, 2, 5, '#fbbf24');
    px(ctx, rx + w / 2 - keyW / 2, ry - 2, keyW, 3, '#fde047');
  } else if (kind === 'pigeon') {
    // Portal Pigeon with cute crown feathers & confused '?' when countered
    const bob = Math.sin(time * 8) * 2;
    px(ctx, rx + 1, ry + 2 + bob, w - 2, h - 3, '#161326');
    px(ctx, rx + 2, ry + 3 + bob, w - 4, h - 5, frozen ? '#67e8f9' : '#c084fc');
    px(ctx, rx + 4, ry + 8 + bob, 6, 4, '#e9d5ff'); // wing
    // Beak
    const bx = facing > 0 ? rx + w - 2 : rx - 2;
    px(ctx, bx, ry + 6 + bob, 4, 3, '#facc15');
    // Big goofy eye
    px(ctx, rx + (facing > 0 ? 10 : 4), ry + 5 + bob, 3, 3, '#ffffff');
    px(ctx, rx + (facing > 0 ? 11 : 5), ry + 6 + bob, 1, 1, '#161326');
    if (state === 'dizzy' || state === 'confused') {
      px(ctx, rx + 7, ry - 8, 4, 2, '#fde047');
      px(ctx, rx + 9, ry - 6, 2, 3, '#fde047');
      px(ctx, rx + 8, ry - 2, 2, 2, '#fde047');
    }
  } else if (kind === 'crusher_bot') {
    // Heavy steel stamper bot with tiny traffic-signal light!
    px(ctx, rx, ry, w, h, '#161326');
    px(ctx, rx + 2, ry + 2, w - 4, h - 4, frozen ? '#7dd3fc' : '#64748b');
    px(ctx, rx + 4, ry + 4, w - 8, h - 10, '#475569');
    // Angry visor
    px(ctx, rx + 5, ry + 9, w - 10, 4, '#0f172a');
    px(ctx, rx + 7, ry + 10, 4, 2, '#ef4444');
    px(ctx, rx + w - 11, ry + 10, 4, 2, '#ef4444');
    // Traffic light beacon on top
    const lightColor =
      telegraphRatio > 0.65 ? '#ef4444' : telegraphRatio > 0.25 ? '#facc15' : '#22c55e';
    px(ctx, rx + w / 2 - 4, ry - 7, 8, 7, '#161326');
    px(ctx, rx + w / 2 - 2, ry - 5, 4, 4, lightColor);
  } else if (kind === 'boss_eater') {
    // THE BUTTON EATER BOSS — giant royal purple & gold arcade chomper!
    const breathe = Math.round(Math.sin(time * 5) * 2);
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    const bodyCol = hurtFlash ? '#ffffff' : frozen ? '#38bdf8' : '#6d28d9';
    const trimCol = hurtFlash ? '#fef08a' : '#f59e0b';

    // Royal horns / crown
    px(ctx, rx + 6, ry - 10 + breathe, 8, 12, '#161326');
    px(ctx, rx + 8, ry - 8 + breathe, 4, 8, trimCol);
    px(ctx, rx + w - 14, ry - 10 + breathe, 8, 12, '#161326');
    px(ctx, rx + w - 12, ry - 8 + breathe, 4, 8, trimCol);
    px(ctx, rx + w / 2 - 6, ry - 12 + breathe, 12, 12, trimCol);
    px(ctx, rx + w / 2 - 3, ry - 9 + breathe, 6, 6, '#ef4444'); // stolen button crown gem!

    // Main massive body
    px(ctx, rx, ry + breathe, w, h, '#161326');
    px(ctx, rx + 3, ry + 3 + breathe, w - 6, h - 6, bodyCol);
    px(ctx, rx + 6, ry + 5 + breathe, w - 12, 6, '#8b5cf6');

    // Glowing furious eyes
    px(ctx, rx + 10, ry + 13 + breathe, 10, 7, '#161326');
    px(ctx, rx + 12, ry + 15 + breathe, 6, 4, telegraphRatio > 0.3 ? '#ef4444' : '#fde047');
    px(ctx, rx + w - 20, ry + 13 + breathe, 10, 7, '#161326');
    px(ctx, rx + w - 18, ry + 15 + breathe, 6, 4, telegraphRatio > 0.3 ? '#ef4444' : '#fde047');

    // Huge chomping arcade mouth
    const mouthOpen = telegraphRatio > 0.2 ? 14 : 6;
    px(ctx, rx + 9, ry + 26 + breathe, w - 18, mouthOpen + 4, '#161326');
    px(ctx, rx + 11, ry + 28 + breathe, w - 22, mouthOpen, telegraphRatio > 0.5 ? '#dc2626' : '#4c0519');
    // Pixel teeth
    for (let tx = rx + 12; tx < rx + w - 14; tx += 7) {
      px(ctx, tx, ry + 27 + breathe, 4, 4, '#ffffff');
      px(ctx, tx + 2, ry + 27 + mouthOpen + breathe, 4, 3, '#ffffff');
    }

    // Telegraph energy orb building in mouth
    if (telegraphRatio > 0.15) {
      const orbSize = Math.round(4 + telegraphRatio * 10);
      px(
        ctx,
        rx + w / 2 - orbSize / 2,
        ry + 28 + mouthOpen / 2 - orbSize / 2 + breathe,
        orbSize,
        orbSize,
        telegraphRatio > 0.65 ? '#fef08a' : '#fb7185'
      );
    }

    // Mini overhead HP bar above boss
    if (hp !== undefined && maxHp !== undefined) {
      const bw = w;
      px(ctx, rx, ry - 20, bw, 5, '#161326');
      px(ctx, rx + 1, ry - 19, Math.round(((bw - 2) * Math.max(0, hp)) / maxHp), 3, '#ef4444');
    }
  } else if (
    kind === 'dragon' ||
    kind === 'fire_dragon' ||
    kind === 'ice_dragon' ||
    kind === 'storm_dragon' ||
    kind === 'shadow_dragon'
  ) {
    // 4 DISTINCT 16-BIT ELEMENTAL DRAGONS (Fire, Ice, Storm, Shadow) with unique wings, horns & breath!
    const flap = Math.round(Math.sin(time * 11) * 5);
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    const isIce = kind === 'ice_dragon';
    const isStorm = kind === 'storm_dragon';
    const isShadow = kind === 'shadow_dragon';

    const bodyCol = hurtFlash
      ? '#ffffff'
      : frozen
        ? '#67e8f9'
        : isIce
          ? '#0284c7'
          : isStorm
            ? '#6d28d9'
            : isShadow
              ? '#1e1b4b'
              : '#dc2626';
    const wingCol = isIce
      ? '#0369a1'
      : isStorm
        ? '#4c1d95'
        : isShadow
          ? '#581c87'
          : '#991b1b';
    const accentCol = isIce
      ? '#bae6fd'
      : isStorm
        ? '#facc15'
        : isShadow
          ? '#e879f9'
          : '#f59e0b';
    const eyeCol = isIce
      ? '#e0f2fe'
      : isStorm
        ? '#fef08a'
        : isShadow
          ? '#f472b6'
          : '#fde047';
    const glowCol = isIce
      ? '#38bdf8'
      : isStorm
        ? '#fde047'
        : isShadow
          ? '#d946ef'
          : '#f97316';

    // Flapping upper wings (scaled to w/h so Boss Dragons look huge & majestic!)
    const wingW = Math.round(w * 0.52);
    const wingH = Math.round(h * 0.48);
    px(ctx, rx + Math.round(w * 0.22), ry - 6 + flap, wingW, wingH, '#161326');
    px(ctx, rx + Math.round(w * 0.28), ry - 4 + flap, wingW - 4, wingH - 4, wingCol);
    px(ctx, rx + Math.round(w * 0.34), ry - 2 + flap, Math.max(4, wingW - 8), Math.max(2, wingH - 7), accentCol);

    // Armored dragon torso
    px(ctx, rx + 2, ry + 5, w - 4, h - 7, '#161326');
    px(ctx, rx + 4, ry + 7, w - 8, h - 11, bodyCol);
    px(ctx, rx + 6, ry + h - 7, w - 12, 4, accentCol); // elemental belly scales

    // Spiky tail
    const tailX = facing < 0 ? rx + w - 4 : rx - 5;
    px(ctx, tailX, ry + Math.round(h * 0.45), 8, 4, bodyCol);
    px(ctx, facing < 0 ? tailX + 6 : tailX - 2, ry + Math.round(h * 0.36), 4, 4, accentCol);

    // Horned Dragon Head
    const headW = Math.max(13, Math.round(w * 0.42));
    const headH = Math.max(12, Math.round(h * 0.52));
    const hx = facing < 0 ? rx - 5 : rx + w - headW + 5;
    px(ctx, hx, ry + 2, headW, headH, '#161326');
    px(ctx, hx + 1, ry + 3, headW - 2, headH - 2, bodyCol);
    // Elemental Horns
    px(ctx, hx + 3, ry - 3, 3, 6, accentCol);
    px(ctx, hx + headW - 6, ry - 2, 3, 5, accentCol);
    // Fierce glowing eye
    px(ctx, hx + (facing < 0 ? 3 : headW - 6), ry + 5, 3, 3, eyeCol);
    px(ctx, hx + (facing < 0 ? 3 : headW - 5), ry + 6, 1, 2, '#161326');

    // Special Attack Jaw Telegraph Glow!
    if (telegraphRatio > 0.15) {
      const fx = facing < 0 ? hx - 8 : hx + headW;
      px(ctx, fx, ry + Math.round(headH * 0.45), 9, 7, glowCol);
      px(ctx, fx + 2, ry + Math.round(headH * 0.45) + 1, 5, 5, '#ffffff');
    }
  } else if (kind === 'soldier') {
    // 16-BIT CASTLE MILITARY SOLDIER (Royal Guard / Sipahi with Helmet, Shield & Spear!)
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    const march = state === 'patrol' ? Math.round(Math.sin(time * 10)) : 0;
    const armorCol = hurtFlash ? '#ffffff' : frozen ? '#7dd3fc' : '#64748b';
    const armorHi = '#cbd5e1';
    const capeCol = '#b91c1c';

    // Flowing military red cape behind soldier
    const capeX = facing < 0 ? rx + w - 4 : rx - 2;
    px(ctx, capeX, ry + 7, 6, h - 9, capeCol);

    // Armored body
    px(ctx, rx + 1, ry + 5, w - 2, h - 5, '#161326');
    px(ctx, rx + 2, ry + 6, w - 4, h - 8, armorCol);
    px(ctx, rx + 3, ry + 7, w - 6, 3, armorHi);
    // Royal gold chest emblem
    px(ctx, rx + Math.round(w / 2) - 2, ry + 10, 4, 3, '#facc15');

    // Steel Knight Helmet + Crimson Plume
    px(ctx, rx + 1, ry - 2, w - 2, 8, '#161326');
    px(ctx, rx + 2, ry - 1, w - 4, 6, armorHi);
    px(ctx, rx + 3, ry + 2, w - 6, 2, '#0f172a'); // visor slit
    px(ctx, rx + (facing < 0 ? 4 : w - 7), ry + 2, 3, 2, telegraphRatio > 0.2 ? '#ef4444' : '#fde047');
    px(ctx, rx + Math.round(w / 2) - 2, ry - 6, 5, 4, '#dc2626'); // crimson plume
    px(ctx, rx + Math.round(w / 2) - 1, ry - 7, 3, 2, '#f87171');

    // Heavy Castle Heater Shield
    const shieldX = facing < 0 ? rx - 2 : rx + w - 5;
    px(ctx, shieldX, ry + 7 + march, 7, 10, '#161326');
    px(ctx, shieldX + 1, ry + 8 + march, 5, 8, '#1d4ed8');
    px(ctx, shieldX + 2, ry + 10 + march, 3, 4, '#facc15');

    // Gleaming Halberd / Spear (thrusts WAY forward during spear_rush telegraph/charge!)
    const thrust = state === 'charge' ? 12 : telegraphRatio > 0.2 ? 5 : 0;
    const spearLen = 14 + thrust;
    const spearX = facing < 0 ? rx - spearLen + 2 : rx + w - 2;
    px(ctx, spearX, ry + 10, spearLen, 2, '#78350f');
    const tipX = facing < 0 ? spearX - 5 : spearX + spearLen;
    px(ctx, tipX, ry + 8, 6, 6, telegraphRatio > 0.3 || state === 'charge' ? '#fef08a' : '#e2e8f0');
  } else if (kind === 'archer') {
    // 16-BIT CASTLE CROSSBOW ARCHER SOLDIER
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    const tunicCol = hurtFlash ? '#ffffff' : frozen ? '#7dd3fc' : '#15803d';
    // Body & leather armor
    px(ctx, rx + 1, ry + 5, w - 2, h - 5, '#161326');
    px(ctx, rx + 2, ry + 6, w - 4, h - 8, tunicCol);
    px(ctx, rx + 3, ry + 10, w - 6, 2, '#78350f'); // belt
    // Steel archer hood/helm
    px(ctx, rx + 1, ry - 1, w - 2, 7, '#161326');
    px(ctx, rx + 2, ry, w - 4, 5, '#475569');
    px(ctx, rx + 3, ry + 2, w - 6, 3, '#fcd5b5'); // face
    px(ctx, rx + (facing < 0 ? 4 : w - 6), ry + 3, 2, 2, '#161326'); // eye
    px(ctx, rx + Math.round(w / 2), ry - 4, 3, 3, '#facc15'); // feather
    // Loaded Crossbow!
    const bowX = facing < 0 ? rx - 7 : rx + w - 1;
    px(ctx, bowX, ry + 8, 8, 3, '#92400e');
    px(ctx, facing < 0 ? bowX : bowX + 6, ry + 5, 2, 9, '#cbd5e1');
    if (telegraphRatio > 0.2) {
      // Glowing charged arrow tip!
      px(ctx, facing < 0 ? bowX - 5 : bowX + 8, ry + 8, 5, 3, '#fef08a');
    }
  } else if (kind === 'gargoyle') {
    // 16-BIT SHADOW GARGOYLE — hovering stone castle demon
    const hover = Math.round(Math.sin(time * 9) * 3);
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    px(ctx, rx - 5, ry + 2 + hover, 7, 10, '#312e81');
    px(ctx, rx + w - 2, ry + 2 + hover, 7, 10, '#312e81');
    px(ctx, rx, ry + hover, w, h, '#161326');
    px(ctx, rx + 2, ry + 2 + hover, w - 4, h - 4, hurtFlash ? '#ffffff' : frozen ? '#67e8f9' : '#4c1d95');
    px(ctx, rx + 3, ry - 3 + hover, 3, 4, '#94a3b8');
    px(ctx, rx + w - 6, ry - 3 + hover, 3, 4, '#94a3b8');
    px(ctx, rx + 4, ry + 6 + hover, 3, 2, telegraphRatio > 0.2 ? '#ef4444' : '#fde047');
    px(ctx, rx + w - 7, ry + 6 + hover, 3, 2, telegraphRatio > 0.2 ? '#ef4444' : '#fde047');
  } else if (kind === 'goblin') {
    // 16-BIT GOBLIN KNIGHT — armored castle raider with helmet & battle axe!
    const hurtFlash = state === 'hit' && Math.floor(time * 24) % 2 === 0;
    px(ctx, rx, ry + 2, w, h - 2, '#161326');
    px(ctx, rx + 1, ry + 3, w - 2, h - 4, hurtFlash ? '#ffffff' : frozen ? '#67e8f9' : '#16a34a');
    px(ctx, rx, ry, w, 6, '#475569');
    px(ctx, rx + 2, ry + 1, w - 4, 2, '#cbd5e1');
    px(ctx, rx + w / 2 - 1, ry - 3, 2, 4, '#ef4444');
    px(ctx, rx + 3, ry + 7, 3, 2, '#fef08a');
    px(ctx, rx + w - 6, ry + 7, 3, 2, '#fef08a');
    const sx = facing < 0 ? rx - 6 : rx + w - 1;
    px(ctx, sx, ry + 8, 7, 3, '#cbd5e1');
    px(ctx, sx + (facing < 0 ? -2 : 6), ry + 6, 3, 7, telegraphRatio > 0.2 ? '#ef4444' : '#fef08a');
  } else if (kind === 'wisp') {
    // 16-BIT PHANTOM WISP — floating ghostly castle flame
    const bob = Math.round(Math.sin(time * 10) * 4);
    px(ctx, rx + 3, ry - 2 + bob, w - 6, 4, '#22d3ee');
    px(ctx, rx + 1, ry + 2 + bob, w - 2, h - 4, '#161326');
    px(ctx, rx + 2, ry + 3 + bob, w - 4, h - 6, frozen ? '#bae6fd' : '#06b6d4');
    px(ctx, rx + 4, ry + 5 + bob, w - 8, h - 10, '#cffafe');
    px(ctx, rx + 5, ry + 6 + bob, 2, 3, '#161326');
    px(ctx, rx + w - 7, ry + 6 + bob, 2, 3, '#161326');
  }

  // Overhead HP bar & Golden Crown for Boss Monsters / multi-HP enemies!
  if (hp !== undefined && maxHp !== undefined && maxHp > 1 && kind !== 'boss_eater') {
    const bw = Math.max(24, w);
    const bx = rx + Math.round((w - bw) / 2);
    // Boss Crown icon above high-HP bosses
    if (maxHp >= 4) {
      const cx = rx + Math.round(w / 2) - 5;
      px(ctx, cx, ry - 15, 10, 4, '#f59e0b');
      px(ctx, cx, ry - 17, 2, 2, '#fef08a');
      px(ctx, cx + 4, ry - 18, 2, 3, '#fef08a');
      px(ctx, cx + 8, ry - 17, 2, 2, '#fef08a');
    }
    px(ctx, bx, ry - 11, bw, 5, '#161326');
    px(ctx, bx + 1, ry - 10, Math.round(((bw - 2) * Math.max(0, hp)) / maxHp), 3, '#ef4444');
  }

  // Urgent Counter Spark indicator when enemy is in counterWindow!
  if (telegraphRatio > 0.55) {
    const flash = Math.floor(time * 18) % 2 === 0;
    px(ctx, rx + Math.round(w / 2) - 2, ry - 22, 4, 7, flash ? '#ef4444' : '#facc15');
    px(ctx, rx + Math.round(w / 2) - 2, ry - 13, 4, 3, '#ffffff');
  }

  // Frozen ice crystal tint overlay
  if (frozen) {
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx + 0.5, ry + 0.5, w - 1, h - 1);
  }
  ctx.restore();
}

export function drawFlamethrowerBeam(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const rw = Math.round(w);
  const rh = Math.round(h);
  // Outer roaring crimson flame
  px(ctx, rx, ry, rw, rh, '#dc2626');
  // Flickering orange core
  const flick = Math.round(Math.sin(time * 32) * 2);
  px(ctx, rx + 2, ry + 2 + flick, rw - 4, Math.max(4, rh - 4), '#f97316');
  // Hot white-gold plasma streak
  px(ctx, rx + 4, ry + Math.round(rh / 2) - 2, rw - 8, 4, '#fef08a');
  // Animated flame tongues
  for (let fx = rx + 6; fx < rx + rw - 8; fx += 14) {
    const off = Math.round(Math.sin(time * 24 + fx) * 3);
    px(ctx, fx, ry - 3 + off, 6, 4, '#fb923c');
    px(ctx, fx + 2, ry + rh - 1 - off, 5, 3, '#facc15');
  }
}

export function drawLightningStrike(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  warningOnly: boolean,
  time: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  if (warningOnly) {
    const blink = Math.floor(time * 16) % 2 === 0;
    ctx.fillStyle = blink ? 'rgba(250, 204, 21, 0.28)' : 'rgba(192, 132, 252, 0.18)';
    ctx.fillRect(rx, ry, w, h);
    px(ctx, rx + Math.round(w / 2) - 2, ry + h - 22, 4, 8, '#fde047');
    px(ctx, rx + Math.round(w / 2) - 2, ry + h - 12, 4, 3, '#ffffff');
    return;
  }
  // Crackling jagged electric thunderbolt!
  const cx = rx + Math.round(w / 2);
  ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
  ctx.fillRect(rx, ry, w, h);
  for (let sy = ry; sy < ry + h; sy += 10) {
    const zig = ((Math.floor(sy / 10) + Math.floor(time * 28)) % 2 === 0 ? -4 : 4);
    px(ctx, cx - 4 + zig, sy, 8, 10, '#facc15');
    px(ctx, cx - 2 + zig, sy, 4, 10, '#ffffff');
  }
}

export function drawEnemyProjectile(
  ctx: CanvasRenderingContext2D,
  kind: string,
  x: number,
  y: number,
  vx: number,
  reflected: boolean,
  time: number
): void {
  const ox = Math.round(x);
  const oy = Math.round(y);
  if (kind === 'arrow') {
    const dir = vx >= 0 ? 1 : -1;
    px(ctx, ox - 7, oy - 2, 14, 4, '#161326');
    px(ctx, ox - 6, oy - 1, 12, 2, reflected ? '#4ade80' : '#f59e0b');
    px(ctx, dir > 0 ? ox + 4 : ox - 8, oy - 3, 4, 6, reflected ? '#bbf7d0' : '#e2e8f0');
    return;
  }
  if (kind === 'ice_shard') {
    px(ctx, ox - 7, oy - 4, 14, 8, '#161326');
    px(ctx, ox - 6, oy - 3, 12, 6, reflected ? '#4ade80' : '#38bdf8');
    px(ctx, ox - 3, oy - 1, 6, 2, '#ffffff');
    return;
  }
  if (kind === 'dark_orb' || kind === 'wisp_orb') {
    const pulse = Math.round(Math.sin(time * 18) * 1.5);
    const sz = 12 + pulse;
    px(ctx, ox - sz / 2 - 1, oy - sz / 2 - 1, sz + 2, sz + 2, '#161326');
    px(
      ctx,
      ox - sz / 2,
      oy - sz / 2,
      sz,
      sz,
      reflected ? '#4ade80' : kind === 'dark_orb' ? '#c026d3' : '#06b6d4'
    );
    px(ctx, ox - 3, oy - 3, 6, 6, '#fef08a');
    return;
  }
  // Boss Orb
  px(ctx, ox - 8, oy - 8, 16, 16, '#161326');
  px(ctx, ox - 6, oy - 6, 12, 12, reflected ? '#4ade80' : '#ef4444');
  px(ctx, ox - 3, oy - 3, 6, 6, '#fef08a');
}

export function drawFallingTrap(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  state: 'idle' | 'warning' | 'falling' | 'landed',
  time: number
): void {
  const shakeX = state === 'warning' ? Math.round((Math.random() - 0.5) * 4) : 0;
  const rx = Math.round(x + shakeX);
  const ry = Math.round(y);
  // Heavy spiked stone ambush block!
  px(ctx, rx, ry, w, h, '#161326');
  px(ctx, rx + 2, ry + 2, w - 4, h - 4, state === 'warning' ? '#7f1d1d' : '#475569');
  px(ctx, rx + 4, ry + 4, w - 8, 4, '#94a3b8');
  // Bottom spikes
  for (let sx = rx + 2; sx < rx + w - 4; sx += 7) {
    px(ctx, sx, ry + h, 5, 4, '#ef4444');
    px(ctx, sx + 1, ry + h + 2, 3, 3, '#fef08a');
  }
  // Warning exclamation above stone
  if (state === 'warning' || state === 'falling') {
    const blink = Math.floor(time * 20) % 2 === 0;
    px(ctx, rx + Math.round(w / 2) - 2, ry - 12, 4, 6, blink ? '#ef4444' : '#facc15');
    px(ctx, rx + Math.round(w / 2) - 2, ry - 4, 4, 3, '#ffffff');
  }
}

export function drawCrate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  highlighted: boolean,
  decoy?: boolean
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const size = 20;
  px(ctx, rx, ry, size, size, highlighted ? '#fef08a' : '#161326');
  px(ctx, rx + 2, ry + 2, size - 4, size - 4, decoy ? '#64748b' : '#dc2626');
  px(ctx, rx + 4, ry + 4, size - 8, size - 8, decoy ? '#475569' : '#b91c1c');
  // Cross bracing
  px(ctx, rx + 3, ry + 9, size - 6, 2, decoy ? '#94a3b8' : '#f87171');
  px(ctx, rx + 9, ry + 3, 2, size - 6, decoy ? '#94a3b8' : '#f87171');
  // Push arrow emblem
  if (!decoy) {
    px(ctx, rx + 8, ry + 8, 4, 4, '#fef08a');
  }
}

export function drawPortal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: 'magenta' | 'cyan' | 'gold' | 'crimson',
  time: number,
  active: boolean,
  decoy?: boolean,
  isZonePortal?: boolean
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const cOuter = decoy
    ? '#475569'
    : color === 'gold'
      ? '#d97706'
      : color === 'crimson'
        ? '#dc2626'
        : color === 'cyan'
          ? '#06b6d4'
          : '#c026d3';
  const cInner = decoy
    ? '#334155'
    : color === 'gold'
      ? '#fde047'
      : color === 'crimson'
        ? '#fb7185'
        : color === 'cyan'
          ? '#67e8f9'
          : '#f0abfc';

  // Grand crown emblem above Environment Zone Transition Portals!
  if (isZonePortal) {
    const bob = Math.round(Math.sin(time * 6) * 1.5);
    px(ctx, rx + 2, ry - 9 + bob, 16, 7, '#161326');
    px(ctx, rx + 4, ry - 7 + bob, 12, 4, '#facc15');
    px(ctx, rx + 4, ry - 9 + bob, 3, 2, '#fef08a');
    px(ctx, rx + 9, ry - 9 + bob, 3, 2, '#fef08a');
    px(ctx, rx + 13, ry - 9 + bob, 3, 2, '#fef08a');
  }

  // Stone portal frame
  px(ctx, rx - 2, ry, 24, 30, '#161326');
  px(ctx, rx, ry + 2, 20, 26, active || isZonePortal ? '#fef08a' : '#475569');
  // Swirling energy core
  px(ctx, rx + 3, ry + 4, 14, 22, cOuter);
  const pulse = Math.round(Math.sin(time * 8) * 2);
  px(ctx, rx + 5, ry + 7 + pulse, 10, 14, cInner);
  px(ctx, rx + 8, ry + 11 - pulse, 4, 6, '#ffffff');
}

export function drawPortalTrap(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  cooldown: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const dim = cooldown > 0;
  const glitchX = dim ? 0 : Math.floor(time * 18) % 3 === 0 ? 1 : -1;

  // Crackling crimson-violet ambush rift vortex!
  px(ctx, rx - 1 + glitchX, ry, 20, 24, '#161326');
  px(ctx, rx + 1, ry + 2, 16, 20, dim ? '#334155' : '#991b1b');
  px(ctx, rx + 3 - glitchX, ry + 4, 12, 16, dim ? '#475569' : '#c026d3');
  const swirl = Math.round(Math.sin(time * 12) * 2);
  px(ctx, rx + 5, ry + 7 + swirl, 8, 10, dim ? '#64748b' : '#f43f5e');
  px(ctx, rx + 7, ry + 9 - swirl, 4, 6, dim ? '#94a3b8' : '#fef08a');

  // Floating '?' mischief warning sparks above active Portal Trap
  if (!dim) {
    const blink = Math.floor(time * 10) % 2 === 0;
    px(ctx, rx + 6, ry - 9, 6, 7, '#161326');
    px(ctx, rx + 7, ry - 8, 4, 2, blink ? '#facc15' : '#fb7185');
    px(ctx, rx + 9, ry - 6, 2, 2, blink ? '#facc15' : '#fb7185');
    px(ctx, rx + 8, ry - 3, 2, 1, '#ffffff');
  }
}

export function drawCollectible(
  ctx: CanvasRenderingContext2D,
  kind: 'star' | 'secret_button' | 'heart' | 'coin',
  x: number,
  y: number,
  time: number
): void {
  const bob = Math.round(Math.sin(time * 6 + x * 0.05) * 2.5);
  const rx = Math.round(x);
  const ry = Math.round(y + bob);

  if (kind === 'coin') {
    // Spinning 16-bit Gold Coin!
    const spin = Math.abs(Math.cos(time * 6 + x * 0.08));
    const cw = Math.max(3, Math.round(spin * 8));
    const cx = rx + Math.round((8 - cw) / 2);
    px(ctx, cx - 1, ry, cw + 2, 10, '#161326');
    px(ctx, cx, ry + 1, cw, 8, '#f59e0b');
    if (cw >= 5) {
      px(ctx, cx + 1, ry + 2, cw - 2, 6, '#facc15');
      px(ctx, cx + 2, ry + 3, Math.max(1, cw - 4), 4, '#fef08a');
    }
  } else if (kind === 'star') {
    px(ctx, rx + 3, ry, 4, 10, '#161326');
    px(ctx, rx, ry + 3, 10, 4, '#161326');
    px(ctx, rx + 4, ry + 1, 2, 8, '#facc15');
    px(ctx, rx + 1, ry + 4, 8, 2, '#facc15');
    px(ctx, rx + 3, ry + 3, 4, 4, '#fef08a');
    px(ctx, rx + 4, ry + 4, 2, 2, '#ffffff');
  } else if (kind === 'secret_button') {
    // Rare golden-rimmed Red Button Token!
    px(ctx, rx - 1, ry + 1, 14, 10, '#161326');
    px(ctx, rx, ry + 6, 12, 4, '#f59e0b');
    px(ctx, rx + 2, ry + 2, 8, 5, '#ef4444');
    px(ctx, rx + 3, ry + 3, 3, 2, '#fca5a5');
    // Glint pixel
    if (Math.floor(time * 5) % 2 === 0) {
      px(ctx, rx + 11, ry - 1, 2, 2, '#fef08a');
    }
  } else if (kind === 'heart') {
    px(ctx, rx + 1, ry + 1, 4, 4, '#ef4444');
    px(ctx, rx + 6, ry + 1, 4, 4, '#ef4444');
    px(ctx, rx + 2, ry + 4, 7, 3, '#ef4444');
    px(ctx, rx + 4, ry + 7, 3, 2, '#ef4444');
    px(ctx, rx + 2, ry + 2, 2, 1, '#fecaca');
  }
}

export function drawQueenPixelia(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  caged: boolean
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const wave = caged ? 0 : Math.round(Math.sin(time * 8) * 2);

  // Royal pink gown
  px(ctx, rx + 1, ry - 13, 14, 13, '#161326');
  px(ctx, rx + 2, ry - 12, 12, 11, '#ec4899');
  px(ctx, rx + 5, ry - 12, 6, 11, '#f472b6');
  px(ctx, rx + 4, ry - 8, 8, 2, '#fde047'); // golden sash
  // Head & golden hair
  px(ctx, rx + 2, ry - 23, 12, 10, '#161326');
  px(ctx, rx + 3, ry - 22, 10, 8, '#fde6cc');
  px(ctx, rx + 1, ry - 23, 3, 10, '#facc15');
  px(ctx, rx + 12, ry - 23, 3, 10, '#facc15');
  px(ctx, rx + 3, ry - 24, 10, 3, '#facc15');
  // Royal Crown
  px(ctx, rx + 4, ry - 28, 8, 4, '#f59e0b');
  px(ctx, rx + 4, ry - 30, 2, 2, '#fef08a');
  px(ctx, rx + 7, ry - 30, 2, 2, '#fef08a');
  px(ctx, rx + 10, ry - 30, 2, 2, '#fef08a');
  // Eyes
  px(ctx, rx + 5, ry - 19, 2, 2, '#161326');
  px(ctx, rx + 9, ry - 19, 2, 2, '#161326');
  // Waving hand when freed!
  if (!caged) {
    px(ctx, rx - 2, ry - 16 + wave, 4, 4, '#fde6cc');
    px(ctx, rx + 6, ry - 36 + wave, 4, 4, '#ef4444'); // floating heart
  }

  // Iron cage bars while Boss is still alive!
  if (caged) {
    px(ctx, rx - 3, ry - 33, 22, 3, '#64748b');
    for (let bx = rx - 2; bx <= rx + 16; bx += 6) {
      px(ctx, bx, ry - 31, 2, 31, '#94a3b8');
    }
  }
}

export function drawChickenNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  excited: boolean
): void {
  const hop = excited ? Math.abs(Math.sin(time * 18)) * 6 : Math.abs(Math.sin(time * 4)) * 1.5;
  const rx = Math.round(x);
  const ry = Math.round(y - hop);
  // Cute white pixel chicken with red comb
  px(ctx, rx + 2, ry + 4, 10, 8, '#161326');
  px(ctx, rx + 3, ry + 5, 8, 6, '#ffffff');
  px(ctx, rx + 5, ry + 2, 4, 3, '#ef4444'); // comb
  px(ctx, rx + 11, ry + 6, 3, 2, '#f59e0b'); // beak
  px(ctx, rx + 9, ry + 6, 1, 1, '#161326'); // eye
  px(ctx, rx + 4, ry + 12, 2, 2, '#f59e0b'); // feet
  px(ctx, rx + 8, ry + 12, 2, 2, '#f59e0b');
  if (excited) {
    px(ctx, rx + 1, ry + 4, 3, 4, '#e2e8f0'); // flapping wing
    px(ctx, rx + 6, ry - 5, 2, 4, '#fde047'); // exclamation!
    px(ctx, rx + 6, ry, 2, 1, '#fde047');
  }
}

export function drawExitGate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  locked: boolean
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  // Archway pillars
  px(ctx, rx, ry - 40, 28, 40, '#161326');
  px(ctx, rx + 2, ry - 38, 24, 38, locked ? '#475569' : '#f59e0b');
  px(ctx, rx + 6, ry - 32, 16, 32, locked ? '#1e293b' : '#fef08a');
  if (!locked) {
    const glow = Math.round(Math.sin(time * 6) * 2);
    px(ctx, rx + 8, ry - 28 + glow, 12, 24, '#ffffff');
    // Trophy star atop arch
    px(ctx, rx + 11, ry - 48, 6, 6, '#fde047');
  } else {
    // Padlock icon
    px(ctx, rx + 11, ry - 20, 6, 6, '#ef4444');
  }
}

export function drawActionPromptBubble(
  ctx: CanvasRenderingContext2D,
  heroX: number,
  heroY: number,
  action: ActionType,
  promptText: string,
  highContrast: boolean,
  time: number
): void {
  if (action === 'FLOURISH') return; // Keep open space visually clean!

  const colors: Record<ActionType, { bg: string; border: string; icon: string }> = {
    JUMP: { bg: '#14532d', border: '#4ade80', icon: '#86efac' },
    FREEZE: { bg: '#0c4a6e', border: '#38bdf8', icon: '#bae6fd' },
    PUSH: { bg: '#7c2d12', border: '#fb923c', icon: '#fed7aa' },
    TELEPORT: { bg: '#581c87', border: '#e879f9', icon: '#f5d0fe' },
    ATTACK: { bg: '#7f1d1d', border: '#f87171', icon: '#fecaca' },
    COUNTER: { bg: '#713f12', border: '#fde047', icon: '#fef08a' },
    SLIDE: { bg: '#1e3a8a', border: '#60a5fa', icon: '#bfdbfe' },
    REVERSE: { bg: '#115e59', border: '#2dd4bf', icon: '#99f6e4' },
    FLOURISH: { bg: '#1e293b', border: '#94a3b8', icon: '#ffffff' },
  };

  const c = highContrast
    ? { bg: '#000000', border: '#ffffff', icon: '#fde047' }
    : colors[action];

  const bob = Math.round(Math.sin(time * 10) * 1.5);
  const label = promptText.toUpperCase();
  const boxW = Math.max(46, 18 + label.length * 5);
  const boxH = 15;
  const bx = Math.round(heroX + 8 - boxW / 2);
  const by = Math.max(24, Math.round(heroY - 26 + bob));

  // Crisp pixel speech bubble
  px(ctx, bx - 1, by - 1, boxW + 2, boxH + 2, '#070b16');
  px(ctx, bx, by, boxW, boxH, c.border);
  px(ctx, bx + 1, by + 1, boxW - 2, boxH - 2, c.bg);
  // Pointer notch
  px(ctx, Math.round(heroX + 6), by + boxH, 4, 2, c.border);

  // Mini pixel icon (always paired with text — never color alone!)
  const ix = bx + 4;
  const iy = by + 4;
  if (action === 'JUMP') {
    px(ctx, ix + 3, iy, 2, 7, c.icon);
    px(ctx, ix + 1, iy + 2, 6, 2, c.icon);
  } else if (action === 'FREEZE') {
    px(ctx, ix + 3, iy, 2, 7, c.icon);
    px(ctx, ix, iy + 3, 8, 1, c.icon);
    px(ctx, ix + 1, iy + 1, 6, 5, 'rgba(186,230,253,0.35)');
  } else if (action === 'PUSH') {
    px(ctx, ix, iy + 2, 5, 3, c.icon);
    px(ctx, ix + 5, iy + 1, 2, 5, c.icon);
  } else if (action === 'TELEPORT') {
    px(ctx, ix + 1, iy, 6, 7, c.icon);
    px(ctx, ix + 3, iy + 2, 2, 3, c.bg);
  } else if (action === 'ATTACK' || action === 'COUNTER') {
    px(ctx, ix + 1, iy + 5, 2, 2, c.icon);
    px(ctx, ix + 3, iy + 3, 2, 2, c.icon);
    px(ctx, ix + 5, iy + 1, 2, 2, '#ffffff');
  } else if (action === 'SLIDE') {
    px(ctx, ix, iy + 4, 7, 2, c.icon);
    px(ctx, ix + 5, iy + 2, 2, 5, c.icon);
  } else if (action === 'REVERSE') {
    px(ctx, ix + 2, iy + 1, 5, 2, c.icon);
    px(ctx, ix + 1, iy + 2, 2, 3, c.icon);
    px(ctx, ix + 2, iy + 5, 5, 2, c.icon);
  }

  // Crisp pixel verb text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 7px monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(label, bx + 14, by + 4);
}

function blendHex(a: string, b: string, t: number): string {
  const ah = parseInt(a.slice(1), 16);
  const bh = parseInt(b.slice(1), 16);
  const ar = (ah >> 16) & 255;
  const ag = (ah >> 8) & 255;
  const ab = ah & 255;
  const br = (bh >> 16) & 255;
  const bg = (bh >> 8) & 255;
  const bb = bh & 255;
  const rr = Math.round(ar + (br - ar) * t);
  const rg = Math.round(ag + (bg - ag) * t);
  const rb = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (rr << 16) + (rg << 8) + rb).toString(16).slice(1)}`;
}
