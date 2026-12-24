import React, { useEffect, useMemo, useState } from 'react';
import { BRAND, formatINR } from '../data/brand';
import { RACK_CATEGORIES, RACK_ITEMS, type RackCategory, type RackItem } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowLeft, ArrowRight, CloseIcon, HeartIcon } from './Icons';

const SIZES = ['34', '36', '38', '40', '42'];

const BlouseHangerSvg: React.FC<{
  item: RackItem;
  back?: boolean;
  height?: number;
}> = ({ item, back = false, height = 250 }) => {
  const base = item.blouseColor ?? '#c9760c';
  const dark = item.blouseDark ?? '#7c4403';
  const light = item.blouseLight ?? '#eba33b';
  const zari = item.blouseZari ?? '#f3d485';
  const isFull = item.sleeveType === 'full';
  const gid = `bl-${item.id}-${back ? 'b' : 'f'}`;

  return (
    <svg
      viewBox="0 0 260 280"
      style={{ height: `${height}px`, width: 'auto', display: 'block', overflow: 'visible' }}
      role="img"
      aria-label={`${item.name} ${back ? 'back' : 'front'} view`}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={dark} />
          <stop offset="28%" stopColor={base} />
          <stop offset="52%" stopColor={light} />
          <stop offset="76%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${gid}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9c6137" />
          <stop offset="100%" stopColor="#5d3418" />
        </linearGradient>
      </defs>

      <path
        d="M130 6 C130 2 141 2 141 12 C141 19 131 21 131 29"
        fill="none"
        stroke="#7b7874"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M130 28 L52 72 L56 80 L130 40 L204 80 L208 72 Z" fill={`url(#${gid}-wood)`} />

      {isFull ? (
        <path
          d={
            back
              ? 'M78 56 L42 78 L18 192 L46 198 L68 122 L72 238 L188 238 L192 122 L214 198 L242 192 L218 78 L182 56 C174 128 156 154 130 154 C104 154 86 128 78 56 Z'
              : 'M78 56 L42 78 L18 192 L46 198 L68 122 L72 238 L188 238 L192 122 L214 198 L242 192 L218 78 L182 56 C174 96 155 112 130 112 C105 112 86 96 78 56 Z'
          }
          fill={`url(#${gid})`}
          stroke={dark}
          strokeWidth="1.4"
        />
      ) : (
        <path
          d={
            back
              ? 'M78 56 L38 82 L22 152 L56 164 L72 118 L76 238 L184 238 L188 118 L204 164 L238 152 L222 82 L182 56 C174 128 156 154 130 154 C104 154 86 128 78 56 Z'
              : 'M78 56 L38 82 L22 152 L56 164 L72 118 L76 238 L184 238 L188 118 L204 164 L238 152 L222 82 L182 56 C176 92 156 106 130 106 C104 106 84 92 78 56 Z'
          }
          fill={`url(#${gid})`}
          stroke={dark}
          strokeWidth="1.4"
        />
      )}

      <path
        d={
          back
            ? 'M78 56 C86 128 104 154 130 154 C156 154 174 128 182 56'
            : isFull
              ? 'M78 56 C86 96 105 112 130 112 C155 112 174 96 182 56'
              : 'M78 56 C84 92 104 106 130 106 C156 106 176 92 182 56'
        }
        fill="none"
        stroke={zari}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d={
          back
            ? 'M83 62 C90 132 106 160 130 160 C154 160 170 132 177 62'
            : isFull
              ? 'M83 62 C90 101 108 118 130 118 C152 118 170 101 177 62'
              : 'M83 62 C88 97 106 112 130 112 C154 112 172 97 177 62'
        }
        fill="none"
        stroke={zari}
        strokeWidth="2.2"
        strokeDasharray="3 4"
      />

      {back && (
        <g stroke={zari} strokeWidth="2">
          <path d="M90 78 Q130 92 170 78" fill="none" />
          <circle cx="130" cy="86" r="4.5" fill={zari} />
          <line x1="128" y1="90" x2="120" y2="112" />
          <line x1="132" y1="90" x2="140" y2="112" />
          <circle cx="120" cy="115" r="4" fill={base} stroke={zari} />
          <circle cx="140" cy="115" r="4" fill={base} stroke={zari} />
        </g>
      )}

      {isFull ? (
        <>
          <path d="M18 186 L46 192 M242 186 L214 192" stroke={zari} strokeWidth="9" strokeLinecap="round" />
          <path d="M21 174 L48 180 M239 174 L212 180" stroke={zari} strokeWidth="2.4" strokeDasharray="3 3" />
        </>
      ) : (
        <>
          <path d="M23 145 L56 156 M237 145 L204 156" stroke={zari} strokeWidth="9.5" strokeLinecap="round" />
          <path d="M26 132 L58 142 M234 132 L202 142" stroke={zari} strokeWidth="2.4" strokeDasharray="3 3" />
        </>
      )}

      <path d="M108 118 Q104 176 102 236 M152 118 Q156 176 158 236" fill="none" stroke={dark} strokeWidth="1.2" opacity="0.34" />
      <line x1="76" y1="234" x2="184" y2="234" stroke={zari} strokeWidth="2" opacity="0.6" />
    </svg>
  );
};

