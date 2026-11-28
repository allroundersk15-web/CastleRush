import React, { useState } from 'react';
import { ActionType } from '../game/types';
import { PixelActionIcon } from './PixelIcons';

interface OneButtonControlProps {
  action: ActionType;
  promptText: string;
  ready: boolean;
  cooldownRatio: number;
  position: 'right' | 'left' | 'center';
  highContrast: boolean;
  actionKeyLabel: string;
  onPress: () => void;
}

const ACTION_STYLES: Record<
  ActionType,
  {
    faceFrom: string;
    faceTo: string;
    border: string;
    lip: string;
    glow: string;
    text: string;
    badgeBg: string;
  }
> = {
  JUMP: {
    faceFrom: '#22c55e',
    faceTo: '#15803d',
    border: '#bbf7d0',
    lip: '#14532d',
    glow: 'rgba(34, 197, 94, 0.45)',
    text: '#ffffff',
    badgeBg: 'rgba(20, 83, 45, 0.72)',
  },
  FREEZE: {
    faceFrom: '#38bdf8',
    faceTo: '#0284c7',
    border: '#e0f2fe',
    lip: '#0c4a6e',
    glow: 'rgba(56, 189, 248, 0.48)',
    text: '#ffffff',
    badgeBg: 'rgba(12, 74, 110, 0.72)',
  },
  PUSH: {
    faceFrom: '#fb923c',
    faceTo: '#ea580c',
    border: '#ffedd5',
    lip: '#7c2d12',
    glow: 'rgba(249, 115, 22, 0.45)',
    text: '#ffffff',
    badgeBg: 'rgba(124, 45, 18, 0.72)',
  },
  TELEPORT: {
    faceFrom: '#e879f9',
    faceTo: '#a21caf',
    border: '#fae8ff',
    lip: '#581c87',
    glow: 'rgba(217, 70, 239, 0.5)',
    text: '#ffffff',
    badgeBg: 'rgba(88, 28, 135, 0.72)',
  },
  ATTACK: {
    faceFrom: '#f87171',
    faceTo: '#dc2626',
    border: '#fee2e2',
    lip: '#7f1d1d',
    glow: 'rgba(239, 68, 68, 0.5)',
    text: '#ffffff',
    badgeBg: 'rgba(127, 29, 29, 0.72)',
  },
  COUNTER: {
    faceFrom: '#fde047',
    faceTo: '#eab308',
    border: '#fef9c3',
    lip: '#713f12',
    glow: 'rgba(250, 204, 21, 0.58)',
    text: '#0f172a',
    badgeBg: 'rgba(113, 63, 18, 0.2)',
  },
  SLIDE: {
    faceFrom: '#60a5fa',
    faceTo: '#2563eb',
    border: '#dbeafe',
    lip: '#1e3a8a',
    glow: 'rgba(59, 130, 246, 0.48)',
    text: '#ffffff',
    badgeBg: 'rgba(30, 58, 138, 0.72)',
  },
  REVERSE: {
    faceFrom: '#2dd4bf',
    faceTo: '#0d9488',
    border: '#ccfbf1',
    lip: '#115e59',
    glow: 'rgba(45, 212, 191, 0.48)',
    text: '#ffffff',
    badgeBg: 'rgba(17, 94, 89, 0.72)',
  },
  FLOURISH: {
    faceFrom: '#ef4444',
    faceTo: '#b91c1c',
    border: '#fecaca',
    lip: '#7f1d1d',
    glow: 'rgba(239, 68, 68, 0.32)',
    text: '#ffffff',
    badgeBg: 'rgba(127, 29, 29, 0.55)',
  },
};

