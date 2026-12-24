import React, { useEffect, useState } from 'react';
import { BRAND } from '../data/brand';
import { HERO_SILKS } from '../data/sarees';
import { LotusSeal } from './Icons';
import { SilkStageCanvas } from './SilkStageCanvas';

interface OpeningOverlayProps {
  onComplete: () => void;
}

const RED_SILK = HERO_SILKS[1];

export const OpeningOverlay: React.FC<OpeningOverlayProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'stitch' | 'curtain' | 'drop' | 'done'>('stitch');
  const [year, setYear] = useState(1900);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 450);
      return () => window.clearTimeout(t);
    }

    // Reel counter rolls smoothly up to BRAND.estd (1948)
    const start = performance.now();
    let raf = 0;
    const roll = (now: number) => {
      const p = Math.min(1, (now - start) / 1550);
      const eased = 1 - Math.pow(1 - p, 3);
      setYear(Math.round(1900 + (BRAND.estd - 1900) * eased));
      if (p < 1) raf = requestAnimationFrame(roll);
    };
    raf = requestAnimationFrame(roll);

    const t1 = window.setTimeout(() => setPhase('curtain'), 1850);
    const t2 = window.setTimeout(() => setPhase('drop'), 3050);
    const t3 = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3900);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const letters = BRAND.name.split('');

  return (
    <div
      className={`opening opening--${phase}`}
      role="status"
      aria-label={`Opening ${BRAND.name}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: phase === 'drop' ? 'transparent' : '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pointerEvents: phase === 'drop' ? 'none' : 'auto',
        transition: 'background-color 360ms ease',
      }}
    >
      {/* Falling crimson silk curtain with woven border behind logo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform:
            phase === 'stitch'
              ? 'translateY(-102%)'
              : phase === 'curtain'
                ? 'translateY(0%)'
                : 'translateY(104%)',
          transition:
            phase === 'drop'
              ? 'transform 820ms cubic-bezier(0.65, 0, 0.35, 1)'
              : 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1)',
          boxShadow: '0 24px 80px rgba(25, 4, 8, 0.42)',
        }}
      >
        <SilkStageCanvas
          current={{
            warp: RED_SILK.warp,
            weft: RED_SILK.weft,
            border: RED_SILK.border,
            zari: RED_SILK.zari,
          }}
          variant="curtain"
        />
        {/* Woven house name ribbon inside silk border */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '18px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            color: '#f2d382',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            letterSpacing: '0.28em',
            fontSize: 'clamp(1rem, 2.2vw, 1.55rem)',
            opacity: 0.9,
          }}
        >
          <span>◆ {BRAND.name}</span>
          <span>◆ {BRAND.name}</span>
          <span>◆ {BRAND.name}</span>
          <span>◆ {BRAND.name}</span>
        </div>
      </div>

      {/* Horizontal stitching thread */}
      {phase === 'stitch' && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #8e1b2c 20%, #b8862f 80%, transparent)',
            opacity: 0.45,
          }}
        />
      )}

      {/* Scalloped crest + thrown-in letters + year counter + lotus seal */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          transform:
            phase === 'drop'
              ? 'translateY(-44vh) scale(0.24)'
              : phase === 'curtain'
                ? 'translateY(0) scale(1.04)'
                : 'translateY(0) scale(1)',
          opacity: phase === 'drop' ? 0 : 1,
          transition:
            phase === 'drop'
              ? 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease 200ms'
              : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div style={{ position: 'relative', width: 'min(420px, 80vw)', aspectRatio: '320 / 180' }}>
          <svg viewBox="0 0 320 180" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <linearGradient id="opGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f3d589" />
                <stop offset="50%" stopColor="#c79538" />
                <stop offset="100%" stopColor="#f7e2a8" />
              </linearGradient>
              <linearGradient id="opRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9c1f30" />
                <stop offset="100%" stopColor="#610e1a" />
              </linearGradient>
            </defs>
            <path
              d="M160 12 L192 26 C228 24 260 28 270 46 L298 90 L270 134 C260 152 228 156 192 154 L160 168 L128 154 C92 156 60 152 50 134 L22 90 L50 46 C60 28 92 24 128 26 Z"
              fill="url(#opRed)"
              stroke="url(#opGold)"
              strokeWidth="5"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 980,
                strokeDashoffset: 0,
                animation: 'stitchDraw 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />
            <path
              d="M160 24 L188 36 C220 34 250 38 258 53 L282 90 L258 127 C250 142 220 146 188 144 L160 156 L132 144 C100 146 70 142 62 127 L38 90 L62 53 C70 38 100 34 132 36 Z"
              fill="none"
              stroke="#f3d589"
              strokeWidth="1.4"
              opacity="0.82"
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.07em',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 'clamp(2.2rem, 7.2vw, 3.6rem)',
              color: '#f8e9c1',
              letterSpacing: '0.06em',
            }}
          >
            {letters.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                style={{
                  display: 'inline-block',
                  animation: `letterLand 520ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 75 + 220}ms both`,
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div
          className="tabular"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.18rem',
            letterSpacing: '0.32em',
            color: phase === 'curtain' ? '#f8e9c1' : '#1d1611',
            transition: 'color 300ms ease',
          }}
        >
          <span>ESTD</span>
          <span style={{ fontWeight: 700 }}>{year}</span>
        </div>

        <div
          style={{
            color: phase === 'curtain' ? '#f3d589' : '#8e1b2c',
            animation: 'sealStamp 520ms cubic-bezier(0.22, 1, 0.36, 1) 1150ms both',
          }}
        >
          <LotusSeal size={36} />
        </div>
      </div>

      {/* Skip button */}
      {phase !== 'drop' && (
        <button
          type="button"
          onClick={() => {
            setPhase('done');
            onComplete();
          }}
          style={{
            position: 'absolute',
            bottom: '34px',
            right: '30px',
            zIndex: 8,
            padding: '8px 18px',
            borderRadius: '999px',
            border: phase === 'curtain' ? '1px solid rgba(255,255,255,0.34)' : '1px solid rgba(21,17,13,0.18)',
            background: phase === 'curtain' ? 'rgba(20,6,10,0.45)' : 'rgba(255,255,255,0.9)',
            color: phase === 'curtain' ? '#faf5eb' : '#15110d',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(8px)',
          }}
        >
          Skip
        </button>
      )}

      <style>{`
        @keyframes stitchDraw {
          from { stroke-dashoffset: 980; fill-opacity: 0; }
          65% { stroke-dashoffset: 0; fill-opacity: 0; }
          to { stroke-dashoffset: 0; fill-opacity: 1; }
        }
        @keyframes letterLand {
          from { opacity: 0; transform: translateY(-28px) scaleY(1.35); }
          to { opacity: 1; transform: translateY(0) scaleY(1); }
        }
        @keyframes sealStamp {
          from { opacity: 0; transform: scale(2.1); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