export const TheRack: React.FC = () => {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();
  const [category, setCategory] = useState<RackCategory>('Silk Sarees');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selected, setSelected] = useState<RackItem | null>(null);
  const [side, setSide] = useState<'Front' | 'Back'>('Front');
  const [size, setSize] = useState<string>('');
  const [showAvail, setShowAvail] = useState(false);

  const visibleItems = useMemo(
    () => (category === 'All pieces' ? RACK_ITEMS : RACK_ITEMS.filter((i) => i.category === category)),
    [category],
  );

  const displayed = visibleItems.slice(0, 9);
  const hoveredItem = displayed.find((i) => i.id === hoveredId) ?? displayed[Math.floor(displayed.length / 2)] ?? null;
  const selectedIndex = selected ? visibleItems.findIndex((i) => i.id === selected.id) : -1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!selected) return;
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight' && selectedIndex >= 0) {
        setSelected(visibleItems[(selectedIndex + 1) % visibleItems.length]);
      }
      if (e.key === 'ArrowLeft' && selectedIndex >= 0) {
        setSelected(visibleItems[(selectedIndex - 1 + visibleItems.length) % visibleItems.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, selectedIndex, visibleItems]);

  const countFor = (cat: RackCategory) =>
    cat === 'All pieces' ? RACK_ITEMS.length : RACK_ITEMS.filter((i) => i.category === cat).length;

  const openDetail = (item: RackItem) => {
    setSelected(item);
    setSide('Front');
    setSize('');
    setShowAvail(false);
  };

  return (
    <section
      id="the-rack"
      className="noolam-section the-rack"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(64px, 7vw, 98px)',
        paddingBottom: 'clamp(42px, 5vw, 72px)',
      }}
    >
      <div className="noolam-inner" style={{ textAlign: 'center' }}>
        <p className="eyebrow" style={{ justifyContent: 'center' }}>The Collection</p>
        <h2 className="section-heading" style={{ marginBottom: '26px' }}>
          Every silk, <span className="gradient-heritage">on the rail.</span>
        </h2>

        <div
          className="rack__chips"
          role="tablist"
          aria-label="Filter collection rail"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: 'clamp(36px, 4.5vw, 56px)',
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
                  setHoveredId(null);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 16px',
                  borderRadius: '999px',
                  border: active ? '2px solid #c9993c' : '1px solid rgba(23,18,14,0.12)',
                  background: active ? 'var(--kumkum)' : '#ffffff',
                  color: active ? '#ffffff' : 'var(--ink)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  boxShadow: active ? '0 8px 22px rgba(110, 16, 32, 0.22)' : '0 2px 8px rgba(23, 18, 14, 0.04)',
                  transition: 'transform 140ms ease, box-shadow 140ms ease',
                }}
              >
                <span>{cat}</span>
                <span
                  className="tabular"
                  style={{
                    minWidth: '20px',
                    height: '20px',
                    padding: '0 6px',
                    borderRadius: '999px',
                    background: active ? '#ffffff' : '#f4ece1',
                    color: active ? 'var(--kumkum)' : '#7f5e2c',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="rack__rail-stage"
          style={{
            position: 'relative',
            maxWidth: '1220px',
            margin: '0 auto',
            paddingTop: '14px',
            paddingBottom: '20px',
            minHeight: '360px',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'relative',
              width: '100%',
              height: '9px',
              borderRadius: '999px',
              background: 'linear-gradient(180deg, #b8b6b3 0%, #f7f6f4 45%, #8f8d89 100%)',
              boxShadow: '0 6px 14px rgba(0, 0, 0, 0.14)',
              zIndex: 1,
            }}
          >
            <span style={{ position: 'absolute', left: '-7px', top: '-4px', width: '16px', height: '16px', borderRadius: '999px', background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #999794 100%)', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }} />
            <span style={{ position: 'absolute', right: '-7px', top: '-4px', width: '16px', height: '16px', borderRadius: '999px', background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #999794 100%)', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }} />
          </div>

          <div
            className="rack__hangers"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              marginTop: '-12px',
              paddingInline: '26px',
              paddingBottom: '26px',
              overflow: 'visible',
            }}
          >
            {displayed.map((item, idx) => {
              const isHighlighted = hoveredItem?.id === item.id;
              return (
                <button
                  key={`${category}-${item.id}`}
                  type="button"
                  className="rack-hanger"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => openDetail(item)}
                  aria-label={`Inspect ${item.name}, ${formatINR(item.price)}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    marginInline: item.kindType === 'blouse' ? '-2px' : displayed.length > 6 ? '-12px' : '4px',
                    flex: '0 0 auto',
                    cursor: 'pointer',
                    position: 'relative',
                    zIndex: isHighlighted ? 14 : 2 + (idx % 3),
                    transformOrigin: 'top center',
                    transform: isHighlighted ? 'scale(1.05)' : 'scale(0.95)',
                    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), filter 280ms ease',
                    filter: isHighlighted
                      ? 'drop-shadow(0 26px 34px rgba(23, 18, 14, 0.24))'
                      : 'drop-shadow(0 12px 18px rgba(23, 18, 14, 0.12))',
                  }}
                >
                  {item.kindType === 'blouse' ? (
                    <BlouseHangerSvg item={item} height={242} />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      draggable={false}
                      style={{
                        height: '286px',
                        width: 'auto',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="tabular"
            style={{
              marginTop: '24px',
              minHeight: '22px',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#5c534a',
            }}
          >
            {hoveredItem ? (
              <>
                {BRAND.name} {hoveredItem.name} &nbsp;·&nbsp; {formatINR(hoveredItem.price)}.00
              </>
            ) : null}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            paddingTop: '14px',
            borderTop: '1px solid rgba(23, 18, 14, 0.06)',
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#8a8177',
          }}
        >
          <span>Explore the collection · {visibleItems.length} pieces</span>
          <span>Local studio imagery · Demo collection</span>
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 84,
            background: 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px 20px',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              filter: 'blur(14px)',
              opacity: 0.34,
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
          >
            {displayed.slice(0, 7).map((item) =>
              item.kindType === 'blouse' ? (
                <div key={item.id} style={{ marginInline: '-18px' }}>
                  <BlouseHangerSvg item={item} height={260} />
                </div>
              ) : (
                <img key={item.id} src={item.image} alt="" style={{ height: '280px', marginInline: '-18px', objectFit: 'contain' }} />
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelected(null)}
            style={{
              position: 'absolute',
              top: '22px',
              right: '28px',
              zIndex: 6,
              background: 'none',
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.76rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
            }}
          >
            <span>Close</span>
            <CloseIcon size={15} />
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Previous piece"
            onClick={() => openDetail(visibleItems[(selectedIndex - 1 + visibleItems.length) % visibleItems.length])}
            style={{ position: 'absolute', left: 'clamp(12px, 5vw, 72px)', top: '50%', transform: 'translateY(-50%)', zIndex: 6 }}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Next piece"
            onClick={() => openDetail(visibleItems[(selectedIndex + 1) % visibleItems.length])}
            style={{ position: 'absolute', right: 'clamp(12px, 5vw, 72px)', top: '50%', transform: 'translateY(-50%)', zIndex: 6 }}
          >
            <ArrowRight size={16} />
          </button>

          <div style={{ position: 'relative', zIndex: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center', maxWidth: '420px' }}>
            <div
              style={{
                height: 'clamp(280px, 42dvh, 380px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                filter: 'drop-shadow(0 24px 38px rgba(23,18,14,0.2))',
              }}
            >
              {selected.kindType === 'blouse' ? (
                <BlouseHangerSvg item={selected} back={side === 'Back'} height={330} />
              ) : (
                <img
                  src={selected.image}
                  alt={selected.name}
                  style={{
                    height: '100%',
                    width: 'auto',
                    objectFit: 'contain',
                    transform: side === 'Back' ? 'scaleX(-1)' : 'none',
                    transition: 'transform 340ms ease',
                  }}
                />
              )}
            </div>

            <div>
              <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink)' }}>
                {BRAND.name} {selected.name}
              </h3>
              <div className="tabular" style={{ fontSize: '0.88rem', color: 'var(--muted)', marginTop: '4px', fontWeight: 600 }}>
                {formatINR(selected.price)}.00
              </div>
            </div>

            <div
              role="group"
              aria-label="View angle"
              style={{
                display: 'inline-flex',
                padding: '3px',
                borderRadius: '999px',
                border: '1px solid rgba(23,18,14,0.2)',
                background: '#ffffff',
              }}
            >
              {(['Front', 'Back'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSide(v)}
                  style={{
                    padding: '6px 18px',
                    borderRadius: '999px',
                    border: 'none',
                    background: side === v ? '#17120e' : 'transparent',
                    color: side === v ? '#ffffff' : 'var(--ink)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {v}
                </button>
              ))}
            </div>

            <div role="group" aria-label="Choose size" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {SIZES.map((s) => {
                const picked = size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className="tabular"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '999px',
                      border: picked ? '1.5px solid #17120e' : '1px solid rgba(23,18,14,0.2)',
                      background: picked ? '#17120e' : '#ffffff',
                      color: picked ? '#ffffff' : 'var(--ink)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                disabled={!size}
                onClick={() => {
                  addToBag({
                    id: `${selected.id}-${size}`,
                    name: `${selected.name} (Size ${size})`,
                    subtitle: selected.kindLabel,
                    price: selected.price,
                    image: selected.image,
                  });
                  setSelected(null);
                }}
                style={{
                  minWidth: '180px',
                  minHeight: '42px',
                  borderRadius: '999px',
                  border: 'none',
                  background: size ? 'var(--kumkum)' : '#cfc9c2',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  cursor: size ? 'pointer' : 'not-allowed',
                  transition: 'background-color 180ms ease',
                }}
              >
                {size ? 'Add to bag' : 'Select a size'}
              </button>

              <button
                type="button"
                className={`icon-circle-btn ${isWishlisted(selected.id) ? 'is-active' : ''}`}
                aria-label={isWishlisted(selected.id) ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() =>
                  toggleWishlist({
                    id: selected.id,
                    name: selected.name,
                    subtitle: selected.kindLabel,
                    price: selected.price,
                    image: selected.image,
                  })
                }
                style={{ width: '40px', height: '40px' }}
              >
                <HeartIcon size={15} filled={isWishlisted(selected.id)} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAvail((a) => !a)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: '1px solid #17120e',
                padding: '2px 0',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
              }}
            >
              See availability
            </button>
            {showAvail && (
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                In stock at our Kanchipuram flagship · 4 pieces ready for dispatch. (Demo inventory)
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
