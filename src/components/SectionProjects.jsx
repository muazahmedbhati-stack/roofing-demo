import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, SlidersHorizontal } from 'lucide-react';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function SectionProjects({ onOpenEstimate }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [sliderPos, setSliderPos] = useState(50);

  const projects = [
    {
      id: 'prj-01',
      code: '01 · Highland Park, Dallas',
      title: 'Tudor Estate & Copper Valleys',
      material: 'Timberline HDZ Charcoal + 20 oz. Copper',
      scope: 'Full tear-off to CDX decking, 400 ft SBS valley barrier, and hand-braked copper valleys.',
      duration: '2 Days',
      area: '4,800 sq ft',
      badge: 'Before / After Slider',
      beforeImage: '/images/project-tudor-before.jpg',
      afterImage: '/images/project-tudor-after.jpg',
      dossier: {
        challenge: '28-year weathered wood shakes with moss buildup and failing galvanized valleys.',
        assembly: '5/8" CDX decking verification, 50-mil SBS barrier, and 20 oz. hand-braked copper W-valleys.',
        outcome: '130 MPH uplift rating + 26% annual insurance premium reduction.',
      },
    },
    {
      id: 'prj-02',
      code: '02 · Southlake, TX',
      title: 'Limestone Modern Farmhouse',
      material: 'CertainTeed Class 4 SBS + Bronze Metal',
      scope: 'Post-hail Class 4 impact fortification with 24-gauge matte bronze standing seam porch accents.',
      duration: '2 Days',
      area: '5,400 sq ft',
      badge: 'Architectural Dossier',
      afterImage: '/images/project-farmhouse.jpg',
      dossier: {
        challenge: 'Hail-fractured ridge caps and thermal heat gain across low-slope porch elevations.',
        assembly: 'Rubberized Class 4 SBS field paired with concealed-clip 24-gauge Kynar 500® bronze standing seam.',
        outcome: 'Lowered attic peak temperatures by 19°F with full UL 2218 Class 4 certification.',
      },
    },
    {
      id: 'prj-03',
      code: '03 · Frisco, TX',
      title: 'Stonebriar Creek Residence',
      material: 'Owens Corning Duration Designer',
      scope: '4K drone wind-uplift documentation securing full code-compliant insurer replacement.',
      duration: '1 Day',
      area: '3,600 sq ft',
      badge: 'Architectural Dossier',
      afterImage: '/images/project-transitional.jpg',
      dossier: {
        challenge: 'Wind-lifted perimeter courses missed during initial ground-only carrier inspection.',
        assembly: '4K aerial thermal twin mapped 142 uplift fractures; full code-upgrade drip edge & baffle ridge.',
        outcome: '100% insurer-approved restoration completed in a single 11-hour deployment.',
      },
    },
    {
      id: 'prj-04',
      code: '04 · Plano, TX',
      title: 'Willow Bend Executive Slate',
      material: 'DaVinci Multi-Width Composite Slate',
      scope: 'Removed 18,000 lbs of cracked tile dead-load and installed Class 4 polymer slate.',
      duration: '3 Days',
      area: '6,200 sq ft',
      badge: 'Architectural Dossier',
      afterImage: '/images/project-slate-estate.jpg',
      dossier: {
        challenge: 'Spalling concrete tiles overloading complex dormers and bay turret transitions.',
        assembly: 'Multi-width engineered slate at 330 lbs/sq with soldered dark bronze dormer aprons.',
        outcome: 'Reduced structural roof load by 68% while achieving Class A fire & Class 4 impact.',
      },
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-24 bg-white text-carbon-950 border-t border-carbon-950/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-carbon-950/12">
          <div>
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-600 block mb-2.5">
              03 · Selected Commissions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-carbon-950 leading-[1.06] tracking-[-0.03em]">
              Proven across <span className="text-copper-600">flagship residences.</span>
            </h2>
          </div>

          <p className="text-sm text-carbon-700 max-w-sm">
            Inspect any commission to open the architectural dossier or interactive restoration comparison.
          </p>
        </div>

        {/* Clean 2x2 Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((prj, idx) => (
            <motion.article
              key={prj.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
              onClick={() => {
                setSelectedProject(prj);
                setSliderPos(50);
              }}
              className="group bg-limestone-100 border border-carbon-950/12 hover:border-carbon-950/30 shadow-fine hover:shadow-editorial transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon-950">
                <img
                  src={prj.afterImage}
                  alt={prj.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity pointer-events-none" />
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-carbon-950/85 backdrop-blur-md border border-white/15 text-[9px] font-mono uppercase tracking-[0.16em] text-copper-400">
                  {prj.badge}
                </span>
              </div>

              <div className="p-5 sm:p-6 bg-white flex flex-col justify-between flex-1 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-copper-600 font-medium mb-1.5">
                    <span>{prj.code}</span>
                    <span className="text-stone-500 tabular-nums">
                      {prj.area} · {prj.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-carbon-950 tracking-[-0.02em]">
                    {prj.title}
                  </h3>
                  <p className="text-xs text-carbon-600 mt-1">{prj.material}</p>
                </div>

                <div className="pt-3 border-t border-carbon-950/10 flex items-center justify-between text-xs font-display font-semibold text-carbon-950 group-hover:text-copper-600 transition-colors">
                  <span>{prj.beforeImage ? 'Inspect Before & After' : 'Open Engineering Dossier'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Before/After & Engineering Dossier Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-carbon-950/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="bg-white text-carbon-950 border border-carbon-950/15 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-obsidian-lg flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-5 sm:px-7 bg-limestone-200 border-b border-carbon-950/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-medium text-copper-600 uppercase tracking-[0.18em] block mb-0.5">
                      {selectedProject.code}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-carbon-950 tracking-[-0.02em]">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close dossier"
                    className="w-9 h-9 border border-carbon-950/15 flex items-center justify-center text-carbon-800 hover:bg-carbon-950 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 sm:p-7 space-y-5">
                  {selectedProject.beforeImage ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500">
                        <span className="flex items-center gap-1.5">
                          <SlidersHorizontal className="w-3 h-3 text-copper-600" />
                          Pre-Restoration ({sliderPos}%)
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSliderPos(15)}
                            className="hover:text-carbon-950 cursor-pointer"
                          >
                            After
                          </button>
                          <button
                            onClick={() => setSliderPos(50)}
                            className="hover:text-carbon-950 cursor-pointer"
                          >
                            50/50
                          </button>
                          <button
                            onClick={() => setSliderPos(85)}
                            className="hover:text-carbon-950 cursor-pointer"
                          >
                            Before
                          </button>
                        </div>
                      </div>

                      <div className="relative h-64 sm:h-80 w-full overflow-hidden select-none border border-carbon-950/15 bg-carbon-950">
                        <img
                          src={selectedProject.afterImage}
                          alt="Completed architectural roof"
                          className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div
                          className="absolute inset-0 overflow-hidden"
                          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                        >
                          <img
                            src={selectedProject.beforeImage}
                            alt="Pre-restoration roof"
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        </div>

                        <div
                          className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none"
                          style={{ left: `${sliderPos}%` }}
                        >
                          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-carbon-950 border border-carbon-950/20 flex items-center justify-center font-mono text-xs shadow-fine">
                            ↔
                          </div>
                        </div>

                        <input
                          type="range"
                          min="5"
                          max="95"
                          value={sliderPos}
                          onChange={(e) => setSliderPos(Number(e.target.value))}
                          aria-label="Before and after comparison slider"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-64 sm:h-80 w-full overflow-hidden border border-carbon-950/15 bg-carbon-950">
                      <img
                        src={selectedProject.afterImage}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-carbon-950/85 text-[10px] font-mono uppercase tracking-[0.16em] text-copper-400">
                        Completed Architectural Elevation
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3 p-4 bg-limestone-100 border border-carbon-950/10 text-xs">
                    <div>
                      <span className="text-[10px] font-mono text-stone-500 uppercase block">System</span>
                      <span className="font-medium text-carbon-950">{selectedProject.material}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-stone-500 uppercase block">Scale</span>
                      <span className="font-medium text-carbon-950 tabular-nums">{selectedProject.area}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-stone-500 uppercase block">Timeline</span>
                      <span className="font-medium text-carbon-950">{selectedProject.duration}</span>
                    </div>
                  </div>

                  {/* Engineering Challenge / Assembly / Outcome */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 border border-carbon-950/10 bg-white">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block mb-1">
                        01 · Challenge
                      </span>
                      <p className="text-carbon-700 leading-relaxed">{selectedProject.dossier.challenge}</p>
                    </div>
                    <div className="p-3.5 border border-carbon-950/10 bg-white">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-copper-600 block mb-1">
                        02 · Assembly
                      </span>
                      <p className="text-carbon-700 leading-relaxed">{selectedProject.dossier.assembly}</p>
                    </div>
                    <div className="p-3.5 border border-carbon-950/10 bg-white">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-carbon-950 font-semibold block mb-1">
                        03 · Outcome
                      </span>
                      <p className="text-carbon-800 font-medium leading-relaxed">{selectedProject.dossier.outcome}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:px-7 bg-limestone-200 border-t border-carbon-950/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stone-500">
                    50-Yr Non-Prorated Coverage · 80-Point Aerial Sign-Off
                  </span>
                  <button
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onOpenEstimate(`Similar to ${title}`);
                    }}
                    className="px-5 py-2.5 bg-carbon-950 hover:bg-copper-600 text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Book Similar Assessment
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
