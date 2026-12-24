import React, { useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { PICK_SILKS, type PickSilkCard } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ChevronLeft, ChevronRight, HeartIcon, PlusIcon } from './Icons';

interface TiltCardProps {
  card: PickSilkCard;
  relOffset: number;
  onFocus: () => void;
}

const SilkTiltCard: React.FC<TiltCardProps> = ({ card, relOffset, onFocus }) => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });
  const wished = isWishlisted(card.id);

  const abs = Math.abs(relOffset);
  const baseRotate = relOffset * 4.4;
  const arcY = abs * abs * 13;
  const baseX = relOffset * 288;
  const opacity = abs > 3 ? 0 : 1 - abs * 0.08;
  const zIndex = 20 - abs;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt((prev) => ({ ...prev, rx: -ny * 11, ry: nx * 13 }));
  };

  return (
    <div
      className="pick-card"
      onClick={onFocus}
      onPointerMove={handleMove}
      onPointerDown={() => setTilt((prev) => ({ ...prev, pressed: true }))}
      onPointerUp={() => setTilt((prev) => ({ ...prev, pressed: false }))}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, pressed: false })}
      style={{
        position: 'absolute',
        left: '50%',
        top: '28px',
        width: '266px',
        height: '412px',
        borderRadius: '22px',
        background: card.cardBg,
        boxShadow:
          abs === 0
            ? '0 26px 56px rgba(23, 18, 14, 0.22)'
            : '0 16px 38px rgba(23, 18, 14, 0.14)',
        overflow: 'hidden',
        opacity,
        zIndex,
        pointerEvents: abs > 3 ? 'none' : 'auto',
        cursor: 'pointer',
        userSelect: 'none',
        transform: `translate(-50%, 0) translate3d(${baseX}px, ${arcY}px, 0) perspective(900px) rotate(${baseRotate}deg) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.pressed ? 0.965 : abs === 0 ? 1.02 : 0.96})`,
        transition: tilt.pressed
          ? 'transform 90ms ease-out'
          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, box-shadow 300ms ease',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20px',
          left: '14px',
          right: '14px',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '4.15rem',
          lineHeight: 0.84,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          color: card.titleColor,
          opacity: 0.96,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <div>{card.line1}</div>
        <div>{card.line2}</div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '18px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '130px',
          height: '22px',
          borderRadius: '999px',
          background: 'radial-gradient(ellipse at center, rgba(16,8,4,0.38) 0%, rgba(16,8,4,0) 72%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <img
        src={card.portrait}
        alt={card.title}
        draggable={false}
        style={{
          position: 'absolute',
          bottom: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          height: '332px',
          width: 'auto',
          objectFit: 'contain',
          objectPosition: 'bottom center',
          zIndex: 3,
          filter: 'drop-shadow(0 12px 24px rgba(15, 6, 4, 0.28))',
          pointerEvents: 'none',
        }}
      />

      <button
        type="button"
        aria-label={wished ? `Remove ${card.title} from wishlist` : `Save ${card.title} to wishlist`}
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist({
            id: card.id,
            name: card.title,
            subtitle: card.subtitle,
            price: card.price,
            image: card.portrait,
          });
        }}
        style={{
          position: 'absolute',
          top: '14px',
          right: '14px',
          zIndex: 5,
          width: '36px',
          height: '36px',
          borderRadius: '999px',
          border: 'none',
          background: '#ffffff',
          color: wished ? '#6e1020' : '#1b1613',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.16)',
        }}
      >
        <HeartIcon size={15} filled={wished} />
      </button>

      <div
        className="tabular"
        style={{
          position: 'absolute',
          bottom: '18px',
          left: '18px',
          zIndex: 5,
          fontSize: '0.96rem',
          fontWeight: 800,
          color: card.priceColor,
          textShadow: card.priceColor === '#ffffff' ? '0 1px 8px rgba(0,0,0,0.45)' : 'none',
        }}
      >
        {formatINR(card.price)}
      </div>

      <button
        type="button"
        aria-label={`Add ${card.title} to bag`}
        onClick={(e) => {
          e.stopPropagation();
          addToBag({
            id: card.id,
            name: card.title,
            subtitle: card.subtitle,
            price: card.price,
            image: card.portrait,
          });
        }}
        style={{
          position: 'absolute',
          bottom: '14px',
          right: '14px',
          zIndex: 5,
          width: '44px',
          height: '44px',
          borderRadius: '999px',
          border: '2px solid rgba(255,255,255,0.88)',
          background: '#17120e',
          color: '#ffffff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 22px rgba(0,0,0,0.28)',
          transition: 'transform 140ms ease',
        }}
      >
        <PlusIcon size={18} />
      </button>
    </div>
  );
};

export const PickASilk: React.FC = () => {
  const [centerIdx, setCenterIdx] = useState(3);
  const dragStart = useRef<number | null>(null);

  const step = (delta: number) => {
    setCenterIdx((i) => (i + delta + PICK_SILKS.length) % PICK_SILKS.length);
  };

  const getRelOffset = (idx: number) => {
    let diff = idx - centerIdx;
    const half = PICK_SILKS.length / 2;
    if (diff > half) diff -= PICK_SILKS.length;
    if (diff < -half) diff += PICK_SILKS.length;
    return diff;
  };

  return (
    <section
      id="pick-a-silk"
      className="noolam-section pick-silk"
      style={{
        paddingTop: 'clamp(56px, 6.5vw, 90px)',
        paddingBottom: 'clamp(58px, 6.5vw, 92px)',
        background: '#ffffff',
      }}
    >
      <div className="noolam-inner">
        <div
          className="pick-silk__header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          <h2 className="section-heading">
            Pick a <span className="accent-maroon">Silk</span>
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: '300px',
              textAlign: 'right',
              fontSize: '0.88rem',
              lineHeight: 1.5,
              color: 'var(--muted)',
            }}
          >
            Tilt a card, press it, poke the silk. Hit{' '}
            <span
              aria-hidden="true"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                borderRadius: '999px',
                background: '#17120e',
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: 800,
                verticalAlign: 'middle',
                marginInline: '2px',
              }}
            >
              +
            </span>{' '}
            to drop a saree into your bag.
          </p>
        </div>
      </div>

      <div
        className="pick-silk__stage"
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
          height: '510px',
          marginTop: '14px',
          overflow: 'hidden',
          touchAction: 'pan-y',
        }}
      >
        {PICK_SILKS.map((card, idx) => (
          <SilkTiltCard
            key={card.id}
            card={card}
            relOffset={getRelOffset(idx)}
            onFocus={() => setCenterIdx(idx)}
          />
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          marginTop: '4px',
        }}
      >
        <button type="button" className="icon-circle-btn" onClick={() => step(-1)} aria-label="Previous silk card">
          <ChevronLeft size={16} />
        </button>
        <span className="tabular" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)', minWidth: '170px', textAlign: 'center' }}>
          {centerIdx + 1} of {PICK_SILKS.length} · <strong style={{ color: 'var(--ink)' }}>{PICK_SILKS[centerIdx].title}</strong>
        </span>
        <button type="button" className="icon-circle-btn" onClick={() => step(1)} aria-label="Next silk card">
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};
