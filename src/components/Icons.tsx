import React from 'react';
import { BRAND } from '../data/brand';

interface IconProps {
  size?: number;
  className?: string;
}

export const ArrowUpRight: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const ArrowRight: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowLeft: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </svg>
);

export const ChevronLeft: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronRight: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const ChevronDown: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M5 12h14" />
  </svg>
);

export const HeartIcon: React.FC<IconProps & { filled?: boolean }> = ({ size = 16, filled, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M19.5 12.572 12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572Z" />
  </svg>
);

export const BagIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M7 4.5v15l13-7.5-13-7.5Z" />
  </svg>
);

export const PauseIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <rect x="6" y="4.5" width="4" height="15" rx="1" />
    <rect x="14" y="4.5" width="4" height="15" rx="1" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const LotusSeal: React.FC<{ size?: number; className?: string }> = ({ size = 40, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2.4" />
    <path d="M32 14c-4.5 7-4.5 16 0 22 4.5-6 4.5-15 0-22Z" fill="currentColor" />
    <path d="M32 36c-6.5-1.5-12-7-14-14 6.5 2 11.5 7 14 14Z" fill="currentColor" opacity="0.88" />
    <path d="M32 36c6.5-1.5 12-7 14-14-6.5 2-11.5 7-14 14Z" fill="currentColor" opacity="0.88" />
    <path d="M16 37c6-2 11 0 16 4-6.5 2-12 0-16-4Z" fill="currentColor" opacity="0.72" />
    <path d="M48 37c-6-2-11 0-16 4 6.5 2 12 0 16-4Z" fill="currentColor" opacity="0.72" />
    <path d="M22 46c4 1.6 16 1.6 20 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ThamaraCrest: React.FC<{
  width?: number;
  className?: string;
  outlineOnly?: boolean;
}> = ({ width = 84, className, outlineOnly = false }) => {
  const height = Math.round(width * 0.56);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 320 180"
      className={className}
      role="img"
      aria-label={BRAND.name}
    >
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d589" />
          <stop offset="50%" stopColor="#cf9c41" />
          <stop offset="100%" stopColor="#f7e2a8" />
        </linearGradient>
        <linearGradient id="crestCrimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9c1f30" />
          <stop offset="55%" stopColor="#7f1524" />
          <stop offset="100%" stopColor="#610e1a" />
        </linearGradient>
      </defs>
      <path
        className="crest-outline"
        d="M160 12 L192 26 C228 24 260 28 270 46 L298 90 L270 134 C260 152 228 156 192 154 L160 168 L128 154 C92 156 60 152 50 134 L22 90 L50 46 C60 28 92 24 128 26 Z"
        fill={outlineOnly ? 'none' : 'url(#crestCrimson)'}
        stroke="url(#crestGold)"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path
        className="crest-inner"
        d="M160 24 L188 36 C220 34 250 38 258 53 L282 90 L258 127 C250 142 220 146 188 144 L160 156 L132 144 C100 146 70 142 62 127 L38 90 L62 53 C70 38 100 34 132 36 Z"
        fill="none"
        stroke="#f3d589"
        strokeWidth="1.5"
        opacity={outlineOnly ? 0 : 0.8}
      />
      <text
        x="160"
        y="108"
        textAnchor="middle"
        fill="#f7e7bc"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize="44"
        letterSpacing="3.5"
        className="crest-wordmark"
      >
        {BRAND.name}
      </text>
    </svg>
  );
};

