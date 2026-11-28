import React from 'react';
import { ActionType, Medal } from '../game/types';

interface IconProps {
  className?: string;
}

export const PixelHeartIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className = 'w-4 h-4',
  filled = true,
}) => (
  <svg viewBox="0 0 12 12" className={`${className} pixelated`} aria-hidden="true">
    <path
      d="M2 2h3v1h2V2h3v1h1v3h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V3h1V2z"
      fill={filled ? '#ef4444' : '#334155'}
    />
    {filled && <rect x="3" y="3" width="2" height="2" fill="#fca5a5" />}
  </svg>
);

export const PixelStarIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className = 'w-4 h-4',
  filled = true,
}) => (
  <svg viewBox="0 0 12 12" className={`${className} pixelated`} aria-hidden="true">
    <path
      d="M5 1h2v3h3v2H8v1h1v3H7V9H5v1H3V7h1V6H2V4h3V1z"
      fill={filled ? '#facc15' : '#334155'}
    />
    {filled && <rect x="5" y="4" width="2" height="2" fill="#fef9c3" />}
  </svg>
);

export const PixelButtonTokenIcon: React.FC<IconProps & { found?: boolean }> = ({
  className = 'w-4 h-4',
  found = true,
}) => (
  <svg viewBox="0 0 14 12" className={`${className} pixelated`} aria-hidden="true">
    <rect x="1" y="6" width="12" height="5" fill={found ? '#d97706' : '#334155'} />
    <rect x="3" y="2" width="8" height="5" fill={found ? '#ef4444' : '#475569'} />
    {found && <rect x="4" y="3" width="3" height="2" fill="#fca5a5" />}
  </svg>
);

export const PixelMedalIcon: React.FC<IconProps & { medal: Medal }> = ({
  className = 'w-5 h-5',
  medal,
}) => {
  const fill =
    medal === 'gold'
      ? '#facc15'
      : medal === 'silver'
        ? '#cbd5e1'
        : medal === 'bronze'
          ? '#d97706'
          : '#334155';
  const shine =
    medal === 'gold'
      ? '#fef9c3'
      : medal === 'silver'
        ? '#f8fafc'
        : medal === 'bronze'
          ? '#fed7aa'
          : '#475569';
  return (
    <svg viewBox="0 0 14 16" className={`${className} pixelated`} aria-hidden="true">
      <rect x="3" y="1" width="3" height="5" fill="#dc2626" />
      <rect x="8" y="1" width="3" height="5" fill="#2563eb" />
      <rect x="3" y="5" width="8" height="9" fill="#0f172a" />
      <rect x="4" y="6" width="6" height="7" fill={fill} />
      <rect x="5" y="7" width="2" height="3" fill={shine} />
    </svg>
  );
};

export const PixelActionIcon: React.FC<IconProps & { action: ActionType }> = ({
  className = 'w-6 h-6',
  action,
}) => {
  switch (action) {
    case 'JUMP':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <path d="M7 2h2v2h2v2h2v2H9v6H7V8H3V6h2V4h2V2z" fill="currentColor" />
        </svg>
      );
    case 'FREEZE':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <rect x="7" y="1" width="2" height="14" fill="currentColor" />
          <rect x="1" y="7" width="14" height="2" fill="currentColor" />
          <rect x="3" y="3" width="3" height="3" fill="currentColor" />
          <rect x="10" y="3" width="3" height="3" fill="currentColor" />
          <rect x="3" y="10" width="3" height="3" fill="currentColor" />
          <rect x="10" y="10" width="3" height="3" fill="currentColor" />
        </svg>
      );
    case 'PUSH':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <path d="M2 6h7V3h2v2h2v2h2v2h-2v2h-2v2H9v-3H2V6z" fill="currentColor" />
        </svg>
      );
    case 'TELEPORT':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <path d="M4 1h8v2h2v10h-2v2H4v-2H2V3h2V1zm2 3v8h4V4H6z" fill="currentColor" />
          <rect x="7" y="6" width="2" height="4" fill="#ffffff" />
        </svg>
      );
    case 'ATTACK':
    case 'COUNTER':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <path d="M12 2h2v4h-2v2h-2v2H8v2h2v2H8v-2H6v2H4v-2H2v-2h2v-2h2V8h2V6h2V4h2V2z" fill="currentColor" />
        </svg>
      );
    case 'SLIDE':
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <path d="M2 9h8V6h2v2h2v2h1v2h-3v2h-2v-2H2V9z" fill="currentColor" />
        </svg>
      );
    case 'REVERSE':
      return <PixelReverseIcon className={className} />;
    default:
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
          <rect x="2" y="9" width="12" height="5" fill="#991b1b" />
          <rect x="3" y="4" width="10" height="6" fill="currentColor" />
          <rect x="5" y="5" width="4" height="2" fill="#ffffff" fillOpacity="0.6" />
        </svg>
      );
  }
};

