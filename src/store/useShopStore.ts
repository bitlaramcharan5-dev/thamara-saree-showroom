import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export interface ShopItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  meta?: string;
  discountPercent?: number;
}

export interface BagItem extends ShopItem {
  qty: number;
}

interface ShopContextValue {
  bag: BagItem[];
  wishlist: ShopItem[];
  bagCount: number;
  wishlistCount: number;
  bagTotal: number;
  bagDrawerOpen: boolean;
  wishlistDrawerOpen: boolean;
  storeModalOpen: boolean;
  toast: string | null;
  lastAddedTick: number;
  addToBag: (item: ShopItem) => void;
  addBundleToBag: (items: ShopItem[], bundleLabel: string, discountPercent: number) => void;
  updateQty: (id: string, delta: number) => void;
  removeFromBag: (id: string) => void;
  clearBag: () => void;
  toggleWishlist: (item: ShopItem) => void;
  isWishlisted: (id: string) => boolean;
  openBag: () => void;
  openWishlist: () => void;
  openStoreModal: () => void;
  closeAllOverlays: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<ShopItem[]>([]);
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lastAddedTick, setLastAddedTick] = useState(0);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const addToBag = useCallback((item: ShopItem) => {
    setBag((prev) => {
      const existing = prev.find((b) => b.id === item.id);
      if (existing) {
        return prev.map((b) => (b.id === item.id ? { ...b, qty: b.qty + 1 } : b));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setLastAddedTick((t) => t + 1);
    showToast(`Added ${item.name} to bag`);
  }, [showToast]);

  const addBundleToBag = useCallback(
    (items: ShopItem[], bundleLabel: string, discountPercent: number) => {
      const factor = 1 - discountPercent / 100;
      setBag((prev) => {
        const next = [...prev];
        for (const item of items) {
          const discountedPrice = Math.round(item.price * factor);
          const id = `${item.id}-bundle`;
          const idx = next.findIndex((b) => b.id === id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({
              ...item,
              id,
              price: discountedPrice,
              discountPercent,
              meta: item.meta ? `${item.meta} · ${bundleLabel}` : bundleLabel,
              qty: 1,
            });
          }
        }
        return next;
      });
      setLastAddedTick((t) => t + 1);
      showToast(`${bundleLabel} added (${discountPercent}% off)`);
    },
    [showToast],
  );

  const updateQty = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const removeFromBag = useCallback((id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const toggleWishlist = useCallback(
    (item: ShopItem) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === item.id);
        if (exists) {
          showToast(`Removed ${item.name} from wishlist`);
          return prev.filter((w) => w.id !== item.id);
        }
        showToast(`Saved ${item.name} to wishlist`);
        return [...prev, item];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.some((w) => w.id === id),
    [wishlist],
  );

  const openBag = useCallback(() => {
    setWishlistDrawerOpen(false);
    setStoreModalOpen(false);
    setBagDrawerOpen(true);
  }, []);

  const openWishlist = useCallback(() => {
    setBagDrawerOpen(false);
    setStoreModalOpen(false);
    setWishlistDrawerOpen(true);
  }, []);

  const openStoreModal = useCallback(() => {
    setBagDrawerOpen(false);
    setWishlistDrawerOpen(false);
    setStoreModalOpen(true);
  }, []);

  const closeAllOverlays = useCallback(() => {
    setBagDrawerOpen(false);
    setWishlistDrawerOpen(false);
    setStoreModalOpen(false);
  }, []);

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.qty, 0), [bag]);
  const bagTotal = useMemo(() => bag.reduce((sum, item) => sum + item.price * item.qty, 0), [bag]);
  const wishlistCount = wishlist.length;

  const value = useMemo<ShopContextValue>(
    () => ({
      bag,
      wishlist,
      bagCount,
      wishlistCount,
      bagTotal,
      bagDrawerOpen,
      wishlistDrawerOpen,
      storeModalOpen,
      toast,
      lastAddedTick,
      addToBag,
      addBundleToBag,
      updateQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      openBag,
      openWishlist,
      openStoreModal,
      closeAllOverlays,
    }),
    [
      bag,
      wishlist,
      bagCount,
      wishlistCount,
      bagTotal,
      bagDrawerOpen,
      wishlistDrawerOpen,
      storeModalOpen,
      toast,
      lastAddedTick,
      addToBag,
      addBundleToBag,
      updateQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      openBag,
      openWishlist,
      openStoreModal,
      closeAllOverlays,
    ],
  );

  return React.createElement(ShopContext.Provider, { value }, children);
};

export const useShop = (): ShopContextValue => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
};
