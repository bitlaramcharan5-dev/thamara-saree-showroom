import React, { useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { BRIDAL_SAREES } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowLeft, ArrowRight, HeartIcon } from './Icons';

export const BridalCollection: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [centerIdx, setCenterIdx] = useState(2);
  const dragStart = useRef<number | null>(null);

  const count = BRIDAL_SAREES.length;
  const active = BRIDAL_SAREES[centerIdx];
  const wished = isWishlisted(active.id);

  const step = (delta: number) => {
    setCenterIdx((i) => (i + delta + count) % count);
  };

  const getRel = (idx: number) => {
    let diff = idx - centerIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="bridal"
      className="noolam-section bridal-arch-section"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(64px, 7vw, 96px)',
        paddingBottom: 'clamp(56px, 6vw, 88px)',
        textAlign: 'center',
      }}
    >
      <div className="noolam-inner">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>For the muhurtham and every vow after</p>
        <h2 className="section-heading" style={{ marginBottom: '26px' }}>
          The Bridal <span className="accent-maroon">Collection</span>
        </h2>
      </div>

      <div
        className="bridal__arc"
        onPointerDown={(e) => {
          dragStart.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStart.current === null) return;
          const dx = e.clientX - dragStart.current;
          dragStart.current = null;
          if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
        }}
        style={{
          position: 'relative',
          width: '100%',
          height: '440px',
          overflow: 'hidden',
          touchAction: 'pan-y',
        }}
      >
        {BRIDAL_SAREES.map((saree, idx) => {
          const rel = getRel(idx);
          const abs = Math.abs(rel);
          const isCenter = rel === 0;
          const x = rel * 238;
          const y = abs * abs * 14 + (isCenter ? 0 : 12);
          const rot = rel * 8.5;
          const scale = isCenter ? 1 : Math.max(0.68, 0.9 - (abs - 1) * 0.1);
          const opacity = abs > 3 ? 0 : isCenter ? 1 : Math.max(0.32, 0.85 - (abs - 1) * 0.25);

          return (
            <button
              key={saree.id}
              type="button"
              onClick={() => setCenterIdx(idx)}
              aria-label={`Select ${saree.name}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '20px',
                width: '266px',
                height: '382px',
                padding: 0,
                borderRadius: '138px 138px 10px 10px',
                border: isCenter ? '2px solid #d4a444' : '1px solid rgba(23,18,14,0.08)',
                overflow: 'hidden',
                background: '#f5efe6',
                boxShadow: isCenter ? '0 24px 52px rgba(23, 18, 14, 0.18)' : '0 12px 26px rgba(23, 18, 14, 0.08)',
                opacity,
                zIndex: 12 - abs,
                transform: `translate(-50%, 0) translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`,
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease, box-shadow 360ms ease',
                cursor: 'pointer',
              }}
            >
              <img
                src={saree.image}
                alt={saree.name}
                draggable={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
              {saree.discountPercent && (
                <span
                  className="tabular"
                  style={{
                    position: 'absolute',
                    top: '58px',
                    right: '28px',
                    padding: '4px 9px',
                    borderRadius: '6px',
                    background: 'var(--kumkum)',
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    boxShadow: '0 4px 12px rgba(110, 16, 32, 0.34)',
                  }}
                >
                  -{saree.discountPercent}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', marginTop: '-12px', position: 'relative', zIndex: 20 }}>
        <h3 style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--ink)' }}>
          {active.name}
        </h3>
        <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{active.weave}</div>
        <div className="tabular" style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '4px', marginBottom: '12px' }}>
          <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#cf9b3a' }}>{formatINR(active.price)}</span>
          {active.originalPrice && (
            <span style={{ fontSize: '0.86rem', color: '#9c948b', textDecoration: 'line-through' }}>
              {formatINR(active.originalPrice)}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button type="button" className="icon-circle-btn" onClick={() => step(-1)} aria-label="Previous bridal saree" style={{ width: '40px', height: '40px' }}>
            <ArrowLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() =>
              addToBag({
                id: active.id,
                name: active.name,
                subtitle: active.weave,
                price: active.price,
                image: active.image,
                discountPercent: active.discountPercent,
              })
            }
            style={{
              minWidth: '176px',
              minHeight: '46px',
              padding: '0 28px',
              borderRadius: '999px',
              border: 'none',
              background: 'var(--kumkum)',
              color: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: 700,
              boxShadow: '0 10px 26px rgba(110, 16, 32, 0.28)',
              cursor: 'pointer',
            }}
          >
            Add to cart
          </button>

          <button
            type="button"
            className={`icon-circle-btn ${wished ? 'is-active' : ''}`}
            aria-label={wished ? `Remove ${active.name} from wishlist` : `Save ${active.name} to wishlist`}
            onClick={() =>
              toggleWishlist({
                id: active.id,
                name: active.name,
                subtitle: active.weave,
                price: active.price,
                image: active.image,
              })
            }
            style={{ width: '40px', height: '40px' }}
          >
            <HeartIcon size={15} filled={wished} />
          </button>

          <button type="button" className="icon-circle-btn" onClick={() => step(1)} aria-label="Next bridal saree" style={{ width: '40px', height: '40px' }}>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};
