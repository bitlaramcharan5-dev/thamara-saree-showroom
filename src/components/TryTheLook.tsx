import React, { useRef, useState } from 'react';
import { BRAND, formatINR } from '../data/brand';
import { STYLED_LOOKS, type LookPiece } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowLeft, ArrowRight, BagIcon, HeartIcon, PieceArtwork, PlusIcon } from './Icons';

const SLOT_LABELS: Record<LookPiece['slot'], string> = {
  saree: 'SAREE',
  blouse: 'BLOUSE',
  choker: 'CHOKER',
  earrings: 'JHUMKAS',
  belt: 'OTTIYANAM',
  bangles: 'BANGLES',
};

export const TryTheLook: React.FC = () => {
  const { addToBag, addBundleToBag, toggleWishlist, isWishlisted } = useShop();
  const [activeIdx, setActiveIdx] = useState(7); // 8 of 8 / Ivory look centered
  const [focusedPiece, setFocusedPiece] = useState<LookPiece | null>(null);
  const dragStartRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number>(0);

  const look = STYLED_LOOKS[activeIdx];
  const rawTotal = look.pieces.reduce((s, p) => s + p.price, 0);
  const discountedTotal = Math.round(rawTotal * 0.9);
  const lookWishlisted = isWishlisted(look.id);

  const turn = (delta: number) => {
    setFocusedPiece(null);
    setActiveIdx((i) => (i + delta + STYLED_LOOKS.length) % STYLED_LOOKS.length);
  };

  const getShortOffset = (idx: number) => {
    const n = STYLED_LOOKS.length;
    let diff = idx - activeIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <section
      id="try-the-look"
      className="noolam-section try-look"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(44px, 5vw, 72px)',
        paddingBottom: 'clamp(44px, 5vw, 68px)',
        paddingLeft: 0,
        paddingRight: 0,
      }}
    >
      <div
        className="try-look__shell"
        style={{
          maxWidth: '1500px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(330px, 390px)',
          borderTop: '1px solid rgba(23,18,14,0.06)',
        }}
      >
        <div
          className="look__stage"
          onPointerDown={(e) => {
            dragStartRef.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartRef.current === null) return;
            const dx = e.clientX - dragStartRef.current;
            dragStartRef.current = null;
            if (Math.abs(dx) > 52) turn(dx < 0 ? 1 : -1);
          }}
          style={{
            position: 'relative',
            minHeight: '675px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '28px clamp(20px, 4vw, 56px) 18px',
            overflow: 'hidden',
            userSelect: 'none',
            touchAction: 'pan-y',
          }}
        >
          <div style={{ position: 'relative', zIndex: 10 }}>
            <p className="eyebrow">Styled head to toe</p>
            <h2 className="section-heading">
              Try the <span className="accent-maroon">Look.</span>
            </h2>
            <p style={{ margin: '10px 0 0', fontSize: '0.94rem', color: 'var(--muted)' }}>
              Eight looks, styled head to toe. Tap a look to see the pieces.
            </p>
          </div>

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}>
            {STYLED_LOOKS.map((item, idx) => {
              const offset = getShortOffset(idx);
              const absOff = Math.abs(offset);
              const isCenter = offset === 0;
              if (absOff > 3) return null;

              const tx = offset * 175 + (offset > 0 ? 52 : offset < 0 ? -52 : 0);
              const scale = isCenter
                ? focusedPiece
                  ? Math.min(1.42, focusedPiece.zoom.scale * 0.72)
                  : 1.02
                : Math.max(0.56, 0.84 - (absOff - 1) * 0.14);
              const blurPx = isCenter ? 0 : absOff === 1 ? 0.6 : absOff === 2 ? 3.2 : 5.5;
              const opacity = isCenter ? 1 : Math.max(0.28, 0.94 - (absOff - 1) * 0.28);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => !isCenter && turn(offset)}
                  aria-label={isCenter ? item.name : `View ${item.name}`}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '66px',
                    height: '65%',
                    width: 'auto',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: isCenter ? 'default' : 'pointer',
                    zIndex: 10 - absOff,
                    opacity,
                    transformOrigin: isCenter && focusedPiece ? `${focusedPiece.zoom.x}% ${focusedPiece.zoom.y}%` : 'bottom center',
                    transform: `translate3d(calc(-50% + ${tx}px), ${isCenter ? 0 : absOff * -22}px, 0) scale(${scale})`,
                    filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                    transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease, filter 380ms ease',
                  }}
                >
                  <img
                    src={item.portrait}
                    alt={item.name}
                    draggable={false}
                    style={{
                      height: '100%',
                      width: 'auto',
                      objectFit: 'contain',
                      objectPosition: 'bottom center',
                      filter: isCenter ? 'drop-shadow(0 18px 34px rgba(23,18,14,0.14))' : 'none',
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button type="button" className="icon-circle-btn" onClick={() => turn(-1)} aria-label="Previous look" style={{ width: '36px', height: '36px' }}>
                <ArrowLeft size={14} />
              </button>
              <div>
                <div style={{ width: '130px', height: '2px', background: 'rgba(23,18,14,0.12)', borderRadius: '999px', overflow: 'hidden', marginBottom: '6px' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${((activeIdx + 1) / STYLED_LOOKS.length) * 100}%`,
                      background: 'var(--kumkum)',
                      transition: 'width 320ms ease',
                    }}
                  />
                </div>
                <div className="tabular" style={{ fontSize: '0.76rem', color: 'var(--muted)', fontWeight: 600 }}>
                  {activeIdx + 1} of {STYLED_LOOKS.length} · <strong style={{ color: 'var(--ink)' }}>{look.name}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--muted)', letterSpacing: '0.02em' }}>• Scroll or drag</span>
              <button type="button" className="icon-circle-btn" onClick={() => turn(1)} aria-label="Next look" style={{ width: '36px', height: '36px' }}>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <aside
          className="look__sidebar"
          aria-label="In this look"
          style={{
            borderLeft: '1px solid rgba(23, 18, 14, 0.09)',
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                padding: '18px 22px 14px',
                borderBottom: '1px solid rgba(23,18,14,0.08)',
                fontSize: '0.86rem',
                fontWeight: 700,
                color: 'var(--ink)',
              }}
            >
              In this look
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {look.pieces.map((piece, idx) => {
                const wished = isWishlisted(piece.id);
                return (
                  <div
                    key={piece.id}
                    onMouseEnter={() => {
                      window.clearTimeout(leaveTimerRef.current);
                      setFocusedPiece(piece);
                    }}
                    onMouseLeave={() => {
                      window.clearTimeout(leaveTimerRef.current);
                      leaveTimerRef.current = window.setTimeout(() => setFocusedPiece(null), 140);
                    }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '56px 1fr auto',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '11px 22px',
                      borderBottom: '1px solid rgba(23,18,14,0.06)',
                      background: focusedPiece?.id === piece.id ? '#faf7f1' : '#ffffff',
                      transition: 'background-color 180ms ease',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '56px',
                        height: '56px',
                        borderRadius: '10px',
                        background: '#f7f3ec',
                        padding: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        className="tabular"
                        style={{
                          position: 'absolute',
                          top: '2px',
                          left: '5px',
                          fontSize: '0.58rem',
                          fontWeight: 700,
                          color: 'var(--muted)',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <PieceArtwork slot={piece.slot} image={piece.image} accentColor={look.accentColor} alt={piece.name} />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', color: '#8f8476', textTransform: 'uppercase' }}>
                        {BRAND.name} · {SLOT_LABELS[piece.slot]}
                      </div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.25, marginTop: '2px' }}>
                        {piece.name}
                      </div>
                      <div className="tabular" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#5c5349', marginTop: '2px' }}>
                        {formatINR(piece.price)}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        aria-label={wished ? `Remove ${piece.name} from wishlist` : `Save ${piece.name} to wishlist`}
                        onClick={() =>
                          toggleWishlist({
                            id: piece.id,
                            name: piece.name,
                            subtitle: `${look.name} · ${SLOT_LABELS[piece.slot]}`,
                            price: piece.price,
                            image: piece.image,
                          })
                        }
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '6px',
                          color: wished ? 'var(--kumkum)' : '#7f766c',
                          display: 'inline-flex',
                        }}
                      >
                        <HeartIcon size={14} filled={wished} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Add ${piece.name} to bag`}
                        onClick={() =>
                          addToBag({
                            id: piece.id,
                            name: piece.name,
                            subtitle: `${look.name} · ${SLOT_LABELS[piece.slot]}`,
                            price: piece.price,
                            image: piece.image,
                          })
                        }
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '6px',
                          color: '#2b221b',
                          display: 'inline-flex',
                        }}
                      >
                        <PlusIcon size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ padding: '16px 22px 22px', background: '#fcfbf8', borderTop: '1px solid rgba(23,18,14,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink)' }}>Complete the look</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Bundle all 6 pieces · save 10%</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="tabular" style={{ fontSize: '0.78rem', color: 'var(--muted)', textDecoration: 'line-through', marginRight: '6px' }}>
                  {formatINR(rawTotal)}
                </span>
                <span className="tabular" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink)' }}>
                  {formatINR(discountedTotal)}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                className="pill-btn"
                style={{ flex: 1 }}
                onClick={() =>
                  addBundleToBag(
                    look.pieces.map((p) => ({
                      id: p.id,
                      name: p.name,
                      subtitle: `${look.name} (${SLOT_LABELS[p.slot]})`,
                      price: p.price,
                      image: p.image,
                    })),
                    `${look.name} Full Look`,
                    10,
                  )
                }
              >
                <span>Add full look to bag</span>
                <span className="pill-btn__circle">
                  <BagIcon size={15} />
                </span>
              </button>
              <button
                type="button"
                className={`icon-circle-btn ${lookWishlisted ? 'is-active' : ''}`}
                aria-label={lookWishlisted ? `Remove ${look.name} from wishlist` : `Save ${look.name} to wishlist`}
                onClick={() =>
                  toggleWishlist({
                    id: look.id,
                    name: `${look.name} Full Look`,
                    subtitle: '6-piece styled bundle',
                    price: discountedTotal,
                    image: look.portrait,
                  })
                }
              >
                <HeartIcon size={16} filled={lookWishlisted} />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
