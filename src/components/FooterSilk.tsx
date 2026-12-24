import React, { useState } from 'react';
import { BRAND } from '../data/brand';
import { useShop } from '../store/useShopStore';
import { ArrowRight } from './Icons';

export const FooterSilk: React.FC = () => {
  const { openStoreModal } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
      style={{
        background: 'linear-gradient(180deg, #4b0c17 0%, #2a070d 100%)',
        color: '#f8efe0',
        paddingTop: 'clamp(56px, 6.5vw, 88px)',
        paddingBottom: 'calc(var(--ticker-h) + 34px)',
        paddingLeft: 'clamp(22px, 5vw, 68px)',
        paddingRight: 'clamp(22px, 5vw, 68px)',
        borderTop: '1px solid rgba(221, 169, 77, 0.36)',
      }}
    >
      <div style={{ maxWidth: '1380px', margin: '0 auto' }}>
        <div
          className="footer__grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(260px, 1.4fr) repeat(3, minmax(130px, 0.7fr))',
            gap: '34px 28px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(242, 223, 179, 0.16)',
          }}
        >
          <div className="footer__newsletter" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '2rem', letterSpacing: '0.14em', color: '#f3d58c' }}>
                {BRAND.name}
              </div>
              <div style={{ fontSize: '0.62rem', letterSpacing: '0.28em', color: 'rgba(243, 213, 140, 0.78)', marginTop: '2px' }}>
                {BRAND.subtitle} · {BRAND.foundedLabel}
              </div>
            </div>

            <p style={{ margin: 0, maxWidth: '340px', fontSize: '0.88rem', lineHeight: 1.56, color: 'rgba(248, 239, 224, 0.8)' }}>
              Handwoven silk sarees from the temple looms of Kanchipuram. Join our preview list for seasonal bridal drops.
            </p>

            {subscribed ? (
              <div style={{ fontSize: '0.88rem', color: '#f3d58c', fontWeight: 600 }}>
                Thank you — you are on the loom preview list. (Demo only)
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  maxWidth: '340px',
                  borderRadius: '999px',
                  border: '1px solid rgba(242, 223, 179, 0.34)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  padding: '4px 4px 4px 16px',
                }}
              >
                <label htmlFor="newsletter-email" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    fontSize: '0.84rem',
                    outline: 'none',
                    minWidth: 0,
                  }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '999px',
                    border: 'none',
                    background: '#e2b65c',
                    color: '#1b1108',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>

          <div>
            <h3 style={{ margin: '0 0 14px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e6c06d' }}>
              Collections
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem' }}>
              {[
                ['Six Moods', 'moods'],
                ['Try the Look', 'try-the-look'],
                ['Pick a Silk', 'pick-a-silk'],
                ['The Rack', 'the-rack'],
                ['The Bridal Edit', 'bridal'],
              ].map(([label, id]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(id);
                    }}
                    style={{ color: 'rgba(248, 239, 224, 0.85)', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 14px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e6c06d' }}>
              Stories
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem' }}>
              {[
                ['The Muse Film', 'the-muse'],
                ['The Muse Reels', 'reels'],
                ['The Weave', 'the-weave'],
              ].map(([label, id]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(id);
                    }}
                    style={{ color: 'rgba(248, 239, 224, 0.85)', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 14px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e6c06d' }}>
              Flagship
            </h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.84rem', lineHeight: 1.55, color: 'rgba(248, 239, 224, 0.8)' }}>
              {BRAND.address}
            </p>
            <p style={{ margin: '0 0 12px', fontSize: '0.82rem', color: 'rgba(248, 239, 224, 0.72)' }}>
              {BRAND.hours}
            </p>
            <button
              type="button"
              onClick={openStoreModal}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: '1px solid #e6c06d',
                color: '#f3d58c',
                fontSize: '0.8rem',
                fontWeight: 700,
                padding: '2px 0',
                cursor: 'pointer',
              }}
            >
              Book a private viewing
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '22px',
            fontSize: '0.76rem',
            color: 'rgba(248, 239, 224, 0.65)',
          }}
        >
          <span>{BRAND.copyright}</span>
          <span>Inspired by heritage Kanchipuram temple looms · Local showcase</span>
        </div>
      </div>
    </footer>
  );
};