export const OneButtonControl: React.FC<OneButtonControlProps> = ({
  action,
  promptText,
  ready,
  cooldownRatio,
  position,
  highContrast,
  actionKeyLabel,
  onPress,
}) => {
  const [pressed, setPressed] = useState(false);

  const isContextLive = action !== 'FLOURISH';

  const style = highContrast
    ? {
        faceFrom: '#111111',
        faceTo: '#000000',
        border: '#fde047',
        lip: '#000000',
        glow: 'rgba(253, 224, 71, 0.5)',
        text: '#fde047',
        badgeBg: 'rgba(255, 255, 255, 0.14)',
      }
    : ACTION_STYLES[action];

  const posClass =
    position === 'left'
      ? 'left-3.5 sm:left-5 bottom-3.5 sm:bottom-5'
      : position === 'center'
        ? 'left-1/2 -translate-x-1/2 bottom-3 sm:bottom-5'
        : 'right-3.5 sm:right-5 bottom-3.5 sm:bottom-5';

  const handlePrimaryDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setPressed(true);
    onPress();
  };

  const displayLabel = action === 'FLOURISH' ? 'ACTION' : promptText;

  return (
    <div
      className={`fixed z-30 ${posClass} flex flex-col items-center gap-1 pointer-events-auto`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Compact Soft-Rounded 16-Bit ONE BUTTON Action Pad */}
      <button
        type="button"
        aria-label={`Primary action button: ${displayLabel}`}
        onPointerDown={handlePrimaryDown}
        onPointerUp={(e) => {
          e.preventDefault();
          setPressed(false);
        }}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onContextMenu={(e) => e.preventDefault()}
        className="relative w-[78px] h-[78px] sm:w-[88px] sm:h-[88px] rounded-xl flex flex-col items-center justify-center border-2 select-none touch-manipulation focus-visible:outline-2 focus-visible:outline-yellow-300 transition-transform duration-75 overflow-hidden cursor-pointer"
        style={{
          background: `linear-gradient(180deg, ${style.faceFrom} 0%, ${style.faceTo} 100%)`,
          borderColor: style.border,
          color: style.text,
          transform: pressed ? 'translateY(4px) scale(0.96)' : 'translateY(0)',
          boxShadow: pressed
            ? `inset 0 3px 0 rgba(0,0,0,0.35), 0 1px 0 ${style.lip}`
            : isContextLive
              ? `inset 0 3px 0 rgba(255,255,255,0.34), inset 0 -3px 0 rgba(0,0,0,0.26), 0 4px 0 ${style.lip}, 0 0 16px ${style.glow}`
              : `inset 0 3px 0 rgba(255,255,255,0.3), inset 0 -3px 0 rgba(0,0,0,0.26), 0 4px 0 ${style.lip}, 0 6px 12px rgba(0,0,0,0.42)`,
          opacity: ready ? 1 : 0.88,
        }}
      >
        {/* Top arcade cap specular shine */}
        <div className="absolute top-1.5 left-2.5 right-2.5 h-1 rounded-sm bg-white/30 pointer-events-none" />

        {/* Subtle inner highlight rim */}
        <div className="absolute inset-1 rounded-lg border border-white/15 pointer-events-none" />

        {/* Compact Action Icon */}
        <PixelActionIcon
          action={action}
          className="w-7 h-7 sm:w-8 sm:h-8 mb-0.5 drop-shadow-[0_2px_0_rgba(0,0,0,0.45)]"
        />

        {/* Crisp Action Verb Label */}
        <span
          className="font-pixel text-[10px] sm:text-[11px] font-bold tracking-wide leading-none px-1.5 py-0.5 rounded whitespace-nowrap"
          style={{
            backgroundColor: style.badgeBg,
            textShadow: action === 'COUNTER' ? 'none' : '0 1px 0 rgba(0,0,0,0.55)',
          }}
        >
          {displayLabel}
        </span>

        {/* Cooldown fill strip along bottom edge */}
        {cooldownRatio > 0.02 && (
          <div
            className="absolute left-0 bottom-0 h-1 bg-white/80 pointer-events-none"
            style={{ width: `${Math.round((1 - cooldownRatio) * 100)}%` }}
          />
        )}
      </button>

      <span className="hidden sm:block text-[10px] font-mono-ui text-slate-200/90 whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
        {actionKeyLabel} / Tap
      </span>
    </div>
  );
};
