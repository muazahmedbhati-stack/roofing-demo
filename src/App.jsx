import React, { useState, useEffect, useMemo } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import Header from './components/Header';
import HeroAssembly from './components/HeroAssembly';
import SectionCraft from './components/SectionCraft';
import SectionMaterials from './components/SectionMaterials';
import SectionProjects from './components/SectionProjects';
import SectionProcess from './components/SectionProcess';
import SectionFaq from './components/SectionFaq';
import SectionEstimate from './components/SectionEstimate';
import Footer from './components/Footer';
import EstimateModal from './components/EstimateModal';
import CookieConsent from './components/CookieConsent';
import { REGIONS, getSiteBrandConfig } from './config/siteConfig';

export default function App() {
  const siteBrand = useMemo(() => getSiteBrandConfig(), []);
  const [regionKey, setRegionKey] = useState(siteBrand.initialRegion);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isCookieModalOpen, setIsCookieModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');
  const [lenis, setLenis] = useState(null);

  const region = REGIONS[regionKey] || REGIONS.us;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.title = `${siteBrand.brand} — Architectural Roofing & Copperwork | ${siteBrand.city}`;
  }, [siteBrand]);

  useEffect(() => {
    const lenisInstance = new Lenis({
      lerp: 0.085,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
      infinite: false,
    });

    setLenis(lenisInstance);

    let rafId;
    function raf(time) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const id = target.getAttribute('href');
        if (id && id !== '#') {
          const element = document.querySelector(id);
          if (element) {
            e.preventDefault();
            lenisInstance.scrollTo(element, { offset: -68, duration: 1.0 });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenisInstance.destroy();
    };
  }, []);

  const handleOpenEstimate = (service = '4K Drone Audit & Estimate') => {
    setInitialService(typeof service === 'string' ? service : '4K Drone Audit & Estimate');
    setIsEstimateModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-carbon-950 font-sans">
        {/* Global Scroll Progress Rail */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-copper-400 origin-left z-[60] pointer-events-none"
        />

        <Header
          onOpenEstimate={handleOpenEstimate}
          siteBrand={siteBrand}
          regionKey={regionKey}
          onChangeRegion={setRegionKey}
        />

        <main>
          <HeroAssembly
            onOpenEstimate={handleOpenEstimate}
            lenisInstance={lenis}
            siteBrand={siteBrand}
          />
          <SectionCraft />
          <SectionMaterials
            onOpenEstimate={handleOpenEstimate}
            region={region}
            regionKey={regionKey}
            onChangeRegion={setRegionKey}
          />
          <SectionProjects onOpenEstimate={handleOpenEstimate} />
          <SectionProcess onOpenEstimate={handleOpenEstimate} />
          <SectionFaq onOpenEstimate={handleOpenEstimate} region={region} />
          <SectionEstimate siteBrand={siteBrand} region={region} />
        </main>

        <Footer
          onOpenEstimate={handleOpenEstimate}
          onOpenCookies={() => setIsCookieModalOpen(true)}
          siteBrand={siteBrand}
          regionKey={regionKey}
          onChangeRegion={setRegionKey}
        />

        <EstimateModal
          isOpen={isEstimateModalOpen}
          onClose={() => setIsEstimateModalOpen(false)}
          initialService={initialService}
          siteBrand={siteBrand}
          region={region}
        />

        <CookieConsent
          isOpenExternal={isCookieModalOpen}
          onCloseExternal={() => setIsCookieModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