export const PixelReverseIcon: React.FC<IconProps & { flipped?: boolean }> = ({
  className = 'w-5 h-5',
  flipped = false,
}) => (
  <svg
    viewBox="0 0 16 16"
    className={`${className} pixelated transition-transform duration-150`}
    style={{ transform: flipped ? 'scaleX(-1)' : undefined }}
    aria-hidden="true"
  >
    {/* Crisp 16-bit U-turn / Reverse double-chevron arrow */}
    <path
      d="M6 2h2v2H6v2h6v2h2v4h-2v2H5v-2h7V8H6v2H4V8H2V6h2V4h2V2z"
      fill="currentColor"
    />
  </svg>
);

export const PixelFullscreenIcon: React.FC<IconProps & { active?: boolean }> = ({
  className = 'w-4 h-4',
  active = false,
}) =>
  active ? (
    <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
      <path d="M5 1h2v6H1V5h4V1zm6 0h-2v6h6V5h-4V1zM1 11v-2h6v6H5v-4H1zm14 0v-2H9v6h2v-4h4z" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" className={`${className} pixelated`} aria-hidden="true">
      <path d="M1 1h6v2H3v4H1V1zm8 0h6v6h-2V3H9V1zM1 9h2v4h4v2H1V9zm12 0h2v6H9v-2h4V9z" fill="currentColor" />
    </svg>
  );

export const PixelPauseIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 12 12" className={`${className} pixelated`} aria-hidden="true">
    <rect x="2" y="1" width="3" height="10" fill="currentColor" />
    <rect x="7" y="1" width="3" height="10" fill="currentColor" />
  </svg>
);

export const PixelRestartIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 14 14" className={`${className} pixelated`} aria-hidden="true">
    <path d="M4 2h6v2h2v6h-2v2H4v-2H2V6h2v4h6V4H5v2H2V2h2z" fill="currentColor" />
  </svg>
);

export const PixelCoinIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 12 12" className={`${className} pixelated`} aria-hidden="true">
    <rect x="3" y="1" width="6" height="10" fill="#b45309" />
    <rect x="2" y="2" width="8" height="8" fill="#d97706" />
    <rect x="3" y="2" width="6" height="8" fill="#facc15" />
    <rect x="4" y="3" width="2" height="6" fill="#fef08a" />
    <rect x="6" y="4" width="1" height="4" fill="#b45309" />
  </svg>
);

export const PixelShieldIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 12 12" className={`${className} pixelated`} aria-hidden="true">
    <path d="M2 1h8v5H9v2H8v1H7v1H5V9H4V8H3V6H2V1z" fill="#b45309" />
    <path d="M3 2h6v4H8v2H7v1H5V8H4V6H3V2z" fill="#facc15" />
    <rect x="4" y="3" width="2" height="3" fill="#fef9c3" />
  </svg>
);

export const PixelCrownIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 14 12" className={`${className} pixelated`} aria-hidden="true">
    <path d="M1 3h2v3h2V2h4v4h2V3h2v7H1V3z" fill="#facc15" />
    <rect x="1" y="8" width="12" height="2" fill="#d97706" />
    <rect x="6" y="5" width="2" height="2" fill="#ef4444" />
    <rect x="2" y="6" width="1" height="1" fill="#38bdf8" />
    <rect x="11" y="6" width="1" height="1" fill="#38bdf8" />
  </svg>
);

export const PixelPotionIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 14 14" className={`${className} pixelated`} aria-hidden="true">
    <rect x="5" y="1" width="4" height="2" fill="#d97706" />
    <rect x="4" y="3" width="6" height="2" fill="#cbd5e1" />
    <rect x="3" y="5" width="8" height="2" fill="#15803d" />
    <rect x="2" y="7" width="10" height="5" fill="#16a34a" />
    <rect x="3" y="12" width="8" height="1" fill="#14532d" />
    <rect x="4" y="7" width="6" height="4" fill="#4ade80" />
    <rect x="6" y="7" width="2" height="4" fill="#ffffff" />
    <rect x="5" y="8" width="4" height="2" fill="#ffffff" />
  </svg>
);


