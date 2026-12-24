import React from 'react';
import { BRAND } from '../data/brand';
import { ArrowUpRight } from './Icons';

export const HeroSilk: React.FC = () => {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="noolam-hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'min(100dvh, 880px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        paddingBottom: 'calc(var(--ticker-h) + clamp(36px, 5vw, 68px))',
        paddingTop: '120px',
        paddingLeft: 'clamp(22px, 5vw, 72px)',
        paddingRight: 'clamp(22px, 5vw, 72px)',
        background: '#1c0907',
      }}
    >
      <img
        src="/images/hero-showroom.webp"
        alt="THAMARA Kanchipuram heritage silk showroom with crimson and teal Kanjivaram drapes"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '72% center',
          zIndex: 0,
          animation: 'kenBurnsSlow 28s ease-in-out infinite',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(90deg, rgba(22,7,5,0.82) 0%, rgba(34,12,8,0.48) 48%, rgba(22,7,5,0.12) 78%, rgba(18,6,4,0.28) 100%), linear-gradient(180deg, rgba(22,8,6,0.38) 0%, rgba(22,8,6,0) 35%, rgba(22,8,6,0.62) 100%)',
        }}
      />

      <div
        className="noolam-hero__copy"
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '720px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '18px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '9px',
            padding: '7px 16px',
            borderRadius: '999px',
            background: 'rgba(28, 13, 10, 0.54)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(235, 200, 128, 0.44)',
            color: '#f7ead0',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '999px',
              background: '#e5b85b',
              flexShrink: 0,
            }}
          />
          <span>{BRAND.heroEyebrow}</span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(2.9rem, 6.2vw, 5.45rem)',
            fontWeight: 800,
            letterSpacing: '-0.038em',
            lineHeight: 0.98,
            color: '#ffffff',
            textShadow: '0 8px 30px rgba(0, 0, 0, 0.38)',
          }}
        >
          Woven for the Divine.
        </h1>

        <p
          style={{
            margin: 0,
            maxWidth: '510px',
            fontSize: 'clamp(0.95rem, 1.3vw, 1.08rem)',
            lineHeight: 1.56,
            color: 'rgba(255, 248, 236, 0.92)',
            fontWeight: 500,
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.35)',
          }}
        >
          {BRAND.heroCopy}
        </p>

        <div
          className="noolam-hero__ctas"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginTop: '6px',
          }}
        >
          <button
            type="button"
            className="pill-btn"
            onClick={() => scrollTo('#try-the-look')}
            style={{
              minHeight: '52px',
              borderColor: 'rgba(242, 223, 179, 0.48)',
              padding: '7px 7px 7px 26px',
            }}
          >
            <span>Try the Look</span>
            <span className="pill-btn__circle" style={{ width: '36px', height: '36px' }}>
              <ArrowUpRight size={15} />
            </span>
          </button>

          <button
            type="button"
            className="pill-btn pill-btn--light"
            onClick={() => scrollTo('#the-rack')}
            style={{
              minHeight: '52px',
              padding: '7px 7px 7px 26px',
            }}
          >
            <span>Browse the Rack</span>
            <span className="pill-btn__circle" style={{ width: '36px', height: '36px' }}>
              <ArrowUpRight size={15} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
