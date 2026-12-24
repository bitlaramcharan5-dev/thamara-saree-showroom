import React from 'react';
import { BRAND } from '../data/brand';
import { MOOD_ARCHES } from '../data/sarees';

const GOPURAM_OUTER =
  'M 110 2 C 113 10 116 14 119 18 C 122 21 122 26 118 28 C 126 36 142 52 174 62 C 198 70 214 82 218 106 L 218 338 L 2 338 L 2 106 C 6 82 22 70 46 62 C 78 52 94 36 102 28 C 98 26 98 21 101 18 C 104 14 107 10 110 2 Z';

export const SixMoods: React.FC = () => {
  const scrollTo = (target: string) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="moods"
      className="noolam-section six-moods"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(64px, 7vw, 100px)',
        paddingBottom: 'clamp(60px, 6.5vw, 94px)',
      }}
    >
      <div className="noolam-inner">
        <div
          className="moods__header"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: 'clamp(36px, 4.5vw, 58px)',
          }}
        >
          <div>
            <p className="eyebrow">The {BRAND.name} Archive</p>
            <h2 className="section-heading">
              Six Moods. <span className="gradient-heritage">Timeless Drapes</span>
            </h2>
          </div>

          <p
            className="moods__sub"
            style={{
              margin: 0,
              maxWidth: '300px',
              textAlign: 'right',
              fontSize: '0.94rem',
              lineHeight: 1.56,
              color: 'var(--muted)',
            }}
          >
            Woven by hand, worn for a lifetime. Six silk stories, from quiet mornings to festive evenings.
          </p>
        </div>

        <div
          className="moods__grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
            gap: 'clamp(14px, 2vw, 30px)',
            alignItems: 'start',
          }}
        >
          {MOOD_ARCHES.map((arch) => {
            const clipId = `gopuram-clip-${arch.id}`;
            const gradId = `gopuram-gold-${arch.id}`;

            return (
              <button
                key={arch.id}
                type="button"
                className="gopuram-card"
                onClick={() => scrollTo(arch.target)}
                aria-label={`Explore ${arch.label}: ${arch.caption}`}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '14px',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  className="gopuram-frame"
                  style={{
                    width: '100%',
                    maxWidth: '198px',
                    aspectRatio: '220 / 340',
                    position: 'relative',
                    transition: 'filter 320ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <svg
                    viewBox="0 0 220 340"
                    width="100%"
                    height="100%"
                    style={{ overflow: 'visible', display: 'block' }}
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d9aa4e" />
                        <stop offset="48%" stopColor="#b9832c" />
                        <stop offset="100%" stopColor="#8c601c" />
                      </linearGradient>
                      <clipPath id={clipId}>
                        <path d="M 110 38 C 122 50 140 60 168 68 C 192 75 208 86 212 108 L 212 332 L 8 332 L 8 108 C 12 86 28 75 52 68 C 80 60 98 50 110 38 Z" />
                      </clipPath>
                    </defs>

                    <image
                      href={arch.backdrop}
                      x="4"
                      y="34"
                      width="212"
                      height="304"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#${clipId})`}
                    />

                    <rect
                      x="4"
                      y="240"
                      width="212"
                      height="96"
                      fill="rgba(22, 12, 8, 0.18)"
                      clipPath={`url(#${clipId})`}
                    />

                    <path
                      d={GOPURAM_OUTER}
                      fill="none"
                      stroke={`url(#${gradId})`}
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 110 36 C 123 48 141 59 170 67 C 194 74 209 85 213 107 L 213 333 L 7 333 L 7 107 C 11 85 26 74 50 67 C 79 59 97 48 110 36 Z"
                      fill="none"
                      stroke={`url(#${gradId})`}
                      strokeWidth="1.2"
                      opacity="0.88"
                    />
                    <circle cx="110" cy="4" r="2.6" fill="#cfa044" />
                  </svg>
                </div>

                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#231c17',
                    lineHeight: 1.4,
                    maxWidth: '150px',
                  }}
                >
                  {arch.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        .gopuram-card:hover {
          transform: translateY(-8px);
        }
        .gopuram-card:hover .gopuram-frame {
          filter: drop-shadow(0 18px 28px rgba(184, 132, 42, 0.28));
        }
      `}</style>
    </section>
  );
};
