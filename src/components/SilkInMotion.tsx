import React, { useEffect, useState } from 'react';
import { formatINR } from '../data/brand';
import { REEL_ITEMS } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ChevronLeft, ChevronRight, CloseIcon, PauseIcon, PlayIcon, PlusIcon } from './Icons';

export const SilkInMotion: React.FC = () => {
  const { addToBag } = useShop();
  const [activeIdx, setActiveIdx] = useState(3);
  const [autoPlay, setAutoPlay] = useState(true);
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);

  const count = REEL_ITEMS.length;

  useEffect(() => {
    if (!autoPlay || storyOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % count);
    }, 4500);
    return () => window.clearInterval(t);
  }, [autoPlay, storyOpen, count]);

  useEffect(() => {
    if (!storyOpen) return;
    setStoryProgress(0);
    const start = performance.now();
    const duration = 5600;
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
  }, [storyOpen, activeIdx, count]);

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

  const getRel = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="reels"
      className="noolam-section muse-reels"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(56px, 6.5vw, 90px)',
        paddingBottom: 'clamp(58px, 6.5vw, 94px)',
      }}
    >
      <div className="noolam-inner">
        <div
          className="reels__header"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: 'clamp(28px, 3.8vw, 48px)',
          }}
        >
          <div>
            <p className="eyebrow">The Muse Reels</p>
            <h2 className="section-heading">
              Silk, <span className="gradient-heritage">in motion.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '14px' }}>
            <p
              className="reels__sub"
              style={{
                margin: 0,
                maxWidth: '370px',
                textAlign: 'right',
                fontSize: '0.9rem',
                color: 'var(--muted)',
                lineHeight: 1.5,
              }}
            >
              Five drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch it full screen.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setActiveIdx((i) => (i - 1 + count) % count)}
                aria-label="Previous reel"
                style={{ width: '38px', height: '38px' }}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setAutoPlay((a) => !a)}
                aria-label={autoPlay ? 'Pause reel rotation' : 'Play reel rotation'}
                style={{ width: '38px', height: '38px', background: '#17120e', color: '#ffffff', borderColor: '#17120e' }}
              >
                {autoPlay ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setActiveIdx((i) => (i + 1) % count)}
                aria-label="Next reel"
                style={{ width: '38px', height: '38px' }}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="reels__arc"
        style={{
          position: 'relative',
          width: '100%',
          height: '460px',
          perspective: '1300px',
          overflow: 'hidden',
        }}
      >
        {REEL_ITEMS.map((reel, idx) => {
          const rel = getRel(idx);
          const abs = Math.abs(rel);
          const isCenter = rel === 0;
          const x = rel * 246;
          const z = -abs * 115;
          const ry = -rel * 20;
          const scale = isCenter ? 1.04 : Math.max(0.76, 0.94 - abs * 0.08);
          const opacity = abs > 2 ? 0.25 : 1 - abs * 0.14;

          return (
            <button
              key={reel.id}
              type="button"
              className="reel-card"
              onClick={() => (isCenter ? setStoryOpen(true) : setActiveIdx(idx))}
              aria-label={isCenter ? `Play ${reel.title}` : `Focus ${reel.title}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '240px',
                height: '404px',
                borderRadius: '20px',
                padding: 0,
                border: isCenter ? '2px solid rgba(221, 169, 77, 0.85)' : '1px solid rgba(23,18,14,0.12)',
                overflow: 'hidden',
                background: '#1e1310',
                boxShadow: isCenter ? '0 30px 64px rgba(23,18,14,0.28)' : '0 18px 38px rgba(23,18,14,0.16)',
                transform: `translate(-50%, -50%) translate3d(${x}px, ${abs * 12}px, ${z}px) rotateY(${ry}deg) scale(${scale})`,
                opacity,
                zIndex: 10 - abs,
                transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 380ms ease',
                cursor: 'pointer',
              }}
            >
              <img src={reel.image} alt={reel.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(16,8,6,0.52) 0%, transparent 32%, transparent 56%, rgba(16,8,6,0.88) 100%)',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  right: '14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.64rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#fff9ed',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '999px', background: '#e8b654' }} />
                  {reel.code}
                </span>
                <span className="tabular" style={{ opacity: 0.9 }}>{reel.duration}</span>
              </div>

              {isCenter && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '46%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '62px',
                    height: '62px',
                    borderRadius: '999px',
                    background: 'rgba(255, 250, 238, 0.94)',
                    color: '#17120e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 14px 30px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <PlayIcon size={20} />
                </div>
              )}

              <div
                style={{
                  position: 'absolute',
                  left: '14px',
                  right: '14px',
                  bottom: '18px',
                  textAlign: 'left',
                  color: '#ffffff',
                }}
              >
                <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.14em', color: '#f0cf82', textTransform: 'uppercase' }}>
                  {reel.kind}
                </div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.08, marginTop: '3px' }}>
                  {reel.title}
                </div>
                <div style={{ fontSize: '0.74rem', opacity: 0.85, marginTop: '3px' }}>
                  {reel.location}
                </div>
              </div>

              {isCenter && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '14px',
                    right: '14px',
                    bottom: '8px',
                    height: '3px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.28)',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ width: '58%', height: '100%', background: 'linear-gradient(90deg, #b8842a, #f3d280)' }} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {storyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 88,
            background: 'rgba(14, 8, 6, 0.96)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Close story viewer"
            onClick={() => setStoryOpen(false)}
            style={{ position: 'absolute', top: '20px', right: '22px', background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.26)' }}
          >
            <CloseIcon size={16} />
          </button>

          <div
            style={{
              position: 'relative',
              width: 'min(400px, 92vw)',
              height: 'min(740px, 88dvh)',
              borderRadius: '26px',
              overflow: 'hidden',
              background: '#190f0c',
              border: '1px solid rgba(221, 169, 77, 0.5)',
            }}
          >
            <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', display: 'flex', gap: '6px', zIndex: 5 }}>
              {REEL_ITEMS.map((r, idx) => (
                <div key={r.id} style={{ flex: 1, height: '3px', borderRadius: '999px', background: 'rgba(255,255,255,0.26)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: idx < activeIdx ? '100%' : idx === activeIdx ? `${storyProgress * 100}%` : '0%',
                      background: '#f0cf82',
                    }}
                  />
                </div>
              ))}
            </div>

            <img
              src={activeReel.image}
              alt={activeReel.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'kenBurnsSlow 14s ease-in-out infinite' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(12,6,4,0.45) 0%, transparent 30%, transparent 56%, rgba(12,6,4,0.9) 100%)',
              }}
            />
            <div style={{ position: 'absolute', left: '22px', right: '22px', bottom: '24px', color: '#fff', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em', color: '#f0cf82' }}>{activeReel.code} · {activeReel.kind}</div>
              <div style={{ fontSize: '1.85rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04 }}>{activeReel.title}</div>
              <div style={{ fontSize: '0.86rem', opacity: 0.85 }}>{activeReel.location} · {formatINR(activeReel.price)}</div>
              <button
                type="button"
                className="pill-btn"
                style={{ width: 'fit-content', marginTop: '4px' }}
                onClick={() => {
                  addToBag({
                    id: activeReel.id,
                    name: activeReel.title,
                    subtitle: activeReel.kind,
                    price: activeReel.price,
                    image: activeReel.image,
                  });
                  setStoryOpen(false);
                }}
              >
                <span>Shop this drape</span>
                <span className="pill-btn__circle">
                  <PlusIcon size={14} />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
