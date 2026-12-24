import React, { useState, useCallback } from 'react';
import { ShopProvider } from './store/useShopStore';
import { OpeningOverlay } from './components/OpeningOverlay';
import { FloatingNav } from './components/FloatingNav';
import { HeroSilk } from './components/HeroSilk';
import { SixMoods } from './components/SixMoods';
import { TryTheLook } from './components/TryTheLook';
import { TheMuse } from './components/TheMuse';
import { ForeverSaree } from './components/ForeverSaree';
import { TheRack } from './components/TheRack';
import { SilkInMotion } from './components/SilkInMotion';
import { BridalCollection } from './components/BridalCollection';
import { TheLoom } from './components/TheLoom';
import { FooterSilk } from './components/FooterSilk';
import { JellyRibbon } from './components/JellyRibbon';
import { StoreDrawer } from './components/StoreDrawer';

export const App: React.FC = () => {
  const [openingDone, setOpeningDone] = useState(false);

  const handleOpeningDone = useCallback(() => {
    setOpeningDone(true);
  }, []);

  return (
    <ShopProvider>
      {!openingDone && <OpeningOverlay onComplete={handleOpeningDone} />}
      <FloatingNav />
      <main id="main-content">
        <HeroSilk />
        <SixMoods />
        <TryTheLook />
        <TheMuse />
        <ForeverSaree />
        <TheRack />
        <SilkInMotion />
        <BridalCollection />
        <TheLoom />
      </main>
      <FooterSilk />
      <JellyRibbon />
      <StoreDrawer />
    </ShopProvider>
  );
};

export default App;
