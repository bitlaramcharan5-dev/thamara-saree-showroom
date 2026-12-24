import React, { useState, useRef } from 'react';
import { formatINR } from '../data/brand';
import { STYLED_LOOKS, type LookPiece } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ChevronLeft, ChevronRight, HeartIcon, PieceArtwork, PlusIcon } from './Icons';

export const TryTheLook: React.FC = () => {
  const { addToBag, addBundleToBag, toggleWishlist, isWishlisted } = useShop();
  const [activeIdx, setActiveIdx] = useState(3); // Turquoise Tide default
  const [focusedPiece, setFocusedPiece] = useState<LookPiece | null>(null);
  const leaveTimerRef = useRef<number>(0);

  const look = STYLED_LOOKS[activeIdx];
  const rawTotal = look.pieces.reduce((s, p) => s + p.price, 0);
  const discountedTotal = Math.round(rawTotal * 0.9);
  const wishlisted = isWishlisted(look.id);

  const turn = (delta: number) => {
    setFocusedPiece(null);
    setActiveIdx((i) => (i + delta + STYLED_LOOKS.length) % STYLED_LOOKS.length);
  };

  const handlePieceEnter = (piece: LookPiece) => {
    window.clearTimeout(leaveTimerRef.current);
    setFocusedPiece(piece);
  };

  const handlePieceLeave = () => {
    window.clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = window.setTimeout(() => setFocusedPiece(null), 160);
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
      className="room room--light"
      style={{
        paddingTop: 'clamp(40px, 6vh, 66px)',
        background: '#ffffff',
      }}
    >
      <div
        className="look__grid"
        style={{
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 56px)',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.32fr) minmax(320px, 0.92fr)',
          gap: 'clamp(20px, 3vw, 48px)',
          alignItems: 'center',
          flex: 1,
        }}
      >
        {/* Left: Line-up of 8 women with depth blur + smooth piece zoom (Pseudocode 10 & 11) */}
        <div
          className="look__stage"
          style={{
            position: 'relative',
            height: 'clamp(440px, 74dvh, 720px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minWidth: 0,
          }}
        >
          <div className="look__heading-wrap" style={{ position: 'relative', zIndex: 10 }}>
            <p className="eyebrow">Styled head to toe</p>
            <h2 className="section-heading">
              Try the <span className="shine-text">Look.</span>
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: '0.92rem', color: 'var(--muted)' }}>
              Hold a piece to see how she wears it.
            </p>
          </div>

          <div
            className="look__models-box"
            style={{
              position: 'absolute',
              inset: '0',
              overflow: 'hidden',
              pointerEvents: 'auto',
            }}
          >
            {STYLED_LOOKS.map((item, idx) => {
              const offset = getShortOffset(idx);
              const absOff = Math.abs(offset);
              const isCenter = offset === 0;
              if (absOff > 3) return null;

              const tx = offset * 170 + (offset > 0 ? 48 : offset < 0 ? -48 : 0);
              const scale = isCenter
                ? focusedPiece
                  ? focusedPiece.zoom.scale
                  : 1
                : Math.max(0.45, 0.74 - (absOff - 1) * 0.16);
              const blurPx = isCenter ? 0 : absOff === 1 ? 0.6 : absOff === 2 ? 3.5 : 6;
              const opacity = focusedPiece && !isCenter ? 0 : isCenter ? 1 : Math.max(0.22, 0.92 - (absOff - 1) * 0.34);

              const originX = isCenter && focusedPiece ? `${focusedPiece.zoom.x}%` : '50%';
              const originY = isCenter && focusedPiece ? `${focusedPiece.zoom.y}%` : 'bottom';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => !isCenter && turn(offset)}
                  aria-label={isCenter ? item.name : `View ${item.name}`}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '64px',
                    height: '72%',
                    width: 'auto',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: isCenter ? 'default' : 'pointer',
                    zIndex: 10 - absOff,
                    opacity,
                    transformOrigin: `${originX} ${originY}`,
                    transform: `translate3d(calc(-50% + ${focusedPiece && isCenter ? 0 : tx}px), ${focusedPiece && isCenter ? '16px' : `${absOff * -24}px`}, 0) scale(${scale})`,
                    filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                    transition:
                      'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease, transform-origin 420ms ease',
                  }}
                >
                  <img
                    src={item.portrait}
                    alt={item.name}
                    style={{
                      height: '100%',
                      width: 'auto',
                      objectFit: 'contain',
                      objectPosition: 'bottom center',
                      filter: isCenter ? 'drop-shadow(0 18px 34px rgba(21,17,13,0.16))' : 'none',
                    }}
                  />
                </button>
              );
            })}

            {/* Subtle studio floor reflection */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: '38px',
                height: '36px',
                background: 'radial-gradient(ellipse at center, rgba(21,17,13,0.08) 0%, transparent 72%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Line-up controls */}
          <div
            className="look__nav-row"
            style={{
              position: 'relative',
              zIndex: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '18px',
              paddingBottom: '6px',
            }}
          >
            <button type="button" className="icon-circle-btn" onClick={() => turn(-1)} aria-label="Previous look">
              <ChevronLeft size={16} />
            </button>
            <div
              style={{
                minWidth: '150px',
                textAlign: 'center',
                background: 'rgba(255,255,255,0.86)',
                padding: '6px 14px',
                borderRadius: '999px',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '-0.02em' }}>{look.name}</div>
              <div className="tabular" style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                {activeIdx + 1} of {STYLED_LOOKS.length}
              </div>
            </div>
            <button type="button" className="icon-circle-btn" onClick={() => turn(1)} aria-label="Next look">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Right: 6 clean unboxed styling pieces on white */}
        <div
          className="look__panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            className="look__pieces-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: '18px 16px',
              alignItems: 'end',
            }}
          >
            {look.pieces.map((piece) => {
              const span =
                piece.slot === 'saree' || piece.slot === 'blouse'
                  ? 3
                  : piece.slot === 'belt'
                    ? 6
                    : 2;
              const isDimmed = focusedPiece !== null && focusedPiece.id !== piece.id;
              const isFocused = focusedPiece?.id === piece.id;

              return (
                <div
                  key={piece.id}
                  className="look-piece"
                  onMouseEnter={() => handlePieceEnter(piece)}
                  onMouseLeave={handlePieceLeave}
                  onPointerDown={() => handlePieceEnter(piece)}
                  onPointerUp={handlePieceLeave}
                  style={{
                    gridColumn: `span ${span}`,
                    opacity: isDimmed ? 0.28 : 1,
                    transform: isFocused ? 'translateY(-3px) scale(1.02)' : 'none',
                    transition: 'opacity 260ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      height: piece.slot === 'saree' || piece.slot === 'blouse' ? '136px' : piece.slot === 'belt' ? '82px' : '110px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '8px',
                    }}
                  >
                    <PieceArtwork slot={piece.slot} image={piece.image} accentColor={look.accentColor} alt={piece.name} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.25, color: 'var(--ink)' }}>
                        {piece.name}
                      </div>
                      <div className="tabular" style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '2px' }}>
                        {formatINR(piece.price)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-circle-btn"
                      aria-label={`Add ${piece.name} to bag`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToBag({
                          id: piece.id,
                          name: piece.name,
                          subtitle: look.name,
                          price: piece.price,
                          image: piece.image,
                        });
                      }}
                      style={{ width: '32px', height: '32px' }}
                    >
                      <PlusIcon size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bundle Total & Add full look CTA */}
          <div
            className="look__bundle-bar"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-hair)',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span className="tabular" style={{ fontSize: '1.55rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
                  {formatINR(discountedTotal)}
                </span>
                <span className="tabular" style={{ fontSize: '0.92rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
                  {formatINR(rawTotal)}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Six pieces, 10% less</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="pill-btn"
                onClick={() =>
                  addBundleToBag(
                    look.pieces.map((p) => ({
                      id: p.id,
                      name: p.name,
                      subtitle: `${look.name} (${p.slot})`,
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
                  <PlusIcon size={14} />
                </span>
              </button>
              <button
                type="button"
                className={`icon-circle-btn ${wishlisted ? 'is-active' : ''}`}
                aria-label={wishlisted ? `Remove ${look.name} from wishlist` : `Save ${look.name} to wishlist`}
                onClick={() =>
                  toggleWishlist({
                    id: look.id,
                    name: `${look.name} Full Look`,
                    subtitle: '6-piece styled set',
                    price: discountedTotal,
                    image: look.portrait,
                  })
                }
              >
                <HeartIcon size={16} filled={wishlisted} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
