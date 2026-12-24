import React, { useState } from 'react';
import { RIBBON_ITEMS } from '../data/brand';

export const JellyRibbon: React.FC = () => {
  const [waveOffset, setWaveOffset] = useState(0);
  const items = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      className="jelly-ribbon"
      aria-label="House highlights"
      onPointerMove={(e) => {
        const dy = (e.clientY - (window.innerHeight - 17)) * 0.14;
        setWaveOffset(Math.max(-4, Math.min(4, dy)));
      }}
      onPointerLeave={() => setWaveOffset(0)}
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        height: 'var(--ribbon-h)',
        zIndex: 55,
        background: 'linear-gradient(180deg, #4b0b16 0%, #2a060c 100%)',
        borderTop: '1px solid rgba(226, 182, 92, 0.45)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        transform: `translate3d(0, ${waveOffset * 0.35}px, 0) skewX(${waveOffset * 0.4}deg)`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className="jelly-ribbon__track"
        style={{
          display: 'flex',
          alignItems: 'center',
          whiteSpace: 'nowrap',
          gap: '28px',
          animation: 'ribbonScroll 42s linear infinite',
          fontSize: '0.73rem',
          letterSpacing: '0.02em',
          color: '#faf2e4',
        }}
      >
        {items.map((item, idx) => (
          <span key={`${item.tag}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#e2b65c', fontSize: '0.7rem' }}>◆</span>
            <strong style={{ color: '#f3d382', fontWeight: 700, letterSpacing: '0.08em' }}>{item.tag}</strong>
            <span style={{ opacity: 0.92 }}>{item.text}</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes ribbonScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .jelly-ribbon:hover .jelly-ribbon__track {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
