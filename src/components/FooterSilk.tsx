import React, { useState } from 'react';
import { BRAND } from '../data/brand';
import { HERO_SILKS } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { SilkStageCanvas } from './SilkStageCanvas';

const MAROON = HERO_SILKS[1];

export const FooterSilk: React.FC = () => {
  const { openStoreModal } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [ptr, setPtr] = useState({ x: 0.5, y: 0.5 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="room room--dark"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPtr({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
      }}
      style={{
        minHeight: 'calc(92dvh - var(--ribbon-h))',
        justifyContent: 'space-between',
        position: 'relative',
        paddingTop: 'clamp(42px, 6vh, 68px)',
        paddingBottom: 'calc(var(--ribbon-h) + 28px)',
      }}
    >
      <SilkStageCanvas
        current={{
          warp: [0.46, 0.06, 0.12],
          weft: [0.3, 0.04, 0.09],
          border: [0.18, 0.02, 0.06],
          zari: MAROON.zari,
        }}
        pointerX={ptr.x}
        pointerY={ptr.y}
        variant="footer"
      />

      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          padding: '10px 16px 0',
          pointerEvents: 'none',
          transform: `translate3d(${(ptr.x - 0.5) * 10}px, 0, 0)`,
          transition: 'transform 260ms ease-out',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 'clamp(3.15rem, 14.5vw, 14.5rem)',
            lineHeight: 0.86,
            letterSpacing: '0.03em',
            background: 'repeating-linear-gradient(12deg, #f8e294 0px, #d19d36 3px, #fbe9ac 6px, #b88122 9px)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 14px 28px rgba(14, 2, 6, 0.52))',
            userSelect: 'none',
          }}
        >
          {BRAND.name}
        </div>
      </div>

      <div
        className="footer__grid"
        style={{
          position: 'relative',
          zIndex: 4,
          maxWidth: '1420px',
          width: '100%',
          margin: '0 auto',
          padding: '28px clamp(20px, 4.5vw, 64px) 58px',
          display: 'grid',
          gridTemplateColumns: 'minmax(240px, 1.35fr) repeat(4, minmax(120px, 0.72fr))',
          gap: '28px 24px',
          color: '#faf5eb',
        }}
      >
        <div className="footer__newsletter" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ margin: 0, fontSize: 'clamp(1.35rem, 2vw, 1.75rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.18 }}>
            Woven with heritage.
            <br />
            Draped for today.
          </h2>
          {subscribed ? (
            <div style={{ fontSize: '0.9rem', color: '#f5da88', fontWeight: 600 }}>
              Thank you — you are on the loom preview list. (Demo only.)
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                borderRadius: '999px',
                border: '1px solid rgba(255,248,236,0.42)',
                padding: '4px 4px 4px 16px',
                background: 'rgba(24,4,8,0.34)',
                maxWidth: '370px',
                width: '100%',
              }}
            >
              <label htmlFor="newsletter-email" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  paddingRight: '8px',
                  background: 'none',
                  border: 'none',
                  color: '#fffaf0',
                  fontSize: '0.82rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '9px 14px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#ffffff',
                  color: 'var(--kumkum)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div>
          <h3 style={{ margin: '0 0 12px', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,245,228,0.62)' }}>Shop</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', fontWeight: 600 }}>
            <li><button type="button" onClick={() => scrollTo('all-sarees')} style={linkBtnStyle}>Silk sarees</button></li>
            <li><button type="button" onClick={() => scrollTo('the-rack')} style={linkBtnStyle}>Half sarees</button></li>
            <li><button type="button" onClick={() => scrollTo('the-rack')} style={linkBtnStyle}>Full-sleeve blouses</button></li>
            <li><button type="button" onClick={() => scrollTo('the-rack')} style={linkBtnStyle}>Half-sleeve blouses</button></li>
          </ul>
        </div>

        <div>
          <h3 style={{ margin: '0 0 12px', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,245,228,0.62)' }}>Explore</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', fontWeight: 600 }}>
            <li><button type="button" onClick={() => scrollTo('moods')} style={linkBtnStyle}>Six moods</button></li>
            <li><button type="button" onClick={() => scrollTo('the-loom')} style={linkBtnStyle}>Craftsmanship</button></li>
            <li><button type="button" onClick={() => scrollTo('try-the-look')} style={linkBtnStyle}>Try the look</button></li>
            <li><button type="button" onClick={() => scrollTo('bridal')} style={linkBtnStyle}>Bridal collection</button></li>
          </ul>
        </div>

        <div>
          <h3 style={{ margin: '0 0 12px', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,245,228,0.62)' }}>Support</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', fontWeight: 600 }}>
            <li><button type="button" onClick={openStoreModal} style={linkBtnStyle}>Visit the store</button></li>
            <li><button type="button" onClick={openStoreModal} style={linkBtnStyle}>Contact us</button></li>
            <li><button type="button" onClick={openStoreModal} style={linkBtnStyle}>Shipping &amp; delivery</button></li>
          </ul>
        </div>

        <div>
          <h3 style={{ margin: '0 0 12px', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,245,228,0.62)' }}>House</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', fontWeight: 600 }}>
            <li><button type="button" onClick={() => scrollTo('reels')} style={linkBtnStyle}>Silk reels</button></li>
            <li><button type="button" onClick={() => scrollTo('the-muse')} style={linkBtnStyle}>The Muse</button></li>
            <li><button type="button" onClick={() => scrollTo('home')} style={linkBtnStyle}>Back to top</button></li>
          </ul>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '0 clamp(20px, 4.5vw, 64px)',
        }}
      >
        <div
          style={{
            padding: '5px 14px',
            borderRadius: '999px',
            background: 'rgba(20, 4, 8, 0.56)',
            color: 'rgba(255,248,236,0.9)',
            fontSize: '0.74rem',
            fontWeight: 600,
          }}
        >
          {BRAND.copyright}
        </div>
      </div>
    </footer>
  );
};

const linkBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  padding: 0,
  color: '#fffaf0',
  cursor: 'pointer',
  textAlign: 'left',
  fontWeight: 600,
  fontSize: '0.88rem',
};
