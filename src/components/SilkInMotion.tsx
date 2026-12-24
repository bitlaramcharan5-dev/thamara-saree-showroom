import React, { useEffect, useState } from 'react';
import { formatINR } from '../data/brand';
import { REEL_ITEMS } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ChevronLeft, ChevronRight, CloseIcon, PauseIcon, PlayIcon, PlusIcon } from './Icons';

export const SilkInMotion: React.FC = () => {
  const { addToBag } = useShop();
  const [activeIdx, setActiveIdx] = useState(1); // Marina Morning centered
  const [autoPlay, setAutoPlay] = useState(true);
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyPaused, setStoryPaused] = useState(false);

  const count = REEL_ITEMS.length;

  useEffect(() => {
    if (!autoPlay || storyOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % count);
    }, 4400);
    return () => window.clearInterval(t);
  }, [autoPlay, storyOpen, count]);

  useEffect(() => {
    if (!storyOpen || storyPaused) return;
    setStoryProgress(0);
    const start = performance.now();
    const duration = 5200;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setStoryProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setActiveIdx((i) => (i + 1) % count);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [storyOpen, storyPaused, activeIdx, count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!storyOpen) return;
      if (e.key === 'Escape') setStoryOpen(false);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % count);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [storyOpen, count]);

  const activeReel = REEL_ITEMS[activeIdx];

  return (
    <section
      id="reels"
      className="room room--light"
      style={{
        paddingTop: 'clamp(42px, 6vh, 72px)',
        justifyContent: 'space-between',
      }}
    >
      <div
        className="reels__header"
        style={{
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: '0 clamp(20px, 4.5vw, 64px)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <div>
          <p className="eyebrow">The Muse Reels</p>
          <h2 className="section-heading">
            Silk, <span className="shine-text--warm">in motion.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
          <p
            className="reels__sub"
            style={{ margin: 0, maxWidth: '340px', textAlign: 'right', fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.5 }}
          >
            Five drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch full screen.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setActiveIdx((i) => (i - 1 + count) % count)}
              aria-label="Previous reel"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setAutoPlay((a) => !a)}
              aria-label={autoPlay ? 'Pause reel drift' : 'Play reel drift'}
              style={{ background: '#15110d', color: '#ffffff', borderColor: '#15110d' }}
            >
              {autoPlay ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setActiveIdx((i) => (i + 1) % count)}
              aria-label="Next reel"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Tilted strip of upright reels (Pseudocode 15) */}
      <div
        className="reels__strip"
        style={{
          position: 'relative',
          height: 'clamp(420px, 64dvh, 560px)',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          perspective: '1300px',
        }}
      >
        {REEL_ITEMS.map((reel, idx) => {
          let offset = idx - activeIdx;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const absOff = Math.abs(offset);
          const isCenter = offset === 0;

          return (
            <button
              key={reel.id}
              type="button"
              className="reel-card"
              onClick={() => {
                if (isCenter) {
                  setStoryOpen(true);
                  setStoryPaused(false);
                } else {
                  setActiveIdx(idx);
                }
              }}
              aria-label={isCenter ? `Open ${reel.title} story` : `Focus ${reel.title}`}
              style={{
                position: 'absolute',
                width: 'clamp(220px, 19.5vw, 286px)',
                height: 'clamp(360px, 53dvh, 470px)',
                borderRadius: '20px',
                border: 'none',
                padding: 0,
                overflow: 'hidden',
                background: '#1b1411',
                boxShadow: isCenter ? '0 32px 64px rgba(21,17,13,0.34)' : '0 18px 36px rgba(21,17,13,0.18)',
                transform: `translate3d(calc(${offset} * var(--reel-step, 290px)), ${absOff * 16}px, ${-absOff * 110}px) rotateY(${-offset * 14}deg) scale(${isCenter ? 1.06 : Math.max(0.76, 0.94 - absOff * 0.08)})`,
                opacity: absOff > 2 ? 0.35 : 1,
                zIndex: 10 - absOff,
                transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease, box-shadow 400ms ease',
                cursor: 'pointer',
              }}
            >
              <img
                src={reel.image}
                alt={reel.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  animation: isCenter && autoPlay ? 'reelDrift 11s ease-in-out infinite alternate' : 'none',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,10,8,0.42) 0%, transparent 28%, rgba(15,10,8,0.82) 100%)',
                }}
              />

              {/* Top Reel pill & duration */}
              <div
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  right: '14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#fff6e6',
                }}
              >
                <span style={{ padding: '4px 10px', borderRadius: '999px', background: 'rgba(15,10,8,0.52)', backdropFilter: 'blur(6px)' }}>
                  ● {reel.code}
                </span>
                <span className="tabular" style={{ padding: '4px 8px', borderRadius: '999px', background: 'rgba(15,10,8,0.52)' }}>
                  {reel.duration}
                </span>
              </div>

              {/* Center Play disc */}
              {isCenter && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '62px',
                    height: '62px',
                    borderRadius: '999px',
                    background: 'rgba(255, 250, 240, 0.92)',
                    color: '#18110c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.34)',
                  }}
                >
                  <PlayIcon size={20} />
                </div>
              )}

              {/* Bottom caption */}
              <div
                style={{
                  position: 'absolute',
                  left: '16px',
                  right: '16px',
                  bottom: '16px',
                  textAlign: 'left',
                  color: '#faf5eb',
                }}
              >
                <div style={{ fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--gold-light)' }}>
                  {reel.kind}
                </div>
                <div style={{ fontSize: '1.22rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '2px' }}>
                  {reel.title}
                </div>
                <div style={{ fontSize: '0.78rem', opacity: 0.84, marginTop: '2px' }}>{reel.location}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-Screen Stories Viewer */}
      {storyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeReel.title} reel`}
          onPointerDown={() => setStoryPaused(true)}
          onPointerUp={() => setStoryPaused(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 85,
            background: 'rgba(10, 6, 4, 0.94)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(440px, 100%)',
              height: 'min(88dvh, 780px)',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#16100d',
              boxShadow: '0 32px 90px rgba(0,0,0,0.65)',
            }}
          >
            <img
              src={activeReel.image}
              alt={activeReel.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                animation: storyPaused ? 'none' : 'reelDrift 6s ease-in-out infinite alternate',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.58) 0%, transparent 24%, rgba(0,0,0,0.82) 100%)',
              }}
            />

            {/* Story progress bars */}
            <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', display: 'flex', gap: '4px', zIndex: 5 }}>
              {REEL_ITEMS.map((r, idx) => (
                <div key={r.id} style={{ flex: 1, height: '3px', borderRadius: '999px', background: 'rgba(255,255,255,0.28)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      background: '#f3d280',
                      width: idx < activeIdx ? '100%' : idx === activeIdx ? `${storyProgress * 100}%` : '0%',
                    }}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Close reel"
              onClick={(e) => {
                e.stopPropagation();
                setStoryOpen(false);
              }}
              style={{
                position: 'absolute',
                top: '28px',
                right: '14px',
                zIndex: 6,
                width: '38px',
                height: '38px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.28)',
                background: 'rgba(0,0,0,0.45)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CloseIcon size={16} />
            </button>

            {/* Tap left/right navigation zones */}
            <button
              type="button"
              aria-label="Previous story"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((i) => (i - 1 + count) % count);
              }}
              style={{ position: 'absolute', inset: '72px 62% 110px 0', background: 'none', border: 'none', zIndex: 4 }}
            />
            <button
              type="button"
              aria-label="Next story"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((i) => (i + 1) % count);
              }}
              style={{ position: 'absolute', inset: '72px 0 110px 62%', background: 'none', border: 'none', zIndex: 4 }}
            />

            {/* Shop the reel CTA */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'absolute',
                left: '18px',
                right: '18px',
                bottom: '22px',
                zIndex: 6,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '12px',
                color: '#fffaf0',
              }}
            >
              <div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.08em', color: '#f3d280', fontWeight: 700 }}>{activeReel.kind}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{activeReel.title}</div>
                <div className="tabular" style={{ fontSize: '1rem', fontWeight: 700 }}>{formatINR(activeReel.price)}</div>
              </div>
              <button
                type="button"
                className="pill-btn pill-btn--sm"
                onClick={() =>
                  addToBag({
                    id: activeReel.id,
                    name: activeReel.title,
                    subtitle: activeReel.kind,
                    price: activeReel.price,
                    image: activeReel.image,
                  })
                }
              >
                <span>Add to bag</span>
                <span className="pill-btn__circle">
                  <PlusIcon size={13} />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes reelDrift {
          from { transform: scale(1) translate3d(0, 0, 0); }
          to { transform: scale(1.08) translate3d(-1.5%, -1%, 0); }
        }
      `}</style>
    </section>
  );
};
