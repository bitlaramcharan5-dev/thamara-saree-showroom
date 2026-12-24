import React, { useMemo, useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { ALL_SAREES, type CatalogSaree } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowLeft, ArrowRight, HeartIcon, PlusIcon } from './Icons';

const KINDS: Array<'All' | CatalogSaree['kind']> = [
  'All',
  'Kanjivaram',
  'Banarasi & Paithani',
  'Bridal',
  'Soft Silk',
  'Georgette',
  'Cotton',
];
const COLORS: Array<'All' | CatalogSaree['colorFamily']> = [
  'All',
  'Red',
  'Gold & Yellow',
  'Pink',
  'Blue',
  'Teal',
  'Green',
  'Ivory',
];
const PRICES: Array<'All' | CatalogSaree['priceBand']> = [
  'All',
  'Under ₹15k',
  '₹15k – ₹30k',
  'Above ₹30k',
];

export const ForeverSaree: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [kind, setKind] = useState<'All' | CatalogSaree['kind']>('All');
  const [color, setColor] = useState<'All' | CatalogSaree['colorFamily']>('All');
  const [priceBand, setPriceBand] = useState<'All' | CatalogSaree['priceBand']>('All');
  const [position, setPosition] = useState(1);
  const dragRef = useRef<{ x: number; start: number } | null>(null);

  const matches = useMemo(
    () =>
      ALL_SAREES.filter(
        (s) =>
          (kind === 'All' || s.kind === kind) &&
          (color === 'All' || s.colorFamily === color) &&
          (priceBand === 'All' || s.priceBand === priceBand),
      ),
    [kind, color, priceBand],
  );

  // Disable filter choices that would produce zero results (Prompt 10)
  const isKindAvailable = (k: 'All' | CatalogSaree['kind']) =>
    k === 'All' ||
    ALL_SAREES.some(
      (s) => s.kind === k && (color === 'All' || s.colorFamily === color) && (priceBand === 'All' || s.priceBand === priceBand),
    );
  const isColorAvailable = (c: 'All' | CatalogSaree['colorFamily']) =>
    c === 'All' ||
    ALL_SAREES.some(
      (s) => s.colorFamily === c && (kind === 'All' || s.kind === kind) && (priceBand === 'All' || s.priceBand === priceBand),
    );
  const isPriceAvailable = (p: 'All' | CatalogSaree['priceBand']) =>
    p === 'All' ||
    ALL_SAREES.some(
      (s) => s.priceBand === p && (kind === 'All' || s.kind === kind) && (color === 'All' || s.colorFamily === color),
    );

  const safePos = matches.length > 0 ? ((position % matches.length) + matches.length) % matches.length : 0;

  const step = (delta: number) => {
    if (matches.length === 0) return;
    setPosition((p) => p + delta);
  };

  return (
    <section
      id="all-sarees"
      className="room room--light"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
      style={{
        paddingTop: 'clamp(42px, 6vh, 72px)',
        justifyContent: 'space-between',
      }}
    >
      <div
        className="forever__header"
        style={{
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: '0 clamp(20px, 4.5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <p className="eyebrow">All {ALL_SAREES.length} sarees · Showing {matches.length}</p>
            <h2 className="section-heading">
              Find your <span className="shine-text--warm">forever saree.</span>
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="icon-circle-btn" onClick={() => step(-1)} aria-label="Previous saree card">
              <ArrowLeft size={15} />
            </button>
            <button type="button" className="icon-circle-btn" onClick={() => step(1)} aria-label="Next saree card">
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div
          className="forever__filters"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div className="forever__pills" role="group" aria-label="Filter by weave" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {KINDS.map((k) => {
              const active = kind === k;
              const enabled = isKindAvailable(k);
              return (
                <button
                  key={k}
                  type="button"
                  disabled={!enabled}
                  onClick={() => {
                    setKind(k);
                    setPosition(0);
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    border: active ? '1px solid var(--kumkum)' : '1px solid transparent',
                    background: active ? 'var(--kumkum)' : 'transparent',
                    color: active ? '#ffffff' : enabled ? 'var(--ink)' : 'var(--muted)',
                    opacity: enabled ? 1 : 0.36,
                    fontSize: '0.84rem',
                    fontWeight: active ? 700 : 600,
                    whiteSpace: 'nowrap',
                    cursor: enabled ? 'pointer' : 'not-allowed',
                    transition: 'background-color 180ms ease, color 180ms ease',
                  }}
                >
                  {k}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <select
              aria-label="Filter by colour"
              value={color}
              onChange={(e) => {
                setColor(e.target.value as 'All' | CatalogSaree['colorFamily']);
                setPosition(0);
              }}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                border: '1px solid var(--border-hair)',
                background: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {COLORS.map((c) => (
                <option key={c} value={c} disabled={!isColorAvailable(c)}>
                  {c === 'All' ? 'Colour' : c}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by price"
              value={priceBand}
              onChange={(e) => {
                setPriceBand(e.target.value as 'All' | CatalogSaree['priceBand']);
                setPosition(0);
              }}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                border: '1px solid var(--border-hair)',
                background: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {PRICES.map((p) => (
                <option key={p} value={p} disabled={!isPriceAvailable(p)}>
                  {p === 'All' ? 'Price' : p}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Endless Wheel Arc (Pseudocode 13): cards stand on the rim of a giant circle */}
      <div
        className="forever__wheel"
        onPointerDown={(e) => {
          dragRef.current = { x: e.clientX, start: position };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current || matches.length === 0) return;
          const dx = e.clientX - dragRef.current.x;
          if (Math.abs(dx) > 5) {
            setPosition(dragRef.current.start - dx / 280);
          }
        }}
        onPointerUp={() => {
          dragRef.current = null;
          setPosition((p) => Math.round(p));
        }}
        onPointerLeave={() => {
          dragRef.current = null;
        }}
        style={{
          position: 'relative',
          height: 'clamp(420px, 64dvh, 560px)',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          touchAction: 'pan-y',
          userSelect: 'none',
          cursor: 'grab',
        }}
      >
        {matches.map((saree, idx) => {
          const n = matches.length;
          let dist = idx - safePos;
          if (n > 2) {
            if (dist > n / 2) dist -= n;
            if (dist < -n / 2) dist += n;
          }
          const absD = Math.abs(dist);
          if (absD > 3.2) return null;

          const x = dist * 345;
          const drop = absD * absD * 24;
          const tilt = dist * 6.5;
          const isCenter = absD < 0.45;
          const wishlisted = isWishlisted(saree.id);

          return (
            <article
              key={saree.id}
              className="forever-card"
              onClick={() => !isCenter && setPosition(position + Math.round(dist))}
              style={{
                position: 'absolute',
                width: 'clamp(260px, 23vw, 320px)',
                height: 'clamp(345px, 47dvh, 415px)',
                transform: `translate3d(${x}px, ${drop + 26}px, 0) rotate(${tilt}deg) scale(${isCenter ? 1.03 : 0.94})`,
                zIndex: Math.round(12 - absD * 2),
                transition: dragRef.current ? 'none' : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                cursor: isCenter ? 'default' : 'pointer',
              }}
            >
              {/* Colored silk rounded card with mandala pattern */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '22px',
                  overflow: 'hidden',
                  background: `linear-gradient(160deg, ${saree.cardBg} 0%, ${saree.cardFooterBg} 100%)`,
                  boxShadow: isCenter
                    ? '0 26px 56px rgba(21,17,13,0.22)'
                    : '0 14px 32px rgba(21,17,13,0.12)',
                }}
              >
                {/* Rotating mandala halo behind the woman */}
                <svg
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '-22px',
                    left: '50%',
                    width: '122%',
                    height: 'auto',
                    opacity: 0.45,
                    color: saree.mandalaColor,
                    transform: `translateX(-50%) rotate(${isCenter ? 28 : 0}deg)`,
                    transition: 'transform 1200ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <circle cx="120" cy="120" r="102" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 6" />
                  <circle cx="120" cy="120" r="82" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="10 6" />
                  <circle cx="120" cy="120" r="62" fill="none" stroke="currentColor" strokeWidth="2" />
                  {Array.from({ length: 16 }).map((_, k) => (
                    <ellipse
                      key={k}
                      cx="120"
                      cy="38"
                      rx="6"
                      ry="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      transform={`rotate(${k * 22.5} 120 120)`}
                    />
                  ))}
                </svg>

                {/* Zari temple border band above card footer */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: '76px',
                    height: '26px',
                    background:
                      'repeating-linear-gradient(90deg, #f2ce74 0 4px, transparent 4px 10px), linear-gradient(180deg, transparent, rgba(226,182,92,0.55))',
                    borderTop: '2px solid #f4d586',
                    borderBottom: '2px solid #c99636',
                  }}
                />

                {/* Card footer */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: '76px',
                    background: saree.cardFooterBg,
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    zIndex: 5,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        color: '#ffffff',
                        fontSize: '0.96rem',
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {saree.name}
                    </div>
                    <div className="tabular" style={{ color: '#f3d485', fontSize: '0.86rem', fontWeight: 700, marginTop: '2px' }}>
                      {formatINR(saree.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${saree.name} to bag`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBag({
                        id: saree.id,
                        name: saree.name,
                        subtitle: `${saree.kind} · ${saree.colorFamily}`,
                        price: saree.price,
                        image: saree.portrait,
                      });
                    }}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.45)',
                      background: isCenter ? '#f3d280' : 'rgba(255,255,255,0.14)',
                      color: isCenter ? '#1c1208' : '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <PlusIcon size={15} />
                  </button>
                </div>
              </div>

              {/* Model standing TALLER than her card, stepping out the top! */}
              <img
                src={saree.portrait}
                alt={saree.name}
                draggable={false}
                style={{
                  position: 'absolute',
                  bottom: '76px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  height: '95%',
                  width: 'auto',
                  maxWidth: '94%',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                  zIndex: 3,
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 14px 24px rgba(10,6,4,0.28))',
                }}
              />

              {/* Wishlist quick button */}
              <button
                type="button"
                aria-label={wishlisted ? `Remove ${saree.name} from wishlist` : `Save ${saree.name} to wishlist`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist({
                    id: saree.id,
                    name: saree.name,
                    subtitle: saree.kind,
                    price: saree.price,
                    image: saree.portrait,
                  });
                }}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 6,
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  border: '1px solid rgba(21,17,13,0.1)',
                  background: 'rgba(255,255,255,0.92)',
                  color: wishlisted ? 'var(--kumkum)' : 'var(--ink)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <HeartIcon size={15} filled={wishlisted} />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
