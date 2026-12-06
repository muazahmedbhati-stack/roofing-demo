import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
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

export default function App() {
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isCookieModalOpen, setIsCookieModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');
  const [lenis, setLenis] = useState(null);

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
      <Header onOpenEstimate={handleOpenEstimate} />

      <main>
        <HeroAssembly onOpenEstimate={handleOpenEstimate} lenisInstance={lenis} />
        <SectionCraft />
        <SectionMaterials onOpenEstimate={handleOpenEstimate} />
        <SectionProjects onOpenEstimate={handleOpenEstimate} />
        <SectionProcess onOpenEstimate={handleOpenEstimate} />
        <SectionFaq onOpenEstimate={handleOpenEstimate} />
        <SectionEstimate />
      </main>

      <Footer
        onOpenEstimate={handleOpenEstimate}
        onOpenCookies={() => setIsCookieModalOpen(true)}
      />

      <EstimateModal
        isOpen={isEstimateModalOpen}
        onClose={() => setIsEstimateModalOpen(false)}
        initialService={initialService}
      />

      <CookieConsent
        isOpenExternal={isCookieModalOpen}
        onCloseExternal={() => setIsCookieModalOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
