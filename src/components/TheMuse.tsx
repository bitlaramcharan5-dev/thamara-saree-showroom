import React, { useEffect, useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { MUSE_PANELS } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ChevronLeft, ChevronRight, HeartIcon, PlusIcon } from './Icons';

export const TheMuse: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [scrollPos, setScrollPos] = useState(0); // continuous index along the 10-panel endless saree
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const dragRef = useRef<{ startX: number; startPos: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(false);

  const count = MUSE_PANELS.length;
  const activeIdx = ((Math.round(scrollPos) % count) + count) % count;
  const activePanel = MUSE_PANELS[activeIdx];
  const wishlisted = isWishlisted(activePanel.id);

  const step = (delta: number) => {
    targetPosRef.current = Math.round(targetPosRef.current) + delta;
  };

  // Draw the flowing deep-wine saree ribbon curving behind the woven photo panels
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let isVisible = true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    obs.observe(canvas);

    const start = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!isVisible) return;

      if (!pausedRef.current && !dragRef.current && !prefersReduced) {
        targetPosRef.current += 0.0022;
      }
      currentPosRef.current += (targetPosRef.current - currentPosRef.current) * 0.085;
      setScrollPos(currentPosRef.current);

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);
      const t = prefersReduced ? 0 : (now - start) * 0.001;

      // Flowing crimson-wine silk ribbon curve across the dark theatre
      ctx.save();
      const steps = 64;
      const topPts: Array<[number, number]> = [];
      const botPts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = (u * 1.16 - 0.08) * w;
        const centerY =
          h * 0.45 -
          Math.sin(u * Math.PI * 1.18 + 0.2) * h * 0.1 +
          Math.sin(u * 9.0 + t * 0.45) * h * 0.012;
        const halfThick = h * (0.24 - Math.abs(u - 0.5) * 0.06);
        topPts.push([x, centerY - halfThick]);
        botPts.push([x, centerY + halfThick]);
      }

      const ribbonGrad = ctx.createLinearGradient(0, h * 0.2, w, h * 0.8);
      ribbonGrad.addColorStop(0, '#4f0c18');
      ribbonGrad.addColorStop(0.28, '#8d1629');
      ribbonGrad.addColorStop(0.5, '#b11c34');
      ribbonGrad.addColorStop(0.76, '#7a1222');
      ribbonGrad.addColorStop(1, '#3d0811');

      ctx.beginPath();
      ctx.moveTo(topPts[0][0], topPts[0][1]);
      topPts.forEach(([x, y]) => ctx.lineTo(x, y));
      for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
      ctx.closePath();
      ctx.fillStyle = ribbonGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 45 * dpr;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Woven zari gold borders along top & bottom edges of ribbon
      ctx.strokeStyle = '#e5be62';
      ctx.lineWidth = 4 * dpr;
      ctx.beginPath();
      topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y + 12 * dpr) : ctx.lineTo(x, y + 12 * dpr)));
      ctx.stroke();

      ctx.beginPath();
      botPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y - 12 * dpr) : ctx.lineTo(x, y - 12 * dpr)));
      ctx.stroke();

      ctx.setLineDash([4 * dpr, 7 * dpr]);
      ctx.lineWidth = 8 * dpr;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y + 26 * dpr) : ctx.lineTo(x, y + 26 * dpr)));
      ctx.stroke();
      ctx.beginPath();
      botPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y - 26 * dpr) : ctx.lineTo(x, y - 26 * dpr)));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  return (
    <section
      id="the-muse"
      className="room room--dark"
      onPointerEnter={() => {
        pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
        dragRef.current = null;
      }}
      onPointerDown={(e) => {
        dragRef.current = { startX: e.clientX, startPos: targetPosRef.current };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current) return;
        const dx = e.clientX - dragRef.current.startX;
        targetPosRef.current = dragRef.current.startPos - dx / 260;
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      style={{
        justifyContent: 'space-between',
        background: 'radial-gradient(ellipse at 50% 42%, #2c1512 0%, #160c09 55%, #0c0605 100%)',
        paddingTop: 'clamp(42px, 6vh, 72px)',
        touchAction: 'pan-y',
        userSelect: 'none',
      }}
    >
      {/* Flowing silk ribbon backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />

      <div
        className="muse__header"
        style={{ position: 'relative', zIndex: 4, padding: '0 clamp(20px, 4.5vw, 64px)' }}
      >
        <p className="eyebrow">The Muse</p>
        <h2 className="section-heading">
          One endless
          <br />
          <span className="shine-text--dark">saree.</span>
        </h2>
      </div>

      {/* Endless photographic panels woven along the saree curve (Pseudocode 12) */}
      <div
        className="muse__stage"
        style={{
          position: 'relative',
          zIndex: 3,
          height: 'clamp(340px, 54dvh, 520px)',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1300px',
        }}
      >
        {MUSE_PANELS.map((panel, idx) => {
          let offset = idx - scrollPos;
          while (offset > count / 2) offset -= count;
          while (offset < -count / 2) offset += count;
          const absOff = Math.abs(offset);
          if (absOff > 3.2) return null;

          const x = offset * 340;
          const y = Math.pow(absOff, 1.45) * 18 * (offset < 0 ? 1 : -0.75);
          const rotY = -offset * 24;
          const rotZ = offset * -2.6;
          const scale = Math.max(0.62, 1.06 - absOff * 0.14);
          const isFocus = absOff < 0.55;

          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => {
                if (!isFocus) targetPosRef.current += offset;
              }}
              aria-label={`View ${panel.name}`}
              style={{
                position: 'absolute',
                width: 'clamp(220px, 21vw, 300px)',
                aspectRatio: '3 / 4',
                borderRadius: '4px',
                border: `3px solid ${isFocus ? '#f2ce74' : 'rgba(226,182,92,0.52)'}`,
                padding: '6px',
                background: 'linear-gradient(160deg, #6f1220 0%, #3d0912 100%)',
                boxShadow: isFocus ? '0 32px 72px rgba(0,0,0,0.68)' : '0 18px 40px rgba(0,0,0,0.48)',
                transform: `translate3d(${x}px, ${y}px, ${-absOff * 130}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                opacity: Math.max(0.32, 1 - absOff * 0.25),
                zIndex: Math.round(20 - absOff * 4),
                overflow: 'hidden',
                cursor: isFocus ? 'default' : 'pointer',
                transition: 'border-color 260ms ease, box-shadow 260ms ease',
              }}
            >
              <img
                src={panel.image}
                alt={panel.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  filter: isFocus
                    ? 'brightness(1) saturate(1.06)'
                    : 'sepia(0.55) brightness(0.66) contrast(1.08)',
                  transition: 'filter 320ms ease',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Controls & Focused Panel Details */}
      <div
        className="muse__footer"
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '20px',
          padding: '0 clamp(20px, 4.5vw, 64px) 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button type="button" className="icon-circle-btn icon-circle-btn--dark" onClick={() => step(-1)} aria-label="Previous saree">
            <ChevronLeft size={16} />
          </button>
          <span className="tabular" style={{ fontSize: '0.88rem', color: 'rgba(255,245,230,0.9)', minWidth: '52px', textAlign: 'center' }}>
            <strong>{activeIdx + 1}</strong> of {count}
          </span>
          <button type="button" className="icon-circle-btn icon-circle-btn--dark" onClick={() => step(1)} aria-label="Next saree">
            <ChevronRight size={16} />
          </button>
        </div>

        <div
          className="muse__meta"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
            gap: '6px',
            background: 'rgba(18, 9, 7, 0.72)',
            backdropFilter: 'blur(8px)',
            padding: '14px 18px',
            borderRadius: '18px',
            border: '1px solid rgba(226, 182, 92, 0.26)',
          }}
        >
          <span style={{ fontSize: '0.78rem', color: 'var(--gold-light)', fontWeight: 600 }}>
            {activePanel.kind}
          </span>
          <h3 style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            {activePanel.name}
          </h3>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(248,243,234,0.82)' }}>{activePanel.caption}</p>
          <div className="tabular" style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '2px' }}>
            {formatINR(activePanel.price)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
            <button
              type="button"
              className="pill-btn"
              onClick={() =>
                addToBag({
                  id: activePanel.id,
                  name: activePanel.name,
                  subtitle: activePanel.kind,
                  price: activePanel.price,
                  image: activePanel.image,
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
                  id: activePanel.id,
                  name: activePanel.name,
                  subtitle: activePanel.kind,
                  price: activePanel.price,
                  image: activePanel.image,
                })
              }
            >
              <HeartIcon size={16} filled={wishlisted} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
