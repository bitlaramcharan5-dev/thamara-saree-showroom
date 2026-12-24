import React, { useState } from 'react';
import { formatINR } from '../data/brand';
import { BRIDAL_SAREES } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { HeartIcon, PlusIcon } from './Icons';

export const BridalCollection: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [litMask, setLitMask] = useState<boolean[]>([true, true, true, true, false, false, false]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [flame, setFlame] = useState({ x: 50, y: 58 });

  const litCount = litMask.filter(Boolean).length;
  const activeBride = BRIDAL_SAREES[activeIdx];
  const wishlisted = isWishlisted(activeBride.id);

  const igniteLamp = (idx: number) => {
    setLitMask((prev) => prev.map((v, i) => (i === idx ? true : v)));
    setActiveIdx(idx);
  };

  return (
    <section
      id="bridal"
      className="room room--dark"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setFlame({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      style={{
        backgroundColor: '#0b0604',
        minHeight: 'calc(100dvh - var(--ribbon-h))',
        justifyContent: 'space-between',
        position: 'relative',
      }}
    >
      {/* Ancient Granite South Indian Temple Corridor Background */}
      <img
        src="/images/bridal-corridor.webp"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.42 + litCount * 0.06,
          transition: 'opacity 600ms ease',
          pointerEvents: 'none',
        }}
      />

      {/* Dynamic visitor hand flame illuminating stone, marigolds, brass, and silk (Pseudocode 16) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle 340px at ${flame.x}% ${flame.y}%, rgba(255, 178, 72, 0.28) 0%, rgba(190, 96, 24, 0.1) 42%, rgba(8, 4, 2, 0.62) 100%)`,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Sculpted Marigold Garland Arch framing the active bride */}
      <div
        className="bridal__arch"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '40px',
          transform: 'translateX(-50%)',
          width: 'min(520px, 84vw)',
          height: 'min(78dvh, 660px)',
          borderRadius: '260px 260px 0 0',
          border: '18px solid #d97316',
          boxShadow: `inset 0 0 0 5px #f5a623, 0 0 ${45 + litCount * 10}px rgba(255, 160, 48, 0.42)`,
          borderBottom: 'none',
          zIndex: 3,
          opacity: 0.92,
          pointerEvents: 'none',
        }}
      />

      {/* Glowing active bride emerging out of the dark under the arch */}
      <div
        className="bridal__bride-wrap"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '32px',
          transform: 'translateX(-50%)',
          height: 'min(78dvh, 640px)',
          width: 'min(480px, 80vw)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          zIndex: 4,
          pointerEvents: 'none',
        }}
      >
        <img
          src={activeBride.image}
          alt={activeBride.name}
          style={{
            height: '100%',
            width: 'auto',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            filter: `drop-shadow(0 0 42px ${activeBride.glowColor}55) brightness(${litMask[activeIdx] ? 1.04 : 0.42})`,
            transition: 'filter 520ms ease',
          }}
        />
      </div>

      {/* Left & Right Editorial Copy */}
      <div
        className="bridal__grid"
        style={{
          position: 'relative',
          zIndex: 6,
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: 'clamp(42px, 6vh, 72px) clamp(20px, 4.5vw, 64px) 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '24px',
        }}
      >
        <div className="bridal__left" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p className="eyebrow">For the muhurtham, and every vow after</p>
          <h2 className="section-heading">
            The Bridal
            <br />
            <span className="shine-text--dark">Collection.</span>
          </h2>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(255,244,226,0.82)', lineHeight: 1.55 }}>
            Carry the flame. Touch a lamp and its bride steps into the light.
          </p>

          {/* Flame Counter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
            <div style={{ display: 'flex', gap: '5px' }}>
              {litMask.map((isLit, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{
                    width: '8px',
                    height: '14px',
                    borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                    background: isLit ? 'linear-gradient(180deg, #fff5b8 0%, #ff9d2e 70%, #b83b0a 100%)' : 'rgba(255,255,255,0.2)',
                    boxShadow: isLit ? '0 0 10px rgba(255,176,66,0.85)' : 'none',
                    transition: 'background 300ms ease, box-shadow 300ms ease',
                  }}
                />
              ))}
            </div>
            <span className="tabular" style={{ fontSize: '0.82rem', color: 'rgba(255,242,220,0.84)' }}>
              {litCount} of {BRIDAL_SAREES.length} lamps lit
            </span>
          </div>
        </div>

        <div
          className="bridal__right"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
            gap: '8px',
            maxWidth: '300px',
          }}
        >
          <div className="bridal__right-meta">
            <h3 style={{ margin: 0, fontSize: 'clamp(1.6rem, 2.8vw, 2.35rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
              {activeBride.name}
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,244,226,0.8)' }}>{activeBride.weave}</p>
            <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f3d280', marginTop: '4px' }}>
              {formatINR(activeBride.price)}
            </div>
          </div>
          <div className="bridal__right-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
            <button
              type="button"
              className="pill-btn"
              onClick={() =>
                addToBag({
                  id: activeBride.id,
                  name: activeBride.name,
                  subtitle: activeBride.weave,
                  price: activeBride.price,
                  image: activeBride.image,
                })
              }
            >
              <span>Add to bag</span>
              <span className="pill-btn__circle">
                <PlusIcon size={14} />
              </span>
            </button>
            <button
              type="button"
              className={`icon-circle-btn ${wishlisted ? 'is-active' : ''}`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={() =>
                toggleWishlist({
                  id: activeBride.id,
                  name: activeBride.name,
                  subtitle: activeBride.weave,
                  price: activeBride.price,
                  image: activeBride.image,
                })
              }
            >
              <HeartIcon size={16} filled={wishlisted} />
            </button>
          </div>
        </div>
      </div>

      {/* Seven Real Interactive Brass Kuthu Vilakku Lamps */}
      <div
        className="bridal__lamps-row"
        role="group"
        aria-label="Seven bridal lamps"
        style={{
          position: 'relative',
          zIndex: 7,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 clamp(12px, 4vw, 48px) 22px',
        }}
      >
        {BRIDAL_SAREES.map((bride, idx) => {
          const isLit = litMask[idx];
          const isCurrent = idx === activeIdx;

          return (
            <button
              key={bride.id}
              type="button"
              className="bridal-lamp"
              onClick={() => igniteLamp(idx)}
              onMouseEnter={() => igniteLamp(idx)}
              aria-label={`Light lamp ${idx + 1}: ${bride.name}`}
              aria-pressed={isCurrent}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                cursor: 'pointer',
                transform: isCurrent ? 'scale(1.12) translateY(-6px)' : 'scale(1)',
                transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Warm living flame */}
              <div
                aria-hidden="true"
                style={{
                  width: isLit ? '18px' : '10px',
                  height: isLit ? '32px' : '12px',
                  borderRadius: '50% 50% 50% 50% / 72% 72% 28% 28%',
                  background: isLit
                    ? 'radial-gradient(circle at 50% 70%, #ffffff 0%, #ffe680 34%, #ff8c1a 72%, rgba(255,90,0,0) 100%)'
                    : 'rgba(255,255,255,0.12)',
                  boxShadow: isLit ? '0 0 28px 10px rgba(255, 168, 48, 0.65)' : 'none',
                  marginBottom: '-2px',
                  animation: isLit ? `flicker ${1.2 + (idx % 3) * 0.25}s ease-in-out infinite alternate` : 'none',
                }}
              />
              {/* Brass Kuthu Vilakku stand SVG */}
              <svg width="58" height="96" viewBox="0 0 64 104" aria-hidden="true">
                <defs>
                  <linearGradient id={`brass-${idx}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={isLit ? '#6f4a10' : '#3a2c1c'} />
                    <stop offset="45%" stopColor={isLit ? '#f6d784' : '#735a38'} />
                    <stop offset="100%" stopColor={isLit ? '#5b3c0b' : '#2a2015'} />
                  </linearGradient>
                </defs>
                <path d="M12 18 H52 L44 30 H20 Z" fill={`url(#brass-${idx})`} />
                <ellipse cx="32" cy="18" rx="22" ry="5" fill={isLit ? '#e9be5e' : '#5f492d'} />
                <rect x="28" y="30" width="8" height="52" rx="3" fill={`url(#brass-${idx})`} />
                <ellipse cx="32" cy="48" rx="9" ry="4" fill={`url(#brass-${idx})`} />
                <ellipse cx="32" cy="64" rx="10" ry="4" fill={`url(#brass-${idx})`} />
                <path d="M12 96 C16 82 48 82 52 96 Z" fill={`url(#brass-${idx})`} />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Soft drifting marigold petals */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 5 }}>
        {[12, 26, 44, 62, 78, 88].map((leftPct, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${leftPct}%`,
              top: '-24px',
              width: '10px',
              height: '14px',
              borderRadius: '60% 20% 60% 20%',
              background: i % 2 === 0 ? '#f59e0b' : '#ea580c',
              opacity: 0.72,
              animation: `petalFall ${7 + i * 1.4}s linear ${i * 1.1}s infinite`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes flicker {
          from { transform: scaleY(0.92) scaleX(1.04) translateY(1px); }
          to { transform: scaleY(1.1) scaleX(0.94) translateY(-1px); }
        }
        @keyframes petalFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          15% { opacity: 0.78; }
          85% { opacity: 0.65; }
          100% { transform: translateY(96vh) translateX(32px) rotate(240deg); opacity: 0; }
        }
      `}</style>
    </section>
  );
};
