import React, { useEffect, useRef, useState } from 'react';
import { MUSE_COLUMNS } from '../data/sarees';
import { ArrowUpRight } from './Icons';

export const MuseFilm: React.FC = () => {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);

    if (next) {
      // Gentle warm tanpura-inspired ambient fifth drone synthesized locally (no external audio URLs)
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        [146.83, 220.0, 293.66].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const g = ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.value = freq;
          filter.type = 'lowpass';
          filter.frequency.value = 520;
          g.gain.value = i === 0 ? 0.28 : 0.14;
          osc.connect(filter);
          filter.connect(g);
          g.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainRef.current = master;
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0.08, audioCtxRef.current.currentTime, 0.35);
      }
    } else if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.22);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const leftLoop = [...MUSE_COLUMNS.left, ...MUSE_COLUMNS.left];
  const rightLoop = [...MUSE_COLUMNS.right, ...MUSE_COLUMNS.right];

  return (
    <section
      id="the-muse"
      className="noolam-section muse-film"
      style={{
        background: '#ffffff',
        paddingTop: 'clamp(64px, 7vw, 100px)',
        paddingBottom: 'clamp(64px, 7vw, 100px)',
      }}
    >
      {/* Left & Right opposite-scrolling lifestyle columns */}
      <div className="muse-film__grid" style={{ position: 'relative', maxWidth: '1480px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(160px, 210px) 1fr minmax(160px, 210px)', gap: 'clamp(20px, 3.6vw, 52px)', alignItems: 'center' }}>
        {/* Left column scrolling UP */}
        <div
          className="muse-film__col"
          aria-hidden="true"
          style={{
            position: 'relative',
            height: '620px',
            overflow: 'hidden',
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', animation: 'verticalScrollUp 34s linear infinite' }}>
            {leftLoop.map((item, idx) => (
              <div
                key={`left-${idx}`}
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  boxShadow: '0 10px 26px rgba(23, 18, 14, 0.08)',
                }}
              >
                <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Center 16:9 gold-framed brand film */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '10px' }}>The Muse Film</p>
          <h2 className="section-heading" style={{ marginBottom: '30px' }}>
            Feel the <span className="gradient-heritage">drape</span>
          </h2>

          {/* Thin gold corner brackets frame */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '780px',
              padding: '12px',
            }}
          >
            {/* 4 L-shaped gold corner brackets */}
            <span aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '1.5px solid #c99a42', borderLeft: '1.5px solid #c99a42' }} />
            <span aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '1.5px solid #c99a42', borderRight: '1.5px solid #c99a42' }} />
            <span aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, width: '20px', height: '20px', borderBottom: '1.5px solid #c99a42', borderLeft: '1.5px solid #c99a42' }} />
            <span aria-hidden="true" style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '1.5px solid #c99a42', borderRight: '1.5px solid #c99a42' }} />

            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 9',
                borderRadius: '14px',
                overflow: 'hidden',
                background: '#2b1812',
                boxShadow: '0 22px 54px rgba(23, 18, 14, 0.16)',
              }}
            >
              <img
                src="/images/muse-film.webp"
                alt="THAMARA Kanjivaram bridal campaign film frame"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  animation: 'kenBurnsSlow 20s ease-in-out infinite',
                }}
              />

              {/* Subtle cinematic vignette */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 58%, rgba(20, 8, 5, 0.42) 100%)',
                }}
              />

              {/* Sound toggle pill matching screenshot 08 */}
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? 'Mute ambient sound' : 'Turn on ambient sound'}
                style={{
                  position: 'absolute',
                  bottom: '18px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 18px',
                  borderRadius: '999px',
                  background: soundOn ? 'rgba(110, 16, 32, 0.86)' : 'rgba(20, 10, 8, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  color: '#fff8ec',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: '2px', height: '10px' }} aria-hidden="true">
                  <span style={{ width: '2px', height: soundOn ? '9px' : '3px', background: '#e8bd63', borderRadius: '1px', transition: 'height 180ms ease' }} />
                  <span style={{ width: '2px', height: soundOn ? '5px' : '3px', background: '#e8bd63', borderRadius: '1px', transition: 'height 180ms ease' }} />
                  <span style={{ width: '2px', height: soundOn ? '10px' : '3px', background: '#e8bd63', borderRadius: '1px', transition: 'height 180ms ease' }} />
                </span>
                <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </div>

          <a
            href="#the-rack"
            className="pill-btn"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('the-rack')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{ marginTop: '24px', minHeight: '52px', padding: '7px 7px 7px 26px' }}
          >
            <span>Purchase the Collection</span>
            <span className="pill-btn__circle" style={{ width: '36px', height: '36px' }}>
              <ArrowUpRight size={15} />
            </span>
          </a>
        </div>

        {/* Right column scrolling DOWN */}
        <div
          className="muse-film__col"
          aria-hidden="true"
          style={{
            position: 'relative',
            height: '620px',
            overflow: 'hidden',
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', animation: 'verticalScrollDown 34s linear infinite' }}>
            {rightLoop.map((item, idx) => (
              <div
                key={`right-${idx}`}
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  boxShadow: '0 10px 26px rgba(23, 18, 14, 0.08)',
                }}
              >
                <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
