import React, { useEffect, useRef, useState } from 'react';
import { formatINR } from '../data/brand';
import { LOOM_SILKS, type LoomSilk } from '../data/sarees';
import { useShop } from '../store/useShopStore';
import { ArrowUpRight } from './Icons';

interface WovenRow {
  border: LoomSilk;
  body: LoomSilk;
  pallu: LoomSilk;
  phase: number;
}

export const TheLoom: React.FC = () => {
  const { addBundleToBag } = useShop();
  const [borderSilk, setBorderSilk] = useState<LoomSilk | null>(LOOM_SILKS[0]);
  const [bodySilk, setBodySilk] = useState<LoomSilk | null>(LOOM_SILKS[3]);
  const [palluSilk, setPalluSilk] = useState<LoomSilk | null>(null);
  const [finished, setFinished] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shuttleXRef = useRef(0.15);
  const shuttleTargetRef = useRef(0.85);
  const rowsRef = useRef<WovenRow[]>([]);
  const configRef = useRef({
    border: borderSilk ?? LOOM_SILKS[0],
    body: bodySilk ?? LOOM_SILKS[3],
    pallu: palluSilk ?? LOOM_SILKS[5],
  });
  configRef.current = {
    border: borderSilk ?? LOOM_SILKS[0],
    body: bodySilk ?? LOOM_SILKS[3],
    pallu: palluSilk ?? LOOM_SILKS[5],
  };

  // Seed initial cloth rows so the loom always looks richly alive
  useEffect(() => {
    if (rowsRef.current.length === 0) {
      for (let i = 0; i < 64; i++) {
        rowsRef.current.push({
          border: i < 24 ? LOOM_SILKS[8] : LOOM_SILKS[0],
          body: i < 20 ? LOOM_SILKS[8] : i < 38 ? LOOM_SILKS[2] : LOOM_SILKS[3],
          pallu: LOOM_SILKS[5],
          phase: i,
        });
      }
    }
  }, []);

  // Draw the wooden handloom with row-memory cloth hanging over the front beam (Pseudocode 17)
  useEffect(() => {
    if (finished) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let tickCount = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);
      tickCount += 1;

      // Move flying brass shuttle smoothly
      shuttleXRef.current += (shuttleTargetRef.current - shuttleXRef.current) * 0.085;
      if (tickCount % 34 === 0) {
        const cfg = configRef.current;
        rowsRef.current.unshift({
          border: cfg.border,
          body: cfg.body,
          pallu: cfg.pallu,
          phase: tickCount,
        });
        if (rowsRef.current.length > 72) rowsRef.current.pop();
        shuttleTargetRef.current = shuttleTargetRef.current > 0.5 ? 0.12 : 0.88;
      }

      const woodDark = '#4a2b17';
      const woodMid = '#7d4d2c';
      const woodLight = '#a86e44';

      // Rear upright wooden loom frame
      ctx.fillStyle = woodMid;
      ctx.fillRect(w * 0.16, h * 0.04, w * 0.045, h * 0.88);
      ctx.fillRect(w * 0.795, h * 0.04, w * 0.045, h * 0.88);
      ctx.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.055);

      // Horizontal wooden beater reed
      ctx.fillStyle = woodDark;
      ctx.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.036);

      // Converging taut warp threads leading back into the room
      const warpCount = 56;
      const topLeft = w * 0.22;
      const topRight = w * 0.78;
      const botLeft = w * 0.08;
      const botRight = w * 0.92;
      for (let i = 0; i < warpCount; i++) {
        const u = i / (warpCount - 1);
        const x1 = topLeft + (topRight - topLeft) * u;
        const x2 = botLeft + (botRight - botLeft) * u;
        const inBorder = u < 0.13 || u > 0.87;
        ctx.strokeStyle = inBorder
          ? configRef.current.border.zariHex
          : i % 3 === 0
            ? configRef.current.body.stripeHex
            : configRef.current.body.baseHex;
        ctx.lineWidth = Math.max(1.2, 2.2 * dpr);
        ctx.beginPath();
        ctx.moveTo(x1, h * 0.11);
        ctx.lineTo(x2, h * 0.43);
        ctx.stroke();
      }

      // Front wooden breast beam
      const beamGrad = ctx.createLinearGradient(0, h * 0.41, 0, h * 0.48);
      beamGrad.addColorStop(0, woodLight);
      beamGrad.addColorStop(0.55, woodMid);
      beamGrad.addColorStop(1, woodDark);
      ctx.fillStyle = beamGrad;
      ctx.fillRect(w * 0.02, h * 0.41, w * 0.96, h * 0.07);

      // Flying brass shuttle
      const sx = w * (0.06 + shuttleXRef.current * 0.88);
      const sy = h * 0.36;
      ctx.fillStyle = '#a36535';
      ctx.beginPath();
      ctx.ellipse(sx, sy, 36 * dpr, 11 * dpr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f3d280';
      ctx.fillRect(sx - 12 * dpr, sy - 4 * dpr, 24 * dpr, 8 * dpr);

      // Hanging woven cloth — each row remembers the silk it was woven in!
      const clothLeft = w * 0.09;
      const clothRight = w * 0.91;
      const clothW = clothRight - clothLeft;
      const clothTop = h * 0.44;
      const rowH = (h * 0.56) / 60;
      const rows = rowsRef.current;

      for (let i = 0; i < Math.min(rows.length, 62); i++) {
        const row = rows[i];
        const y = clothTop + i * rowH;
        const borderW = clothW * 0.11;
        const sway = Math.sin(i * 0.14 + tickCount * 0.02) * 3.5 * dpr;

        // Body
        ctx.fillStyle = i % 2 === 0 ? row.body.baseHex : row.body.stripeHex;
        ctx.fillRect(clothLeft + borderW + sway, y, clothW - borderW * 2, rowH + 1);

        // Checks or zari dots along row
        if (row.body.pattern === 'checks' && i % 6 < 2) {
          ctx.fillStyle = row.body.zariHex;
          ctx.globalAlpha = 0.55;
          for (let k = 1; k < 10; k++) {
            ctx.fillRect(clothLeft + borderW + ((clothW - borderW * 2) * k) / 10 + sway, y, 8 * dpr, rowH + 1);
          }
          ctx.globalAlpha = 1;
        }

        // Left & right woven zari borders
        ctx.fillStyle = row.border.baseHex;
        ctx.fillRect(clothLeft + sway, y, borderW, rowH + 1);
        ctx.fillRect(clothRight - borderW + sway, y, borderW, rowH + 1);

        ctx.fillStyle = row.border.zariHex;
        ctx.fillRect(clothLeft + borderW - 6 * dpr + sway, y, 5 * dpr, rowH + 1);
        ctx.fillRect(clothRight - borderW + sway, y, 5 * dpr, rowH + 1);
      }

      // Soft curved fold highlights across hanging cloth
      const sheen = ctx.createLinearGradient(clothLeft, 0, clothRight, 0);
      sheen.addColorStop(0, 'rgba(0,0,0,0.22)');
      sheen.addColorStop(0.28, 'rgba(255,255,255,0.08)');
      sheen.addColorStop(0.54, 'rgba(0,0,0,0.14)');
      sheen.addColorStop(0.78, 'rgba(255,255,255,0.1)');
      sheen.addColorStop(1, 'rgba(0,0,0,0.26)');
      ctx.fillStyle = sheen;
      ctx.fillRect(clothLeft, clothTop, clothW, h - clothTop);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [finished]);

  const handleSelectSilk = (silk: LoomSilk) => {
    if (!borderSilk) {
      setBorderSilk(silk);
    } else if (!bodySilk) {
      setBodySilk(silk);
    } else if (!palluSilk) {
      setPalluSilk(silk);
      window.setTimeout(() => setFinished(true), 680);
    } else {
      setPalluSilk(silk);
    }
  };

  const resetLoom = () => {
    setBorderSilk(null);
    setBodySilk(null);
    setPalluSilk(null);
    setFinished(false);
  };

  const chosenList = [borderSilk, bodySilk, palluSilk].filter(Boolean) as LoomSilk[];
  const rawTotal = chosenList.reduce((s, item) => s + item.price, 0);
  const discountedTotal = Math.round(rawTotal * 0.9);
  const stepPrompt = !borderSilk
    ? 'Now a silk for the border'
    : !bodySilk
      ? 'Now a silk for the body'
      : !palluSilk
        ? 'Now a silk for the pallu'
        : 'Your saree, fresh off the loom';

  return (
    <section
      id="the-weave"
      className="noolam-section the-weave"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        shuttleTargetRef.current = Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / r.width));
      }}
      style={{
        paddingTop: 'clamp(56px, 6.5vw, 90px)',
        paddingBottom: 'clamp(56px, 6.5vw, 90px)',
        justifyContent: 'center',
        background: '#faf8f4',
        borderTop: '1px solid rgba(23,18,14,0.06)',
      }}
    >
      <div
        className="loom__grid"
        style={{
          maxWidth: '1480px',
          width: '100%',
          margin: '0 auto',
          padding: '0 clamp(20px, 4.5vw, 64px)',
          display: 'grid',
          gridTemplateColumns: 'minmax(290px, 0.78fr) minmax(0, 1.3fr)',
          gap: 'clamp(24px, 4vw, 60px)',
          alignItems: 'center',
        }}
      >
        {/* Left: Controls & 3-Slot Recipe */}
        <div className="loom__controls" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <p className="eyebrow">Weave your own</p>
            <h2 className="section-heading">
              Three silks,
              <br />
              <span className="shine-text--warm">one weave.</span>
            </h2>
            <p style={{ margin: '12px 0 0', fontSize: '0.94rem', color: 'var(--muted)', lineHeight: 1.55, maxWidth: '380px' }}>
              Move across the loom to throw the shuttle. Choose any three silks and take them home at 10% off.
            </p>
          </div>

          {/* Selected slots */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Border', silk: borderSilk, clear: () => { setBorderSilk(null); setFinished(false); } },
              { label: 'Body', silk: bodySilk, clear: () => { setBodySilk(null); setFinished(false); } },
              { label: 'Pallu', silk: palluSilk, clear: () => { setPalluSilk(null); setFinished(false); } },
            ].map((slot) => (
              <div
                key={slot.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--border-hair)',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '999px',
                      border: slot.silk ? `2px solid ${slot.silk.zariHex}` : '1.5px solid rgba(21,17,13,0.18)',
                      background: slot.silk ? slot.silk.baseHex : 'transparent',
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--muted)', marginRight: '10px' }}>{slot.label}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: slot.silk ? 700 : 500, color: slot.silk ? 'var(--ink)' : 'var(--muted)' }}>
                      {slot.silk ? slot.silk.name : 'Waiting for a silk'}
                    </span>
                  </div>
                </div>
                {slot.silk && (
                  <button
                    type="button"
                    aria-label={`Remove ${slot.label} silk`}
                    onClick={slot.clear}
                    style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.1rem', padding: '4px 6px' }}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Swatch Picker */}
          {!finished ? (
            <div>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '10px' }}>{stepPrompt}</div>
              <div className="loom__swatches" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {LOOM_SILKS.map((silk) => {
                  const badge =
                    borderSilk?.id === silk.id ? 1 : bodySilk?.id === silk.id ? 2 : palluSilk?.id === silk.id ? 3 : null;
                  return (
                    <button
                      key={silk.id}
                      type="button"
                      onClick={() => handleSelectSilk(silk)}
                      aria-label={`Select ${silk.name}`}
                      style={{
                        position: 'relative',
                        width: '44px',
                        height: '44px',
                        borderRadius: '999px',
                        border: badge ? '2.5px solid var(--kumkum)' : '2px solid rgba(21,17,13,0.12)',
                        padding: 0,
                        background: `linear-gradient(135deg, ${silk.baseHex} 0%, ${silk.stripeHex} 60%, ${silk.zariHex} 100%)`,
                        boxShadow: badge ? '0 0 0 2px #f2ce74' : '0 4px 10px rgba(21,17,13,0.12)',
                      }}
                    >
                      {badge && (
                        <span
                          className="tabular"
                          style={{
                            position: 'absolute',
                            top: '-5px',
                            right: '-4px',
                            width: '18px',
                            height: '18px',
                            borderRadius: '999px',
                            background: 'var(--kumkum)',
                            color: '#ffffff',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--kumkum)' }}>{stepPrompt}</div>
          )}

          {/* Pricing & Finish Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="tabular" style={{ fontSize: '1.85rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
                {formatINR(discountedTotal)}
              </span>
              {rawTotal > 0 && (
                <span className="tabular" style={{ fontSize: '0.96rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
                  {formatINR(rawTotal)}
                </span>
              )}
              {chosenList.length < 3 && (
                <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                  {3 - chosenList.length} more to weave
                </span>
              )}
            </div>

            {finished && (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() =>
                    addBundleToBag(
                      chosenList.map((s, i) => ({
                        id: `${s.id}-loom-${i}`,
                        name: s.name,
                        subtitle: i === 0 ? 'Loom Border' : i === 1 ? 'Loom Body' : 'Loom Pallu',
                        price: s.price,
                        image: s.swatchImage,
                      })),
                      'Custom 3-Silk Weave',
                      10,
                    )
                  }
                >
                  <span>Add all three to bag</span>
                  <span className="pill-btn__circle">
                    <ArrowUpRight size={14} />
                  </span>
                </button>
                <button type="button" className="pill-btn pill-btn--outline" onClick={resetLoom}>
                  <span>Weave another</span>
                  <span className="pill-btn__circle">
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Interactive Canvas Loom or Finished Floating Saree */}
        <div
          className="loom__stage"
          style={{
            position: 'relative',
            height: 'clamp(420px, 68dvh, 620px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {!finished ? (
            <canvas
              ref={canvasRef}
              aria-label="Interactive wooden handloom weaving your selected silks"
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          ) : (
            <div
              style={{
                width: 'min(520px, 92%)',
                aspectRatio: '4 / 3.4',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 34px 72px rgba(21,17,13,0.22)',
                display: 'flex',
                flexDirection: 'column',
                animation: 'liftSaree 760ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
                borderLeft: `24px solid ${borderSilk?.baseHex ?? '#8e1b2c'}`,
                borderRight: `24px solid ${borderSilk?.baseHex ?? '#8e1b2c'}`,
              }}
            >
              {/* Pallu Half */}
              <div
                style={{
                  flex: 1.15,
                  background: `linear-gradient(135deg, ${palluSilk?.baseHex ?? '#7d611b'} 0%, ${palluSilk?.stripeHex ?? '#b68f2c'} 100%)`,
                  borderBottom: `14px solid ${palluSilk?.zariHex ?? '#f3d280'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: palluSilk?.zariHex ?? '#f3d280',
                  fontFamily: 'var(--font-serif)',
                  letterSpacing: '0.24em',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                }}
              >
                ◆ ZARI PALLU ◆
              </div>
              {/* Body Half */}
              <div
                style={{
                  flex: 1,
                  background: `repeating-linear-gradient(90deg, ${bodySilk?.baseHex ?? '#2e6875'} 0 28px, ${bodySilk?.stripeHex ?? '#b94a2d'} 28px 46px)`,
                  position: 'relative',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, rgba(0,0,0,0.22), rgba(255,255,255,0.12) 45%, rgba(0,0,0,0.2))',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes liftSaree {
          from { opacity: 0; transform: translateY(36px) rotate(-3deg) scale(0.92); }
          to { opacity: 1; transform: translateY(-6px) rotate(1.5deg) scale(1); }
        }
      `}</style>
    </section>
  );
};
