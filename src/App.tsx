import React from 'react';
import { ShopProvider } from './store/useShopStore';
import { FloatingNav } from './components/FloatingNav';
import { HeroSilk } from './components/HeroSilk';
import { SixMoods } from './components/SixMoods';
import { TryTheLook } from './components/TryTheLook';
import { PickASilk } from './components/PickASilk';
import { TheRack } from './components/TheRack';
import { MuseFilm } from './components/MuseFilm';
import { SilkInMotion } from './components/SilkInMotion';
import { BridalCollection } from './components/BridalCollection';
import { TheLoom } from './components/TheLoom';
import { FooterSilk } from './components/FooterSilk';
import { JellyRibbon } from './components/JellyRibbon';
import { StoreDrawer } from './components/StoreDrawer';

export const App: React.FC = () => {
  return (
    <ShopProvider>
      <FloatingNav />
      <main id="main-content">
        <HeroSilk />
        <SixMoods />
        <TryTheLook />
        <PickASilk />
        <TheRack />
        <MuseFilm />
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
