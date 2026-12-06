import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function SectionCraft() {
  const [activeAnnotation, setActiveAnnotation] = useState(0);

  const uspPillars = [
    {
      code: '01',
      title: '4K Thermal Twin',
      desc: 'Drone + infrared scan before tear-off.',
    },
    {
      code: '02',
      title: '20 oz. Copper Valleys',
      desc: 'Hand-braked, zero exposed fasteners.',
    },
    {
      code: '03',
      title: '100% W2 Artisans',
      desc: 'Salaried crews, zero subcontractors.',
    },
    {
      code: '04',
      title: '50-Yr Non-Prorated',
      desc: 'Transferable Golden Pledge® coverage.',
    },
  ];

  const annotations = [
    {
      code: '01',
      coord: { top: '52%', left: '50%' },
      pan: { x: '0%', y: '-0.2%' },
      badgeAlign: 'right',
      tag: '20 oz. Hand-Braked Copper Valley',
      detail: 'Cold-rolled open W-valleys eliminate exposed fasteners in high-volume water channels.',
      spec: 'ASTM B370 Copper · Zero Exposed Nails',
    },
    {
      code: '02',
      coord: { top: '48%', left: '24%' },
      pan: { x: '2.2%', y: '0.2%' },
      badgeAlign: 'right',
      tag: '6-Nail Hurricane Fastening',
      detail: 'Six hot-dipped ring-shank nails per shingle driven flush to ±0.06" depth tolerance.',
      spec: '130 MPH Uplift Certified',
    },
    {
      code: '03',
      coord: { top: '38%', left: '78%' },
      pan: { x: '-2.3%', y: '1.2%' },
      badgeAlign: 'left',
      tag: 'Counter-Flashed Limestone Rake',
      detail: 'Hand-soldered stepped copper flashing sheds water cleanly off masonry walls.',
      spec: 'Custom Brake-Formed Apron',
    },
    {
      code: '04',
      coord: { top: '30%', left: '34%' },
      pan: { x: '1.5%', y: '2.0%' },
      badgeAlign: 'right',
      tag: 'Continuous Ridge Exhaust',
      detail: 'External-baffle ridge ventilation vents summer attic heat and protects decking.',
      spec: '18 sq. in. NFA / Linear Foot',
    },
  ];

  const active = annotations[activeAnnotation];
  const stepPin = (delta) => {
    setActiveAnnotation((prev) => (prev + delta + annotations.length) % annotations.length);
  };

  return (
    <section
      id="craft"
      className="py-16 sm:py-24 bg-white text-carbon-950 border-t border-carbon-950/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10">
        {/* Unique Selling Point Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-2 lg:grid-cols-4 border border-carbon-950/12 divide-x divide-y lg:divide-y-0 divide-carbon-950/12 bg-limestone-100 mb-14"
        >
          {uspPillars.map((item) => (
            <div
              key={item.code}
              className="p-5 sm:p-6 transition-colors duration-300 hover:bg-white"
            >
              <span className="text-[10px] font-mono font-medium text-copper-600 tracking-[0.18em] block mb-1.5 tabular-nums">
                USP {item.code}
              </span>
              <div className="font-display font-bold text-base sm:text-lg text-carbon-950 tracking-[-0.02em]">
                {item.title}
              </div>
              <p className="text-xs text-carbon-600 mt-1">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-carbon-950/12">
          <div>
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-600 block mb-2.5">
              01 · Anatomy of Craft
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-carbon-950 leading-[1.06] tracking-[-0.03em]">
              Engineered <span className="text-copper-600">beneath the plane.</span>
            </h2>
          </div>

          <p className="text-sm text-carbon-700 max-w-sm">
            Select any numbered pinpoint to inspect our metalwork tolerances and fastening geometry.
          </p>
        </div>

        {/* Detail Plate with Synchronized Macro Focus Pan */}
        <div className="bg-limestone-100 border border-carbon-950/12 shadow-editorial overflow-hidden">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[500px] w-full overflow-hidden bg-carbon-950">
            <motion.div
              animate={{
                scale: 1.06,
                x: active.pan.x,
                y: active.pan.y,
              }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
              className="relative w-full h-full will-change-transform"
            >
              <img
                src="/images/craft-detail.jpg"
                alt="Charcoal Class 4 shingles meeting oxidized copper valley flashing and limestone masonry"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/40 via-transparent to-carbon-950/15 pointer-events-none" />

              {annotations.map((ann, idx) => {
                const isActive = activeAnnotation === idx;
                return (
                  <div
                    key={ann.code}
                    style={{ top: ann.coord.top, left: ann.coord.left }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    {!isActive && (
                      <span className="absolute inset-0 rounded-full bg-copper-400/50 animate-ping pointer-events-none" />
                    )}
                    <button
                      onClick={() => setActiveAnnotation(idx)}
                      aria-label={ann.tag}
                      className={`relative w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-copper-400 text-carbon-950 border-white scale-110 shadow-obsidian-lg ring-4 ring-copper-400/30'
                          : 'bg-carbon-950/90 text-white border-white/75 hover:bg-copper-400 hover:text-carbon-950'
                      }`}
                    >
                      {ann.code}
                    </button>

                    {/* On-Plate Floating Spec Tag (Desktop) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, x: ann.badgeAlign === 'left' ? 8 : -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          className={`hidden md:block absolute top-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap bg-carbon-950/90 backdrop-blur-md border border-white/20 px-3 py-1.5 text-left shadow-obsidian-lg ${
                            ann.badgeAlign === 'left' ? 'right-12' : 'left-12'
                          }`}
                        >
                          <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-copper-400">
                            {ann.spec}
                          </span>
                          <span className="block text-xs font-display font-semibold text-white">
                            {ann.tag}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Concise Spec Ribbon with Prev/Next */}
          <div className="p-5 sm:p-7 bg-white border-t border-carbon-950/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex-1 min-h-[60px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.code}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 w-full"
                >
                  <div className="shrink-0">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-copper-600 block">
                      {active.spec}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-carbon-950 tracking-[-0.02em]">
                      {active.tag}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-carbon-700 sm:border-l border-carbon-950/10 sm:pl-8">
                    {active.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => stepPin(-1)}
                aria-label="Previous engineering detail"
                className="w-8 h-8 border border-carbon-950/15 flex items-center justify-center text-carbon-800 hover:border-carbon-950 hover:bg-limestone-100 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {annotations.map((ann, idx) => (
                <button
                  key={ann.code}
                  onClick={() => setActiveAnnotation(idx)}
                  className={`px-3 py-1.5 font-mono text-[11px] font-medium tabular-nums border transition-colors cursor-pointer ${
                    activeAnnotation === idx
                      ? 'bg-carbon-950 text-white border-carbon-950'
                      : 'bg-transparent text-stone-500 border-carbon-950/15 hover:border-carbon-950/40'
                  }`}
                >
                  {ann.code}
                </button>
              ))}

              <button
                onClick={() => stepPin(1)}
                aria-label="Next engineering detail"
                className="w-8 h-8 border border-carbon-950/15 flex items-center justify-center text-carbon-800 hover:border-carbon-950 hover:bg-limestone-100 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
