import React from 'react';
import { BRAND, RIBBON_ITEMS } from '../data/brand';

export const JellyRibbon: React.FC = () => {
  const items = [...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <>
      <div
        className="jelly-ribbon"
        aria-label="House highlights"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          height: 'var(--ticker-h)',
          zIndex: 55,
          background: 'linear-gradient(180deg, #331012 0%, #20090a 100%)',
          borderTop: '1px solid rgba(221, 169, 77, 0.36)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          className="jelly-ribbon__track"
          style={{
            display: 'flex',
            alignItems: 'center',
            whiteSpace: 'nowrap',
            gap: '32px',
            animation: 'marqueeScroll 46s linear infinite',
            fontSize: '0.74rem',
            letterSpacing: '0.02em',
            color: '#f8efe0',
          }}
        >
          {items.map((item, idx) => (
            <span key={`${item.tag}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#dfa94d', fontSize: '0.68rem' }}>◆</span>
              <strong style={{ color: '#e6b85c', fontWeight: 800, letterSpacing: '0.1em' }}>{item.tag}</strong>
              <span style={{ opacity: 0.9 }}>{item.text}</span>
            </span>
          ))}
        </div>
      </div>

      <a
        href="#home"
        aria-label={`Back to top of ${BRAND.name}`}
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        style={{
          position: 'fixed',
          left: '16px',
          bottom: 'calc(var(--ticker-h) + 12px)',
          zIndex: 56,
          width: '38px',
          height: '38px',
          borderRadius: '999px',
          background: '#1c1512',
          border: '1px solid rgba(242, 223, 179, 0.35)',
          color: '#f8f0df',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: '1.05rem',
          textDecoration: 'none',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.24)',
        }}
      >
        T
      </a>

      <style>{`
        .jelly-ribbon:hover .jelly-ribbon__track {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
};
