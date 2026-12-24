import React, { useEffect, useMemo, useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { RACK_CATEGORIES, RACK_ITEMS, type RackCategory, type RackItem } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowLeft, ArrowRight, CloseIcon, HeartIcon, PlusIcon } from './Icons';

const SIZES = ['34', '36', '38', '40', '42'];

export const TheRack: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [category, setCategory] = useState<RackCategory>('Silk Sarees');
  const [selected, setSelected] = useState<RackItem | null>(null);
  const [side, setSide] = useState<'Front' | 'Back'>('Front');
  const [size, setSize] = useState<string>('');
  const [pageOffset, setPageOffset] = useState(0);

  // Pendulum swing physics (Pseudocode 14)
  const anglesRef = useRef<number[]>([]);
  const velsRef = useRef<number[]>([]);
  const hangerElsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const lastPtrXRef = useRef<number | null>(null);

  const visibleItems = useMemo(() => {
    const filtered = category === 'All pieces' ? RACK_ITEMS : RACK_ITEMS.filter((i) => i.category === category);
    return filtered;
  }, [category]);

  const maxVisible = 9;
  const maxOffset = Math.max(0, visibleItems.length - maxVisible);
  const safeOffset = Math.min(pageOffset, maxOffset);
  const displayed = visibleItems.slice(safeOffset, safeOffset + maxVisible);

  useEffect(() => {
    anglesRef.current = new Array(displayed.length).fill(0);
    velsRef.current = new Array(displayed.length).fill(0);
  }, [displayed.length, category, safeOffset]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const angles = anglesRef.current;
      const vels = velsRef.current;
      const n = angles.length;

      for (let i = 0; i < n; i++) {
        // Spring return toward 0 + gentle neighbor coupling
        const left = i > 0 ? angles[i - 1] : 0;
        const right = i < n - 1 ? angles[i + 1] : 0;
        const coupling = (left + right - 2 * angles[i]) * 0.015;
        const acc = -angles[i] * 0.042 + coupling;
        vels[i] = (vels[i] + acc) * 0.91;
        angles[i] += vels[i];

        const el = hangerElsRef.current[i];
        if (el) {
          const rot = Math.max(-18, Math.min(18, angles[i]));
          const skew = Math.max(-6, Math.min(6, -vels[i] * 1.4));
          el.style.transform = `rotate(${rot.toFixed(2)}deg) skewX(${skew.toFixed(2)}deg)`;
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const brushIndex = (idx: number, impulse: number) => {
    if (velsRef.current[idx] !== undefined) {
      velsRef.current[idx] += impulse;
      if (idx > 0) velsRef.current[idx - 1] += impulse * 0.32;
      if (idx < velsRef.current.length - 1) velsRef.current[idx + 1] += impulse * 0.32;
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selected) setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const countFor = (cat: RackCategory) =>
    cat === 'All pieces' ? RACK_ITEMS.length : RACK_ITEMS.filter((i) => i.category === cat).length;

  const selectedIndex = selected ? visibleItems.findIndex((i) => i.id === selected.id) : -1;

  return (
    <section
      id="the-rack"
      className="room room--light"
      style={{
        paddingTop: 'clamp(40px, 6vh, 66px)',
        justifyContent: 'space-between',
        background: 'linear-gradient(180deg, #ffffff 0%, #fcfbf8 74%, #f1ede6 100%)',
      }}
    >
      <div
        className="rack__header"
        style={{
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: '0 clamp(20px, 4.5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          textAlign: 'right',
        }}
      >
        <p className="eyebrow">The Rack</p>
        <h2 className="section-heading">
          Every silk, <span className="shine-text--warm">on the rail.</span>
        </h2>
        <p style={{ margin: '8px 0 0', fontSize: '0.94rem', color: 'var(--muted)' }}>
          Brush your hand through the silks, or take one off the rail.
        </p>
      </div>

      {/* Angled brass rail with swinging garment hangers */}
      <div
        className="rack__rail-wrap"
        onPointerMove={(e) => {
          const prevX = lastPtrXRef.current;
          lastPtrXRef.current = e.clientX;
          if (prevX === null) return;
          const dx = e.clientX - prevX;
          if (Math.abs(dx) < 1) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width;
          const idx = Math.floor(relX * displayed.length);
          if (idx >= 0 && idx < displayed.length) {
            brushIndex(idx, Math.max(-3.6, Math.min(3.6, dx * -0.18)));
          }
        }}
        onPointerLeave={() => {
          lastPtrXRef.current = null;
        }}
        style={{
          position: 'relative',
          height: 'clamp(360px, 58dvh, 520px)',
          width: '100%',
          maxWidth: '1560px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '34px',
        }}
      >
        {/* Tilted gleaming brass rail bar */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-2%',
            right: '-2%',
            top: '56px',
            height: '9px',
            borderRadius: '999px',
            background: 'linear-gradient(180deg, #f3d587 0%, #b8862f 52%, #724d12 100%)',
            boxShadow: '0 8px 18px rgba(21,17,13,0.16)',
            transform: 'rotate(2.2deg)',
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            width: '100%',
            padding: '0 clamp(14px, 4vw, 56px)',
            transform: 'rotate(2.2deg)',
          }}
        >
          {displayed.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                hangerElsRef.current[idx] = el;
              }}
              type="button"
              onClick={() => {
                setSelected(item);
                setSide('Front');
                setSize('');
              }}
              onMouseEnter={() => brushIndex(idx, idx % 2 === 0 ? 1.8 : -1.8)}
              aria-label={`Inspect ${item.name}, ${formatINR(item.price)}`}
              style={{
                position: 'relative',
                flex: '1 1 0%',
                minWidth: '92px',
                maxWidth: '210px',
                marginLeft: idx === 0 ? 0 : '-2.8%',
                padding: '0',
                background: 'none',
                border: 'none',
                transformOrigin: '50% 6%',
                cursor: 'pointer',
                zIndex: idx + 1,
                transition: 'filter 200ms ease',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                draggable={false}
                style={{
                  width: '100%',
                  height: 'clamp(280px, 44dvh, 415px)',
                  objectFit: 'contain',
                  objectPosition: 'top center',
                  filter: `${item.hueFilter ? `${item.hueFilter} ` : ''}drop-shadow(10px 18px 20px rgba(21,17,13,0.18))`,
                }}
              />
              {/* Subtle mirrored floor reflection */}
              <div
                aria-hidden="true"
                style={{
                  height: '42px',
                  marginTop: '-12px',
                  opacity: 0.14,
                  background: 'radial-gradient(ellipse at center, rgba(21,17,13,0.45), transparent 72%)',
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pill Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          padding: '0 16px 14px',
        }}
      >
        <button
          type="button"
          className="icon-circle-btn"
          disabled={safeOffset === 0}
          onClick={() => setPageOffset((o) => Math.max(0, o - 1))}
          aria-label="Scroll rail left"
        >
          <ArrowLeft size={15} />
        </button>

        <div
          className="rack__tabs"
          role="tablist"
          aria-label="Rack categories"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '5px',
            borderRadius: '999px',
            background: '#ffffff',
            border: '1px solid var(--border-hair)',
            boxShadow: '0 12px 32px rgba(21,17,13,0.08)',
            maxWidth: 'calc(100vw - 124px)',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {RACK_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setPageOffset(0);
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: '999px',
                  border: 'none',
                  background: active ? 'var(--kumkum)' : 'transparent',
                  color: active ? '#ffffff' : 'var(--ink)',
                  fontSize: '0.8rem',
                  fontWeight: active ? 700 : 600,
                  whiteSpace: 'nowrap',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'background-color 180ms ease, color 180ms ease',
                }}
              >
                <span>{cat}</span>
                <span className="tabular" style={{ opacity: active ? 0.8 : 0.45, fontSize: '0.72rem' }}>
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="icon-circle-btn"
          disabled={safeOffset >= maxOffset}
          onClick={() => setPageOffset((o) => Math.min(maxOffset, o + 1))}
          aria-label="Scroll rail right"
        >
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Off-the-rail Close Inspection Overlay */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            background: 'rgba(255, 253, 248, 0.88)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          {/* Top-right Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <button
              type="button"
              className="icon-circle-btn"
              aria-label="Previous piece"
              onClick={() => {
                const next = visibleItems[(selectedIndex - 1 + visibleItems.length) % visibleItems.length];
                setSelected(next);
                setSide('Front');
                setSize('');
              }}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              aria-label="Next piece"
              onClick={() => {
                const next = visibleItems[(selectedIndex + 1) % visibleItems.length];
                setSelected(next);
                setSide('Front');
                setSize('');
              }}
            >
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => setSelected(null)}
              style={{
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1px solid var(--border-hair)',
                background: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 8px 22px rgba(21,17,13,0.08)',
              }}
            >
              <span>Close</span>
              <CloseIcon size={14} />
            </button>
          </div>

          <div
            className="rack-modal__card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '940px',
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(280px, 0.9fr)',
              gap: '42px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', perspective: '900px' }}>
              <img
                src={selected.image}
                alt={selected.name}
                style={{
                  height: 'min(68dvh, 560px)',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: `${selected.hueFilter ? `${selected.hueFilter} ` : ''}drop-shadow(16px 26px 36px rgba(21,17,13,0.22)) ${side === 'Back' ? 'brightness(0.92)' : ''}`,
                  transform: side === 'Back' ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="eyebrow" style={{ margin: 0 }}>
                {selected.kindLabel} · {selectedIndex + 1} of {visibleItems.length}
              </p>
              <h3 style={{ margin: 0, fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.04 }}>
                {selected.name}
              </h3>
              <div className="tabular" style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--kumkum)' }}>
                {formatINR(selected.price)}
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.5 }}>{selected.note}</p>

              {/* Front / Back toggle */}
              <div
                style={{
                  display: 'inline-flex',
                  padding: '4px',
                  borderRadius: '999px',
                  background: '#efeae1',
                  width: 'fit-content',
                }}
              >
                {(['Front', 'Back'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSide(s)}
                    style={{
                      padding: '8px 20px',
                      borderRadius: '999px',
                      border: 'none',
                      background: side === s ? '#ffffff' : 'transparent',
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      boxShadow: side === s ? '0 4px 12px rgba(21,17,13,0.08)' : 'none',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Blouse size picker */}
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '8px', fontWeight: 600 }}>
                  Blouse size
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSize(sz)}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        border: size === sz ? '2px solid var(--kumkum)' : '1px solid var(--border-hair)',
                        background: size === sz ? 'rgba(142,27,44,0.08)' : '#ffffff',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                <button
                  type="button"
                  disabled={!size}
                  onClick={() => {
                    addToBag({
                      id: `${selected.id}-${size}`,
                      name: selected.name,
                      subtitle: `${selected.kindLabel} · Size ${size}`,
                      price: selected.price,
                      image: selected.image,
                    });
                    setSelected(null);
                  }}
                  className={size ? 'pill-btn' : ''}
                  style={
                    size
                      ? undefined
                      : {
                          padding: '12px 24px',
                          borderRadius: '999px',
                          border: 'none',
                          background: '#ebe5da',
                          color: 'var(--muted)',
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          cursor: 'not-allowed',
                        }
                  }
                >
                  {size ? (
                    <>
                      <span>Add to bag</span>
                      <span className="pill-btn__circle">
                        <PlusIcon size={14} />
                      </span>
                    </>
                  ) : (
                    'Select a size'
                  )}
                </button>

                <button
                  type="button"
                  className={`icon-circle-btn ${isWishlisted(selected.id) ? 'is-active' : ''}`}
                  aria-label="Toggle wishlist"
                  onClick={() =>
                    toggleWishlist({
                      id: selected.id,
                      name: selected.name,
                      subtitle: selected.kindLabel,
                      price: selected.price,
                      image: selected.image,
                    })
                  }
                >
                  <HeartIcon size={16} filled={isWishlisted(selected.id)} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
