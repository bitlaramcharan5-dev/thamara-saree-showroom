import React, { useEffect, useRef, useState } from 'react';
import { NAV_SECTIONS } from '../data/brand';
import { useShop } from '../store/useShopStore';
import { ArrowRight, BagIcon, CloseIcon, HeartIcon, ThamaraCrest } from './Icons';

export const FloatingNav: React.FC = () => {
  const { bagCount, wishlistCount, openBag, openWishlist, openStoreModal, lastAddedTick } = useShop();
  const [activeId, setActiveId] = useState('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 60 });
  const [pulseBag, setPulseBag] = useState(false);

  const lastScrollY = useRef(0);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const linksWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (lastAddedTick === 0) return;
    setPulseBag(true);
    const t = window.setTimeout(() => setPulseBag(false), 450);
    return () => window.clearTimeout(t);
  }, [lastAddedTick]);

  // Hide on scroll down, return on scroll up + track progress & active section (Pseudocode 7)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / docH)));

      if (y < 90) {
        setHidden(false);
      } else if (y - lastScrollY.current > 10 && !menuOpen) {
        setHidden(true);
      } else if (lastScrollY.current - y > 10) {
        setHidden(false);
      }
      lastScrollY.current = y;

      const probeY = y + window.innerHeight * 0.45;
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
  }, [menuOpen]);

  // Update sliding gold pill position
  useEffect(() => {
    const targetId = hoveredId ?? activeId;
    const el = linkRefs.current[targetId];
    const parent = linksWrapRef.current;
    if (el && parent) {
      const pRect = parent.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      setPillStyle({ left: eRect.left - pRect.left, width: eRect.width });
    }
  }, [activeId, hoveredId]);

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
          top: '14px',
          left: '50%',
          transform: hidden ? 'translate(-50%, -135%)' : 'translate(-50%, 0)',
          transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
          zIndex: 60,
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '6px 8px 6px 12px',
          borderRadius: '999px',
          background: 'rgba(32, 18, 22, 0.62)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(226, 182, 92, 0.42)',
          boxShadow: '0 14px 40px rgba(10, 4, 6, 0.36), inset 0 1px 0 rgba(255,255,255,0.14)',
          maxWidth: 'calc(100vw - 24px)',
        }}
      >
        {/* Scroll progress hairline along bottom of pill */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '22px',
            right: '22px',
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
              background: 'linear-gradient(90deg, #b8862f, #f5d887)',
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
          aria-label="Go to top"
          style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
        >
          <ThamaraCrest width={72} />
        </a>

        {/* Desktop navigation links with sliding gold pill */}
        <nav
          className="fnav__links"
          aria-label="Primary sections"
          ref={linksWrapRef}
          onMouseLeave={() => setHoveredId(null)}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '2px',
              bottom: '2px',
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #f3d280 0%, #c89438 100%)',
              transition: 'left 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              boxShadow: '0 4px 14px rgba(184, 134, 47, 0.38)',
              pointerEvents: 'none',
            }}
          />
          {NAV_SECTIONS.map((sec) => {
            const isHighlighted = (hoveredId ?? activeId) === sec.id;
            return (
              <a
                key={sec.id}
                ref={(el) => {
                  linkRefs.current[sec.id] = el;
                }}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(sec.id);
                }}
                onMouseEnter={() => setHoveredId(sec.id)}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: '7px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  color: isHighlighted ? '#1a1109' : 'rgba(255, 248, 236, 0.88)',
                  transition: 'color 180ms ease',
                }}
              >
                {sec.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.18)',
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
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.18)',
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
                  background: '#8e1b2c',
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
            style={{ marginLeft: '2px' }}
          >
            <span>Visit the Store</span>
            <span className="pill-btn__circle">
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
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.22)',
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

      {/* Full-screen glass mobile menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 58,
            background: 'rgba(20, 10, 12, 0.92)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '80px 24px 48px',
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
                fontSize: '1.55rem',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                padding: '8px 18px',
                animation: `navItemUp 360ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 35}ms both`,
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
