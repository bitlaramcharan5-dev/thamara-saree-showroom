import React, { useEffect, useState } from 'react';
import { BRAND, NAV_SECTIONS } from '../data/brand';
import { useShop } from '../store/useShopStore';
import { ArrowRight, BagIcon, CloseIcon, HeartIcon } from './Icons';

export const FloatingNav: React.FC = () => {
  const { bagCount, wishlistCount, openBag, openWishlist, openStoreModal, lastAddedTick } = useShop();
  const [activeId, setActiveId] = useState('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pulseBag, setPulseBag] = useState(false);

  useEffect(() => {
    if (lastAddedTick === 0) return;
    setPulseBag(true);
    const t = window.setTimeout(() => setPulseBag(false), 450);
    return () => window.clearTimeout(t);
  }, [lastAddedTick]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / docH)));
      setScrolled(y > 60);

      const probeY = y + window.innerHeight * 0.4;
      let matched = 'home';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= probeY) matched = sec.id;
      }
      setActiveId(matched);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className="fnav"
        style={{
          position: 'fixed',
          top: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '18px',
          padding: '8px 10px 8px 20px',
          borderRadius: '999px',
          background: scrolled ? 'rgba(42, 18, 16, 0.9)' : 'rgba(66, 36, 22, 0.56)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: scrolled ? '1px solid rgba(221, 169, 77, 0.45)' : '1px solid rgba(242, 223, 179, 0.5)',
          boxShadow: scrolled
            ? '0 14px 36px rgba(18, 6, 8, 0.28)'
            : '0 10px 32px rgba(24, 10, 6, 0.22), inset 0 1px 0 rgba(255,255,255,0.18)',
          width: 'min(1260px, calc(100vw - 32px))',
          transition: 'background-color 240ms ease, border-color 240ms ease, box-shadow 240ms ease',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '28px',
            right: '28px',
            bottom: '-1px',
            height: '2px',
            borderRadius: '999px',
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress * 100}%`,
              background: 'linear-gradient(90deg, #b8842a, #f2d382)',
              transition: 'width 90ms linear',
            }}
          />
        </div>

        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          aria-label={`${BRAND.name} — Go to top`}
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            textDecoration: 'none',
            color: '#f8eed9',
            lineHeight: 1,
            flexShrink: 0,
            paddingRight: '6px',
          }}
        >
          <svg width="24" height="14" viewBox="0 0 36 20" fill="none" aria-hidden="true" style={{ marginBottom: '2px' }}>
            <path d="M18 1C15.5 5.5 15.5 11.5 18 15.5C20.5 11.5 20.5 5.5 18 1Z" stroke="#e4c27c" strokeWidth="1.35" />
            <path d="M18 15.5C13 13 9.5 8.5 8.5 4.5C12.5 5.5 16 9.5 18 15.5Z" stroke="#e4c27c" strokeWidth="1.2" />
            <path d="M18 15.5C23 13 26.5 8.5 27.5 4.5C23.5 5.5 20 9.5 18 15.5Z" stroke="#e4c27c" strokeWidth="1.2" />
            <path d="M4 15.5C9 14.5 13.5 15 18 16.5C22.5 15 27 14.5 32 15.5" stroke="#e4c27c" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.16rem', letterSpacing: '0.16em' }}>
            {BRAND.name}
          </span>
          <span style={{ fontSize: '0.46rem', fontWeight: 600, letterSpacing: '0.28em', color: '#e6ca8d', marginTop: '2px' }}>
            {BRAND.subtitle}
          </span>
        </a>

        <nav
          className="fnav__links"
          aria-label="Primary sections"
          onMouseLeave={() => setHoveredId(null)}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          {NAV_SECTIONS.map((sec) => {
            const isHighlighted = (hoveredId ?? activeId) === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(sec.id);
                }}
                onMouseEnter={() => setHoveredId(sec.id)}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: '8px 14px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  color: isHighlighted ? '#1a1109' : 'rgba(255, 249, 238, 0.92)',
                  background: isHighlighted ? 'linear-gradient(135deg, #f0d08a 0%, #d2a152 100%)' : 'transparent',
                  borderRadius: '999px',
                  boxShadow: isHighlighted ? '0 4px 12px rgba(184, 132, 42, 0.34)' : 'none',
                  transition: 'color 140ms ease, background 140ms ease',
                }}
              >
                {sec.label}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            style={{
              position: 'relative',
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.08)',
              color: '#faf5eb',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <HeartIcon size={15} filled={wishlistCount > 0} />
            {wishlistCount > 0 && (
              <span
                className="tabular"
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  minWidth: '17px',
                  height: '17px',
                  padding: '0 4px',
                  borderRadius: '999px',
                  background: '#e2b65c',
                  color: '#181008',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Shopping bag (${bagCount} items)`}
            style={{
              position: 'relative',
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.08)',
              color: '#faf5eb',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: pulseBag ? 'scale(1.18)' : 'scale(1)',
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <BagIcon size={15} />
            {bagCount > 0 && (
              <span
                className="tabular"
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  minWidth: '17px',
                  height: '17px',
                  padding: '0 4px',
                  borderRadius: '999px',
                  background: '#6e1020',
                  color: '#ffffff',
                  border: '1px solid #f2cf78',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openStoreModal}
            className="pill-btn pill-btn--sm fnav__store-cta"
            style={{
              minHeight: '42px',
              padding: '5px 5px 5px 18px',
              borderColor: 'rgba(242, 223, 179, 0.38)',
            }}
          >
            <span>Visit the Store</span>
            <span className="pill-btn__circle" style={{ width: '30px', height: '30px' }}>
              <ArrowRight size={13} />
            </span>
          </button>

          <button
            type="button"
            className="fnav__burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              display: 'none',
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.08)',
              color: '#faf5eb',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {menuOpen ? (
              <CloseIcon size={16} />
            ) : (
              <>
                <span style={{ width: '14px', height: '1.6px', background: 'currentColor', borderRadius: '2px' }} />
                <span style={{ width: '14px', height: '1.6px', background: 'currentColor', borderRadius: '2px' }} />
                <span style={{ width: '14px', height: '1.6px', background: 'currentColor', borderRadius: '2px' }} />
              </>
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 58,
            background: 'rgba(24, 10, 12, 0.94)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '84px 24px 52px',
          }}
        >
          {NAV_SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activeId === sec.id ? '#e2b65c' : '#faf5eb',
                fontSize: '1.5rem',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                padding: '9px 18px',
                animation: `navItemUp 340ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 35}ms both`,
              }}
            >
              {sec.label}
            </button>
          ))}
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              setMenuOpen(false);
              openStoreModal();
            }}
            style={{ marginTop: '18px' }}
          >
            <span>Visit the Store</span>
            <span className="pill-btn__circle">
              <ArrowRight size={14} />
            </span>
          </button>
        </div>
      )}

      <style>{`
        @keyframes navItemUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};
