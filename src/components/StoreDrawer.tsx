import React, { useEffect, useState } from 'react';
import { BRAND, formatINR } from '../data/brand';
import { useShop } from '../store/useShopStore';
import { CloseIcon, MinusIcon, PlusIcon, ThamaraCrest } from './Icons';

export const StoreDrawer: React.FC = () => {
  const {
    bag,
    wishlist,
    bagTotal,
    bagDrawerOpen,
    wishlistDrawerOpen,
    storeModalOpen,
    toast,
    updateQty,
    removeFromBag,
    clearBag,
    addToBag,
    toggleWishlist,
    closeAllOverlays,
  } = useShop();

  const [demoCheckedOut, setDemoCheckedOut] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAllOverlays();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeAllOverlays]);

  useEffect(() => {
    if (!bagDrawerOpen) setDemoCheckedOut(false);
  }, [bagDrawerOpen]);

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: 'calc(var(--ribbon-h) + 18px)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 95,
            padding: '10px 20px',
            borderRadius: '999px',
            background: '#1a110c',
            color: '#f8e9c1',
            border: '1px solid rgba(226,182,92,0.55)',
            fontSize: '0.84rem',
            fontWeight: 600,
            boxShadow: '0 14px 36px rgba(0,0,0,0.34)',
            whiteSpace: 'nowrap',
          }}
        >
          {toast}
        </div>
      )}

      {/* Backdrop */}
      {(bagDrawerOpen || wishlistDrawerOpen || storeModalOpen) && (
        <div
          aria-hidden="true"
          onClick={closeAllOverlays}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 78,
            background: 'rgba(15, 8, 6, 0.48)',
            backdropFilter: 'blur(6px)',
          }}
        />
      )}

      {/* Bag Drawer */}
      {bagDrawerOpen && (
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          style={drawerStyle}
        >
          <div style={drawerHeaderStyle}>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
              Your Bag ({bag.reduce((s, i) => s + i.qty, 0)})
            </h2>
            <button type="button" className="icon-circle-btn" onClick={closeAllOverlays} aria-label="Close bag">
              <CloseIcon size={15} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {demoCheckedOut ? (
              <div style={{ padding: '32px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--kumkum)' }}>Thank you for exploring {BRAND.name}</div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                  This is a demo heritage showroom. Nothing was charged and no order was placed.
                </p>
                <button type="button" className="pill-btn" onClick={closeAllOverlays} style={{ margin: '10px auto 0' }}>
                  <span>Continue browsing</span>
                  <span className="pill-btn__circle">
                    <PlusIcon size={13} />
                  </span>
                </button>
              </div>
            ) : bag.length === 0 ? (
              <div style={{ padding: '48px 16px', textAlign: 'center', color: 'var(--muted)', fontSize: '0.92rem' }}>
                Your bag is empty. Add a silk from the hero, the rack, or weave three on the loom.
              </div>
            ) : (
              bag.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px 1fr',
                    gap: '12px',
                    paddingBottom: '14px',
                    borderBottom: '1px solid var(--border-hair)',
                  }}
                >
                  <div style={{ width: '64px', height: '82px', borderRadius: '8px', background: '#f5efe6', overflow: 'hidden' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.id)}
                        aria-label={`Remove ${item.name}`}
                        style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.1rem', padding: 0 }}
                      >
                        ×
                      </button>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{item.meta ?? item.subtitle}</span>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border-hair)', borderRadius: '999px', padding: '2px 6px' }}>
                        <button type="button" onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity" style={qtyBtnStyle}>
                          <MinusIcon size={12} />
                        </button>
                        <span className="tabular" style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: '16px', textAlign: 'center' }}>
                          {item.qty}
                        </span>
                        <button type="button" onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity" style={qtyBtnStyle}>
                          <PlusIcon size={12} />
                        </button>
                      </div>
                      <span className="tabular" style={{ fontWeight: 800, fontSize: '0.92rem' }}>
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {!demoCheckedOut && bag.length > 0 && (
            <div style={{ padding: '18px 22px 26px', borderTop: '1px solid var(--border-hair)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--muted)', fontWeight: 600 }}>Estimated total</span>
                <span className="tabular" style={{ fontSize: '1.4rem', fontWeight: 800 }}>{formatINR(bagTotal)}</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                Demo storefront: nothing is saved and no payment is processed.
              </div>
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  clearBag();
                  setDemoCheckedOut(true);
                }}
              >
                <span>Complete demo checkout</span>
                <span className="pill-btn__circle">
                  <PlusIcon size={14} />
                </span>
              </button>
            </div>
          )}
        </aside>
      )}

      {/* Wishlist Drawer */}
      {wishlistDrawerOpen && (
        <aside role="dialog" aria-modal="true" aria-label="Wishlist" style={drawerStyle}>
          <div style={drawerHeaderStyle}>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
              Saved Silks ({wishlist.length})
            </h2>
            <button type="button" className="icon-circle-btn" onClick={closeAllOverlays} aria-label="Close wishlist">
              <CloseIcon size={15} />
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {wishlist.length === 0 ? (
              <div style={{ padding: '48px 16px', textAlign: 'center', color: 'var(--muted)', fontSize: '0.92rem' }}>
                Tap any heart icon to keep a saree or styled look here.
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px 1fr',
                    gap: '12px',
                    paddingBottom: '14px',
                    borderBottom: '1px solid var(--border-hair)',
                  }}
                >
                  <div style={{ width: '64px', height: '82px', borderRadius: '8px', background: '#f5efe6', overflow: 'hidden' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                      <button type="button" onClick={() => toggleWishlist(item)} style={{ background: 'none', border: 'none', color: 'var(--muted)', padding: 0 }}>
                        ×
                      </button>
                    </div>
                    <span className="tabular" style={{ fontSize: '0.86rem', color: 'var(--kumkum)', fontWeight: 700 }}>
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      className="pill-btn pill-btn--sm pill-btn--outline"
                      onClick={() => addToBag(item)}
                      style={{ width: 'fit-content' }}
                    >
                      <span>Move to bag</span>
                      <span className="pill-btn__circle">
                        <PlusIcon size={12} />
                      </span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      )}

      {/* Visit the Store Modal */}
      {storeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visit ${BRAND.name} Flagship`}
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 82,
            width: 'min(480px, calc(100vw - 32px))',
            borderRadius: '24px',
            background: '#ffffff',
            color: 'var(--ink)',
            padding: '28px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.42)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <ThamaraCrest width={92} />
            <button type="button" className="icon-circle-btn" onClick={closeAllOverlays} aria-label="Close store dialog">
              <CloseIcon size={15} />
            </button>
          </div>
          <h2 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Visit our {BRAND.city} flagship
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.55 }}>
            {BRAND.address}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.88rem', padding: '14px', borderRadius: '14px', background: '#faf7f1' }}>
            <div><strong>Hours:</strong> {BRAND.hours}</div>
            <div><strong>Phone:</strong> {BRAND.phone}</div>
            <div><strong>Atelier:</strong> {BRAND.email}</div>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
            {BRAND.name} is a demo heritage silk brand created for interactive showcase purposes.
          </div>
        </div>
      )}
    </>
  );
};

const drawerStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,
  width: 'min(420px, 100vw)',
  background: '#ffffff',
  color: 'var(--ink)',
  zIndex: 82,
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '-20px 0 60px rgba(10, 6, 4, 0.24)',
};

const drawerHeaderStyle: React.CSSProperties = {
  padding: '20px 22px',
  borderBottom: '1px solid var(--border-hair)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};

const qtyBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  padding: '4px',
  display: 'inline-flex',
  alignItems: 'center',
  color: 'var(--ink)',
};
