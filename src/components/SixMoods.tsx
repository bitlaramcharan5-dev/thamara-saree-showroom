import React, { useEffect, useState } from 'react';
import { BRAND } from '../data/brand';
import { MOOD_ARCHES } from '../data/sarees';
import { ArrowRight } from './Icons';

export const SixMoods: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(3);
  const [interacted, setInteracted] = useState(false);
  const [ptr, setPtr] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (interacted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % MOOD_ARCHES.length);
    }, 4600);
    return () => window.clearInterval(t);
  }, [interacted]);

  const handleStep = (target: string) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="moods"
      className="room room--light"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPtr({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
      }}
      style={{
        justifyContent: 'space-between',
        paddingTop: 'clamp(42px, 6vh, 72px)',
      }}
    >
      <div
        className="moods__header"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
          padding: '0 clamp(20px, 4.5vw, 64px) 18px',
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <div>
          <p className="eyebrow">The {BRAND.name} archive, since {BRAND.estd}</p>
          <h2 className="section-heading">
            Six moods. <span className="shine-text">Timeless drapes.</span>
          </h2>
        </div>
        <p
          className="moods__sub"
          style={{
            margin: 0,
            maxWidth: '280px',
            textAlign: 'right',
            fontSize: '0.94rem',
            lineHeight: 1.5,
            color: 'var(--muted)',
          }}
        >
          Six windows, six silks. Draw a curtain aside to see who is wearing it.
        </p>
      </div>

      <div
        className="moods__row"
        role="tablist"
        aria-label="Six saree moods"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 'clamp(10px, 1.3vw, 20px)',
          padding: '22px clamp(16px, 3vw, 48px) 16px',
          maxWidth: '1500px',
          width: '100%',
          margin: '0 auto',
          flex: 1,
        }}
      >
        {MOOD_ARCHES.map((arch, idx) => {
          const isOpen = idx === activeIdx;
          const parallaxX = (ptr.x - 0.5) * 18;
          const parallaxY = (ptr.y - 0.5) * 10;
          const halfCurtainWidth = isOpen ? '12%' : '50.5%';
          const pleatBg = `repeating-linear-gradient(90deg, ${arch.curtainDark} 0%, ${arch.curtainColor} 8%, ${arch.curtainHighlight} 14%, ${arch.curtainColor} 20%, ${arch.curtainDark} 26%)`;

          return (
            <div
              key={arch.id}
              className={`mood-arch ${isOpen ? 'is-open' : ''}`}
              role="tab"
              aria-selected={isOpen}
              tabIndex={0}
              onClick={() => {
                setInteracted(true);
                setActiveIdx(idx);
              }}
              onMouseEnter={() => {
                setInteracted(true);
                setActiveIdx(idx);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setInteracted(true);
                  setActiveIdx(idx);
                }
              }}
              style={{
                position: 'relative',
                flex: isOpen ? '2.25 1 0%' : '1 1 0%',
                height: 'clamp(360px, 62dvh, 560px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'flex 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                minWidth: 0,
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'relative',
                  width: '100%',
                  flex: 1,
                  padding: '6px 6px 0',
                  background: 'linear-gradient(145deg, #f3dc9a 0%, #c49234 50%, #e7c268 100%)',
                  clipPath: 'polygon(50% 0%, 62% 8%, 82% 14%, 100% 24%, 100% 100%, 0% 100%, 0% 24%, 18% 14%, 38% 8%)',
                  boxShadow: isOpen ? '0 24px 60px rgba(21,17,13,0.2)' : '0 10px 26px rgba(21,17,13,0.08)',
                  transition: 'box-shadow 450ms ease',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    background: '#f5efe4',
                    clipPath: 'polygon(50% 1.8%, 61% 9.2%, 80% 15%, 97% 24.5%, 97% 100%, 3% 100%, 3% 24.5%, 20% 15%, 39% 9.2%)',
                  }}
                >
                  {arch.backdrop ? (
                    <img
                      src={arch.backdrop}
                      alt=""
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: '-6%',
                        width: '112%',
                        height: '112%',
                        objectFit: 'cover',
                        transform: `translate3d(${-parallaxX * 0.4}px, ${-parallaxY * 0.35}px, 0) scale(${isOpen ? 1.04 : 1.1})`,
                        transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                        filter: isOpen ? 'blur(0px)' : 'blur(2px)',
                      }}
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(ellipse at 50% 24%, #fff8eb 0%, #ede0cb 58%, ${arch.curtainDark}55 100%)`,
                      }}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(255,248,236,0.08) 0%, rgba(20,10,6,0.58) 100%)',
                    }}
                  />
                  <img
                    src={arch.portrait}
                    alt={arch.label}
                    style={{
                      position: 'absolute',
                      bottom: '-2%',
                      left: '50%',
                      height: '88%',
                      width: 'auto',
                      maxWidth: '94%',
                      objectFit: 'contain',
                      objectPosition: 'bottom center',
                      transform: `translate3d(calc(-50% + ${parallaxX * 0.65}px), ${parallaxY * 0.3}px, 0)`,
                      transition: 'transform 380ms ease-out',
                      filter: 'drop-shadow(0 14px 28px rgba(15,8,4,0.45))',
                    }}
                  />

                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: 0,
                      width: halfCurtainWidth,
                      backgroundImage: pleatBg,
                      backgroundSize: isOpen ? '52% 100%' : '100% 100%',
                      transition: 'width 760ms cubic-bezier(0.22, 1, 0.36, 1), background-size 760ms cubic-bezier(0.22, 1, 0.36, 1)',
                      boxShadow: 'inset -10px 0 24px rgba(0,0,0,0.34), 6px 0 18px rgba(0,0,0,0.28)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '16%',
                        borderTop: `2px solid ${arch.zariTint}`,
                        background: `repeating-linear-gradient(90deg, ${arch.zariTint} 0 4px, transparent 4px 12px)`,
                        opacity: 0.72,
                      }}
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      right: 0,
                      width: halfCurtainWidth,
                      backgroundImage: pleatBg,
                      backgroundSize: isOpen ? '52% 100%' : '100% 100%',
                      transition: 'width 760ms cubic-bezier(0.22, 1, 0.36, 1), background-size 760ms cubic-bezier(0.22, 1, 0.36, 1)',
                      boxShadow: 'inset 10px 0 24px rgba(0,0,0,0.34), -6px 0 18px rgba(0,0,0,0.28)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '16%',
                        borderTop: `2px solid ${arch.zariTint}`,
                        background: `repeating-linear-gradient(90deg, ${arch.zariTint} 0 4px, transparent 4px 12px)`,
                        opacity: 0.72,
                      }}
                    />
                  </div>

                  {/* Subtle dark bottom scrim for caption & Step inside legibility */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: '40%',
                      background: 'linear-gradient(180deg, rgba(16,8,4,0) 0%, rgba(16,8,4,0.72) 100%)',
                      opacity: isOpen ? 1 : 0,
                      transition: 'opacity 360ms ease',
                      pointerEvents: 'none',
                      zIndex: 4,
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      left: '16px',
                      right: '16px',
                      bottom: '18px',
                      zIndex: 5,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'center',
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? 'translateY(0)' : 'translateY(12px)',
                      transition: 'opacity 360ms ease 180ms, transform 360ms ease 180ms',
                      pointerEvents: isOpen ? 'auto' : 'none',
                    }}
                  >
                    <span
                      style={{
                        color: '#fffaf0',
                        fontSize: 'clamp(0.9rem, 1.25vw, 1.08rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.015em',
                        textShadow: '0 2px 12px rgba(0,0,0,0.6)',
                      }}
                    >
                      {arch.caption}
                    </span>
                    <button
                      type="button"
                      className="pill-btn pill-btn--light pill-btn--sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStep(arch.target);
                      }}
                    >
                      <span>Step inside</span>
                      <span className="pill-btn__circle">
                        <ArrowRight size={13} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: '12px',
                  width: '100%',
                  textAlign: 'center',
                  fontSize: isOpen ? '1.08rem' : '0.78rem',
                  fontWeight: isOpen ? 800 : 600,
                  letterSpacing: '-0.02em',
                  color: isOpen ? 'var(--kumkum)' : 'var(--ink)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  padding: '0 4px',
                  transition: 'color 260ms ease, font-size 260ms ease',
                }}
              >
                {arch.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
