import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowUpRight, Menu, X, Globe } from 'lucide-react';
import { REGIONS } from '../config/siteConfig';

export default function Header({ onOpenEstimate, siteBrand, regionKey, onChangeRegion }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = ['craft', 'materials', 'portfolio', 'process', 'faq'];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: 'Craft', num: '01', href: '#craft' },
    { label: 'Systems', num: '02', href: '#materials' },
    { label: 'Work', num: '03', href: '#portfolio' },
    { label: 'Process', num: '04', href: '#process' },
    { label: 'FAQ', num: '05', href: '#faq' },
  ];

  const regionOrder = ['us', 'uk', 'eu', 'uae'];
  const currentRegion = REGIONS[regionKey] || REGIONS.us;
  const cycleRegion = () => {
    const idx = regionOrder.indexOf(regionKey);
    const nextKey = regionOrder[(idx + 1) % regionOrder.length];
    onChangeRegion(nextKey);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`transition-colors duration-300 ease-out py-3.5 ${
          !isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-carbon-950/10 text-carbon-950 shadow-fine'
            : 'bg-carbon-950/65 backdrop-blur-md border-b border-white/15 text-white'
        }`}
      >
        <div className="max-w-site mx-auto px-5 sm:px-10 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none shrink-0">
            <svg
              className={`w-6 h-6 transition-colors ${
                !isScrolled ? 'text-copper-600' : 'text-copper-400'
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M2 14L12 4L22 14" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 10.5V20H18V10.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <span className="font-display font-bold text-sm tracking-[0.22em] uppercase block leading-none">
                {siteBrand.brand}
              </span>
              <span
                className={`text-[9px] font-mono tracking-[0.18em] uppercase block mt-1 ${
                  !isScrolled ? 'text-stone-500' : 'text-stone-300'
                }`}
              >
                {siteBrand.city}
              </span>
            </div>
          </a>

          {/* Primary Navigation with Active Scroll Spy */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.num}
                  href={link.href}
                  className={`relative group flex items-baseline gap-1.5 text-[13px] font-sans font-medium transition-colors py-1 ${
                    !isScrolled
                      ? isActive
                        ? 'text-carbon-950 font-semibold'
                        : 'text-carbon-700 hover:text-carbon-950'
                      : isActive
                        ? 'text-white font-semibold'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  <span
                    className={`text-[10px] font-mono tabular-nums font-medium ${
                      !isScrolled ? 'text-copper-600' : 'text-copper-400'
                    }`}
                  >
                    {link.num}
                  </span>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        !isScrolled ? 'bg-copper-600' : 'bg-copper-400'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Controls: Region Switcher + Phone + CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              onClick={cycleRegion}
              title="Switch market currency and measurement unit"
              className={`px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] border flex items-center gap-1.5 transition-colors cursor-pointer ${
                !isScrolled
                  ? 'border-carbon-950/15 text-carbon-700 hover:border-copper-600 hover:text-copper-600'
                  : 'border-white/20 text-white/85 hover:border-copper-400 hover:text-copper-400'
              }`}
            >
              <Globe className="w-3 h-3" />
              <span>{currentRegion.short}</span>
            </button>

            <a
              href={siteBrand.phoneHref}
              className={`text-xs font-mono tabular-nums tracking-wide transition-colors ${
                !isScrolled
                  ? 'text-carbon-700 hover:text-copper-600'
                  : 'text-white/90 hover:text-copper-400'
              }`}
            >
              {siteBrand.phone}
            </a>

            <button
              onClick={() => onOpenEstimate()}
              className={`group px-5 py-2.5 text-xs font-display font-semibold tracking-wide transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                !isScrolled
                  ? 'bg-carbon-950 text-white hover:bg-copper-600'
                  : 'bg-copper-400 text-carbon-950 hover:bg-copper-300'
              }`}
            >
              <span>Book Drone Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={cycleRegion}
              aria-label="Switch currency and unit"
              className={`px-2.5 py-2 text-[10px] font-mono uppercase border cursor-pointer transition-colors ${
                !isScrolled
                  ? 'border-carbon-950/15 text-carbon-900'
                  : 'border-white/25 text-white'
              }`}
            >
              {currentRegion.code}
            </button>

            <button
              onClick={() => onOpenEstimate()}
              className={`px-3.5 py-2 text-[11px] font-display font-semibold tracking-wide cursor-pointer transition-colors ${
                !isScrolled
                  ? 'bg-carbon-950 text-white'
                  : 'bg-copper-400 text-carbon-950'
              }`}
            >
              Book Audit
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 border transition-colors cursor-pointer ${
                !isScrolled
                  ? 'border-carbon-950/15 text-carbon-950'
                  : 'border-white/25 text-white'
              }`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-white text-carbon-950 border-t border-carbon-950/10 px-5 py-5 space-y-4 shadow-editorial"
            >
              <div className="divide-y divide-carbon-950/10">
                {navLinks.map((link) => (
                  <a
                    key={link.num}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 text-sm font-sans font-medium text-carbon-900 hover:text-copper-600 transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-copper-600 tabular-nums">{link.num}</span>
                  </a>
                ))}
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={siteBrand.phoneHref}
                  className="w-full py-3 border border-carbon-950/15 text-carbon-900 font-mono text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-copper-600" />
                  <span>{siteBrand.phone}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEstimate();
                  }}
                  className="w-full py-3 bg-carbon-950 text-white font-display font-semibold text-xs tracking-wide flex items-center justify-center gap-2"
                >
                  <span>Book Free Drone Audit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