export const PieceArtwork: React.FC<{
  slot: 'saree' | 'blouse' | 'choker' | 'earrings' | 'bangles' | 'belt';
  image: string;
  accentColor: string;
  alt: string;
}> = ({ slot, image, accentColor, alt }) => {
  if (slot === 'saree') {
    return <img src={image} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />;
  }

  if (slot === 'blouse') {
    return (
      <svg viewBox="0 0 180 150" role="img" aria-label={alt} style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="blouseGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ee8482" />
            <stop offset="55%" stopColor="#d95f61" />
            <stop offset="100%" stopColor="#b53f44" />
          </linearGradient>
          <linearGradient id="blouseGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8df8c" />
            <stop offset="100%" stopColor="#b58328" />
          </linearGradient>
        </defs>
        <path
          d="M52 24 L26 42 L10 92 L36 102 L48 68 L50 128 L130 128 L132 68 L144 102 L170 92 L154 42 L128 24 C122 50 107 62 90 62 C73 62 58 50 52 24Z"
          fill="url(#blouseGrad)"
          stroke="#962d32"
          strokeWidth="1.2"
        />
        <path d="M52 24 C58 50 73 62 90 62 C107 62 122 50 128 24" fill="none" stroke="url(#blouseGold)" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M56 32 C62 52 75 68 90 68 C105 68 118 52 124 32" fill="none" stroke="url(#blouseGold)" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M12 89 L38 99 M168 89 L142 99" stroke="url(#blouseGold)" strokeWidth="7" strokeLinecap="round" />
        <path d="M16 80 L40 89 M164 80 L140 89" stroke="url(#blouseGold)" strokeWidth="2.2" strokeDasharray="3 2.5" />
        <path d="M50 124 L130 124" stroke="url(#blouseGold)" strokeWidth="3.5" />
      </svg>
    );
  }

  if (slot === 'choker') {
    return (
      <svg viewBox="0 0 220 110" role="img" aria-label={alt} style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="chkGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5da82" />
            <stop offset="50%" stopColor="#c9932c" />
            <stop offset="100%" stopColor="#8f6315" />
          </linearGradient>
        </defs>
        <path d="M16 26 Q110 72 204 26" fill="none" stroke="url(#chkGold)" strokeWidth="9" strokeLinecap="round" />
        <path d="M18 32 Q110 80 202 32" fill="none" stroke="#a66c1a" strokeWidth="1.8" />
        {[-68, -45, -22, 0, 22, 45, 68].map((dx, i) => {
          const cx = 110 + dx;
          const cy = 54 + Math.cos((dx / 85) * 1.4) * 14 - (i === 3 ? 0 : 12);
          const r = i === 3 ? 8.5 : 5.5;
          return (
            <g key={dx}>
              <circle cx={cx} cy={cy} r={r + 3.5} fill="url(#chkGold)" />
              <circle cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#b7322c' : '#d65f3e'} stroke="#fae5a5" strokeWidth="1" />
              <circle cx={cx} cy={cy + r + 8} r="3.4" fill="#fbf4e6" stroke="#c8b797" strokeWidth="0.8" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (slot === 'earrings') {
    return (
      <svg viewBox="0 0 180 150" role="img" aria-label={alt} style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="jhkGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fae08a" />
            <stop offset="55%" stopColor="#c9922b" />
            <stop offset="100%" stopColor="#855a10" />
          </linearGradient>
        </defs>
        {[52, 128].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="36" r="19" fill="url(#jhkGold)" />
            <circle cx={cx} cy="36" r="10.5" fill="#c4402f" stroke="#fae5a6" strokeWidth="1.2" />
            <path d={`M${cx - 24} 96 C${cx - 24} 64 ${cx - 8} 54 ${cx} 54 C${cx + 8} 54 ${cx + 24} 64 ${cx + 24} 96 Z`} fill="url(#jhkGold)" stroke="#7d5310" strokeWidth="1" />
            <path d={`M${cx - 20} 82 Q${cx} 92 ${cx + 20} 82`} fill="none" stroke="#6f470c" strokeWidth="1.4" strokeDasharray="3 2.5" />
            {[-18, -9, 0, 9, 18].map((dx) => (
              <circle key={dx} cx={cx + dx} cy={104} r="3.8" fill="#fdf6e9" stroke="#cab99a" strokeWidth="0.7" />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (slot === 'bangles') {
    return (
      <svg viewBox="0 0 180 150" role="img" aria-label={alt} style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="bngGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a5e14" />
            <stop offset="32%" stopColor="#fae08c" />
            <stop offset="68%" stopColor="#c9912b" />
            <stop offset="100%" stopColor="#7d5310" />
          </linearGradient>
          <linearGradient id="bngTeal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#043f42" />
            <stop offset="35%" stopColor={accentColor || '#139b9e'} />
            <stop offset="72%" stopColor="#0a6b70" />
            <stop offset="100%" stopColor="#033134" />
          </linearGradient>
        </defs>
        {[28, 40, 52, 62, 71, 80, 89, 99, 111, 123].map((y, idx) => {
          const isGold = idx < 2 || idx > 7;
          return (
            <rect
              key={y}
              x={isGold ? 28 : 34}
              y={y}
              width={isGold ? 124 : 112}
              height={isGold ? 10 : 8}
              rx={isGold ? 5 : 4}
              fill={isGold ? 'url(#bngGold)' : 'url(#bngTeal)'}
              stroke={isGold ? '#734b0b' : 'rgba(255,255,255,0.22)'}
              strokeWidth="0.9"
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 100" role="img" aria-label={alt} style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bltGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fae28f" />
          <stop offset="50%" stopColor="#ca922c" />
          <stop offset="100%" stopColor="#7d520e" />
        </linearGradient>
      </defs>
      <path d="M12 42 Q130 82 248 42" fill="none" stroke="url(#bltGold)" strokeWidth="14" strokeLinecap="round" />
      <path d="M16 42 Q130 82 244 42" fill="none" stroke="#80530f" strokeWidth="2" strokeDasharray="4 4" />
      {[-76, -42, 0, 42, 76].map((dx, i) => {
        const cx = 130 + dx;
        const cy = 62 - Math.abs(dx) * 0.14;
        const r = i === 2 ? 12 : 8;
        return (
          <g key={dx}>
            <circle cx={cx} cy={cy} r={r + 4} fill="url(#bltGold)" stroke="#6d470a" strokeWidth="1" />
            <circle cx={cx} cy={cy} r={r * 0.72} fill="#c03e2d" stroke="#fae5a5" strokeWidth="1" />
          </g>
        );
      })}
    </svg>
  );
};
