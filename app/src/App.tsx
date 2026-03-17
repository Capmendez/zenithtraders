import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './sections/HeroSection';
import TierStackSection from './sections/TierStackSection';
import TierSpotlightSection from './sections/TierSpotlightSection';
import AllTiersSection from './sections/AllTiersSection';
import PayoutSection from './sections/PayoutSection';
import PlatformSection from './sections/PlatformSection';
import FinalCTASection from './sections/FinalCTASection';
import Navigation from './components/Navigation';
import StickyCTA from './components/StickyCTA';
import ParticleBackground from './components/ParticleBackground';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-[#0B0B0D] min-h-screen">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sticky CTA */}
      <StickyCTA />
      
      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection className="z-10" />
        <TierStackSection className="z-20" />
        <TierSpotlightSection className="z-30" />
        <AllTiersSection className="z-40" />
        <PayoutSection className="z-50" />
        <PlatformSection className="z-60" />
        <FinalCTASection className="z-70" />
      </main>
    </div>
  );
}

export default App;
