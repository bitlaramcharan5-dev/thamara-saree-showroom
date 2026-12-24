import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BRAND, formatINR } from '../data/brand';
import { HERO_SILKS } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowUpRight, ChevronLeft, ChevronRight, HeartIcon, PlusIcon } from './Icons';
import { SilkStageCanvas } from './SilkStageCanvas';

export const HeroSilk: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [wipe, setWipe] = useState(1);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.45 });
  const [interacted, setInteracted] = useState(false);

  const wipeRafRef = useRef<number>(0);
  const dragStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const currentSilk = HERO_SILKS[activeIdx];
  const prevSilk = HERO_SILKS[prevIdx];
  const wishlisted = isWishlisted(currentSilk.id);

  const goToSilk = useCallback(
    (nextIdx: number, manual = true) => {
      const normalized = ((nextIdx % HERO_SILKS.length) + HERO_SILKS.length) % HERO_SILKS.length;
      if (normalized === activeIdx) return;
      if (manual) setInteracted(true);
      setPrevIdx(activeIdx);
      setActiveIdx(normalized);
      setWipe(0);
      cancelAnimationFrame(wipeRafRef.current);

      const start = performance.now();
      const duration = 880;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setWipe(eased);
        if (p < 1) {
          wipeRafRef.current = requestAnimationFrame(tick);
        }
      };
      wipeRafRef.current = requestAnimationFrame(tick);
    },
    [activeIdx],
  );

  // Calmly cycle once through silks until the visitor interacts
  useEffect(() => {
    if (interacted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => {
      goToSilk(activeIdx + 1, false);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [activeIdx, interacted, goToSilk]);

  useEffect(() => {
    return () => cancelAnimationFrame(wipeRafRef.current);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 55) {
      goToSilk(activeIdx + (dx < 0 ? 1 : -1));
    }
  };

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const skewOffset = (pointer.x - 0.5) * 14;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="room hero"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{
        minHeight: '100dvh',
        position: 'relative',
        justifyContent: 'space-between',
        paddingTop: '82px',
        paddingBottom: 'calc(var(--ribbon-h) + 22px)',
        userSelect: 'none',
        touchAction: 'pan-y',
      }}
    >
      {/* Live WebGL Two-Thread Shot Silk Canvas */}
      <SilkStageCanvas
        current={{
          warp: currentSilk.warp,
          weft: currentSilk.weft,
          border: currentSilk.border,
          zari: currentSilk.zari,
        }}
        previous={{
          warp: prevSilk.warp,
          weft: prevSilk.weft,
          border: prevSilk.border,
          zari: prevSilk.zari,
        }}
        wipeProgress={wipe}
        pointerX={pointer.x}
        pointerY={pointer.y}
        variant="hero"
      />

      {/* Giant stitched gold headline bending gently with silk folds */}
      <div
        className="hero__content"
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '0 clamp(20px, 4vw, 56px)',
        }}
      >
        <div
          className="hero__headline-split"
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr minmax(220px, 28vw) 1fr',
            alignItems: 'center',
            pointerEvents: 'none',
            transform: `translate3d(${skewOffset}px, 0, 0)`,
            transition: 'transform 260ms ease-out',
          }}
        >
          <h1
            className="hero__headline-left"
            style={{
              margin: 0,
              fontSize: 'clamp(3.3rem, 7.6vw, 7.4rem)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.045em',
              background: 'repeating-linear-gradient(12deg, #f7df8a 0px, #d9a53b 3px, #fae8a8 6px, #be8a2b 9px)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 8px 18px rgba(18, 4, 12, 0.42))',
            }}
          >
            Silk
            <br />
            for the
          </h1>
          <div aria-hidden="true" />
          <div
            className="hero__headline-right"
            aria-hidden="true"
            style={{
              fontSize: 'clamp(3.3rem, 7.6vw, 7.4rem)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.045em',
              textAlign: 'left',
              background: 'repeating-linear-gradient(-10deg, #f8e296 0px, #cf9b34 3px, #fbe9ad 6px, #b88122 9px)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 8px 18px rgba(18, 4, 12, 0.42))',
            }}
          >
            woven
            <br />
            divine.
          </div>
        </div>

        {/* Center Cutout Portrait clipped across the exact same fold-wipe line */}
        <div
          className="hero__portrait-stage"
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '-18px',
            transform: 'translateX(-50%)',
            height: 'min(90dvh, 820px)',
            width: 'min(52vw, 540px)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {/* Old portrait exiting on the right side of the fold */}
          {wipe < 0.999 && (
            <img
              src={prevSilk.portrait}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                height: '100%',
                width: 'auto',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                clipPath: `inset(0 0 0 ${Math.max(0, Math.min(100, wipe * 100))}%)`,
                filter: 'drop-shadow(0 20px 38px rgba(14, 4, 10, 0.46))',
              }}
            />
          )}
          {/* New portrait revealed on the left side of the fold */}
          <img
            src={currentSilk.portrait}
            alt={`Model wearing ${currentSilk.name}`}
            style={{
              position: 'absolute',
              bottom: 0,
              height: '100%',
              width: 'auto',
              objectFit: 'contain',
              objectPosition: 'bottom center',
              clipPath: wipe < 0.999 ? `inset(0 ${Math.max(0, 100 - wipe * 100)}% 0 0)` : 'none',
              filter: 'drop-shadow(0 22px 44px rgba(14, 4, 10, 0.5))',
            }}
          />
        </div>

        {/* Bottom Controls Bar */}
        <div
          className="hero__bottom-bar"
          style={{
            position: 'relative',
            zIndex: 6,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          {/* Left: Eyebrow + Primary CTAs */}
          <div className="hero__left-info" style={{ maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p
              className="hero__copy"
              style={{
                margin: 0,
                color: 'rgba(255, 248, 236, 0.94)',
                fontSize: '0.96rem',
                fontWeight: 500,
                lineHeight: 1.5,
                textShadow: '0 2px 10px rgba(0,0,0,0.38)',
              }}
            >
              {BRAND.heroEyebrow}
            </p>
            <div className="hero__ctas" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="pill-btn"
                onClick={() => scrollTo('#try-the-look')}
              >
                <span>Try the look</span>
                <span className="pill-btn__circle">
                  <ArrowUpRight size={14} />
                </span>
              </button>
              <button
                type="button"
                className="pill-btn pill-btn--light"
                onClick={() => scrollTo('#the-rack')}
              >
                <span>Browse the rack</span>
                <span className="pill-btn__circle">
                  <ArrowUpRight size={14} />
                </span>
              </button>
            </div>
          </div>

          {/* Right: 8 Swatches + Active Silk Name/Price + Wishlist/Bag */}
          <div
            className="hero__right-info"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '12px',
              textAlign: 'right',
            }}
          >
            {/* Swatches Dock */}
            <div
              className="hero__swatches-dock"
              role="group"
              aria-label="Choose hero silk"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <button
                type="button"
                className="hero__swatch-arrow"
                onClick={() => goToSilk(activeIdx - 1)}
                aria-label="Previous silk"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff4df',
                  padding: '6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <ChevronLeft size={16} />
              </button>

              {HERO_SILKS.map((silk, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={silk.id}
                    type="button"
                    className="hero__swatch"
                    onClick={() => goToSilk(idx)}
                    aria-label={`${silk.name} (${formatINR(silk.price)})`}
                    aria-pressed={selected}
                    style={{
                      width: selected ? '46px' : '38px',
                      height: selected ? '46px' : '38px',
                      borderRadius: '10px',
                      background: silk.swatchHex,
                      border: selected ? '2px solid #ffffff' : '1.5px solid rgba(255,255,255,0.45)',
                      boxShadow: selected ? '0 0 0 2px #e2b65c, 0 8px 20px rgba(0,0,0,0.35)' : '0 4px 12px rgba(0,0,0,0.28)',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'width 200ms ease, height 200ms ease, transform 160ms ease',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: '5px',
                        height: '2px',
                        background: 'rgba(242, 206, 114, 0.9)',
                      }}
                    />
                  </button>
                );
              })}

              <button
                type="button"
                className="hero__swatch-arrow"
                onClick={() => goToSilk(activeIdx + 1)}
                aria-label="Next silk"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff4df',
                  padding: '6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.45rem, 2.5vw, 2.15rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  textShadow: '0 2px 14px rgba(0,0,0,0.35)',
                }}
              >
                {currentSilk.name}
              </h2>
              <p
                className="tabular"
                style={{
                  margin: '3px 0 0',
                  fontSize: '0.9rem',
                  color: 'rgba(255, 245, 228, 0.92)',
                  textShadow: '0 1px 8px rgba(0,0,0,0.3)',
                }}
              >
                {currentSilk.subtitle} &nbsp; <strong>{formatINR(currentSilk.price)}</strong>
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className={`icon-circle-btn ${wishlisted ? 'is-active' : ''}`}
                aria-label={wishlisted ? `Remove ${currentSilk.name} from wishlist` : `Save ${currentSilk.name} to wishlist`}
                onClick={() =>
                  toggleWishlist({
                    id: currentSilk.id,
                    name: currentSilk.name,
                    subtitle: currentSilk.subtitle,
                    price: currentSilk.price,
                    image: currentSilk.portrait,
                  })
                }
              >
                <HeartIcon size={16} filled={wishlisted} />
              </button>
              <button
                type="button"
                className="pill-btn pill-btn--light"
                onClick={() =>
                  addToBag({
                    id: currentSilk.id,
                    name: currentSilk.name,
                    subtitle: currentSilk.subtitle,
                    price: currentSilk.price,
                    image: currentSilk.portrait,
                  })
                }
              >
                <span>Add to bag</span>
                <span className="pill-btn__circle">
                  <PlusIcon size={14} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
