import React, { Suspense } from 'react';
import Hero from './components/Hero';
import StatsWall from './components/StatsWall';
import Transformation from './components/Transformation';
import Philosophy from './components/Philosophy';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import MouseSpotlight from './components/MouseSpotlight';
import NoiseOverlay from './components/NoiseOverlay';

// Loading fallback
const Loading: React.FC = () => (
  <div className="h-screen w-full bg-black flex items-center justify-center">
    <div className="font-bebas text-4xl text-blood-red animate-pulse">LOADING IRON...</div>
  </div>
);

function App() {
  return (
    <div className="bg-black-void min-h-screen text-white selection:bg-blood-red selection:text-white">
      <MouseSpotlight />
      <NoiseOverlay />
      
      <main className="relative z-10">
        <Suspense fallback={<Loading />}>
          <Hero />
          <StatsWall />
          <Transformation />
          <Philosophy />
          <SocialProof />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
