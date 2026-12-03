import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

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
      beforeImage: '/images/project-tudor-before.jpg',
      afterImage: '/images/project-tudor-after.jpg',
    },
    {
      id: 'prj-02',
      code: '02 · Southlake, TX',
      title: 'Limestone Modern Farmhouse',
      material: 'CertainTeed Class 4 SBS + Bronze Metal',
      scope: 'Post-hail Class 4 impact fortification with 24-gauge matte bronze standing seam porch accents.',
      duration: '2 Days',
      area: '5,400 sq ft',
      beforeImage: '/images/project-tudor-before.jpg',
      afterImage: '/images/project-farmhouse.jpg',
    },
    {
      id: 'prj-03',
      code: '03 · Frisco, TX',
      title: 'Stonebriar Creek Residence',
      material: 'Owens Corning Duration Designer',
      scope: '4K drone wind-uplift documentation securing full code-compliant insurer replacement.',
      duration: '1 Day',
      area: '3,600 sq ft',
      beforeImage: '/images/project-tudor-before.jpg',
      afterImage: '/images/project-transitional.jpg',
    },
    {
      id: 'prj-04',
      code: '04 · Plano, TX',
      title: 'Willow Bend Executive Slate',
      material: 'DaVinci Multi-Width Composite Slate',
      scope: 'Removed 18,000 lbs of cracked tile dead-load and installed Class 4 polymer slate.',
      duration: '3 Days',
      area: '6,200 sq ft',
      beforeImage: '/images/project-tudor-before.jpg',
      afterImage: '/images/project-slate-estate.jpg',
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
              Proven across <span className="text-copper-600">North Texas estates.</span>
            </h2>
          </div>

          <p className="text-sm text-carbon-700 max-w-sm">
            Click any residence to open the before-and-after dossier.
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
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => {
                setSelectedProject(prj);
                setSliderPos(50);
              }}
              className="group bg-limestone-100 border border-carbon-950/12 shadow-fine overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon-950">
                <img
                  src={prj.afterImage}
                  alt={prj.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                  loading="lazy"
                />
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
                  <span>Inspect Before &amp; After</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Before/After Dossier Modal */}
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
                transition={{ duration: 0.25 }}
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
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-stone-500">
                      <span>Before</span>
                      <span className="text-copper-600 font-medium">Completed System</span>
                    </div>

                    <div className="relative h-64 sm:h-80 w-full overflow-hidden select-none border border-carbon-950/15 bg-carbon-950">
                      <img
                        src={selectedProject.afterImage}
                        alt="Completed architectural roof"
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      <div
                        className="absolute inset-y-0 left-0 overflow-hidden"
                        style={{ width: `${sliderPos}%` }}
                      >
                        <img
                          src={selectedProject.beforeImage}
                          alt="Pre-restoration roof"
                          className="absolute inset-0 h-full object-cover max-w-none"
                          style={{
                            width: sliderPos > 0 ? `${(100 / sliderPos) * 100}%` : '100%',
                          }}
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

                  <p className="text-sm text-carbon-700 leading-relaxed">{selectedProject.scope}</p>
                </div>

                <div className="p-5 sm:px-7 bg-limestone-200 border-t border-carbon-950/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stone-500">
                    Texas Lic. #48921 · 50-Yr Coverage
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
