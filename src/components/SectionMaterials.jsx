import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';

export default function SectionMaterials({ onOpenEstimate }) {
  const [selectedIndex, setSelectedIndex] = useState(1); // Default to Class 4 SBS or index 0
  const [squareFootage, setSquareFootage] = useState(3200);
  const [pitchFactor, setPitchFactor] = useState(1.18);

  const materials = [
    {
      code: '01',
      shortTitle: 'Class 4 SBS',
      name: 'Class 4 Impact SBS Shingles',
      brand: 'CertainTeed NorthGate / GAF Timberline HDZ',
      basePricePerSq: 580,
      image: '/images/craft-detail.jpg',
      summary: 'Rubberized SBS asphalt flexes under 2" hailstones instead of fracturing.',
      specs: [
        { label: 'Impact Rating', value: 'UL 2218 Class 4' },
        { label: 'Wind Rating', value: '130 MPH 6-Nail' },
        { label: 'Service Life', value: '40–50 Years' },
        { label: 'Insurance Credit', value: 'Up to 28% Off' },
      ],
    },
    {
      code: '02',
      shortTitle: 'Standing Seam',
      name: '24-Gauge Standing Seam Metal',
      brand: 'Kynar 500® PVDF Galvalume Steel',
      basePricePerSq: 960,
      image: '/images/material-metal.jpg',
      summary: 'On-site roll-formed panels with concealed expansion clips—zero exposed screws.',
      specs: [
        { label: 'Substrate', value: '24-Ga. Galvalume' },
        { label: 'Finish', value: '70% PVDF Kynar 500®' },
        { label: 'Service Life', value: '60–75+ Years' },
        { label: 'Solar Rating', value: 'CRRC Cool Roof' },
      ],
    },
    {
      code: '03',
      shortTitle: 'Red Cedar',
      name: 'Hand-Split Western Red Cedar',
      brand: '#1 Certi-Split® Edge-Grain Heartwood',
      basePricePerSq: 1080,
      image: '/images/material-cedar.jpg',
      summary: 'Old-growth heartwood shakes delivering deep shadowlines and natural thermal mass.',
      specs: [
        { label: 'Grade', value: '#1 Certi-Split Edge-Grain' },
        { label: 'Fire Option', value: 'Class A Treated' },
        { label: 'Service Life', value: '35–45 Years' },
        { label: 'Ventilation', value: 'Cedar Breather® Core' },
      ],
    },
    {
      code: '04',
      shortTitle: 'Composite Slate',
      name: 'DaVinci Engineered Slate',
      brand: 'DaVinci Roofscapes® Multi-Width',
      basePricePerSq: 1280,
      image: '/images/material-slate.jpg',
      summary: 'Quarried stone depth at one-third the weight—no truss retrofitting required.',
      specs: [
        { label: 'Weight', value: '330 lbs / Square' },
        { label: 'Ratings', value: 'Class 4 Hail · Class A Fire' },
        { label: 'Service Life', value: '50-Yr Non-Prorated' },
        { label: 'Absorption', value: '0% Freeze-Thaw Proof' },
      ],
    },
  ];

  const capabilities = [
    { title: 'Full Replacement', meta: '1–2 Days · 50-Yr Warranty' },
    { title: 'Precision Repair', meta: '24-Hr · Thermal Leak Trace' },
    { title: 'Storm Advocacy', meta: '4K Drone · Adjuster On-Roof' },
    { title: 'Aerial Audit', meta: '80-Point Dossier · Free' },
  ];

  const pitchOptions = [
    { label: 'Low (4:12)', factor: 1.05 },
    { label: 'Standard (7:12)', factor: 1.18 },
    { label: 'Steep (12:12)', factor: 1.35 },
  ];

  const current = materials[selectedIndex];

  const estimate = useMemo(() => {
    const squares = Math.round((squareFootage * pitchFactor) / 100);
    const total = squares * current.basePricePerSq + 1400; // Includes copper valley standard
    return {
      squares,
      low: Math.round(total * 0.94),
      high: Math.round(total * 1.06),
    };
  }, [squareFootage, pitchFactor, current]);

  return (
    <section
      id="materials"
      className="py-16 sm:py-24 bg-carbon-950 text-white border-t border-white/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/12">
          <div>
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-400 block mb-2.5">
              02 · Architectural Systems &amp; Scope
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.06] tracking-[-0.03em]">
              Select your system. <span className="text-copper-400">Preview your scope.</span>
            </h2>
          </div>

          <p className="text-sm text-white/75 max-w-md">
            Compare architectural materials and configure your residence size for instant turnkey clarity.
          </p>
        </div>

        {/* Smooth Animated Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15 mb-8">
          {materials.map((mat, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={mat.code}
                onClick={() => setSelectedIndex(idx)}
                className="relative p-4 sm:p-5 text-left transition-colors cursor-pointer bg-carbon-900/60 hover:bg-carbon-850"
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeMaterialBg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-copper-400"
                  />
                )}
                <div className="relative z-10">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-[0.18em] block mb-1 tabular-nums ${
                      isSelected ? 'text-carbon-950 font-semibold' : 'text-copper-400'
                    }`}
                  >
                    System {mat.code}
                  </span>
                  <div
                    className={`font-display font-bold text-base sm:text-lg ${
                      isSelected ? 'text-carbon-950' : 'text-white'
                    }`}
                  >
                    {mat.shortTitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Unified Studio Card: Photo + Specs (Left) & Live Estimator (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-carbon-900 overflow-hidden mb-8">
          {/* Material Image & Specs (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 border-b lg:border-b-0 lg:border-r border-white/12">
            <div className="sm:col-span-6 relative min-h-[260px] bg-carbon-950 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.code}
                  src={current.image}
                  alt={current.name}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/90 via-transparent to-transparent pointer-events-none z-10" />
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-copper-400 block">
                  Specified Brand
                </span>
                <p className="font-display font-semibold text-sm text-white">{current.brand}</p>
              </div>
            </div>

            <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div>
                <h3 className="font-display font-bold text-2xl text-white tracking-[-0.02em] mb-2">
                  {current.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-5">
                  {current.summary}
                </p>

                <div className="divide-y divide-white/10 border-y border-white/10">
                  {current.specs.map((s) => (
                    <div key={s.label} className="py-2.5 flex items-center justify-between text-xs">
                      <span className="font-mono text-white/55 uppercase text-[10px]">{s.label}</span>
                      <span className="font-medium text-white">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenEstimate(`Sample Box: ${current.name}`)}
                className="text-xs font-mono uppercase tracking-wider text-copper-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer self-start"
              >
                <span>Request Physical Sample Box</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Instant Scope Estimator (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-carbon-950/60 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-copper-400">
                  Home Footprint
                </span>
                <span className="font-display font-bold text-2xl text-white tabular-nums">
                  {squareFootage.toLocaleString()} <span className="text-xs font-mono text-copper-400">sq ft</span>
                </span>
              </div>

              <input
                type="range"
                min="1400"
                max="7000"
                step="100"
                value={squareFootage}
                onChange={(e) => setSquareFootage(Number(e.target.value))}
                aria-label="Home square footage"
                className="w-full h-1.5 bg-white/15 appearance-none cursor-pointer accent-copper-400"
              />

              <div className="grid grid-cols-3 gap-2">
                {pitchOptions.map((opt) => (
                  <button
                    key={opt.factor}
                    onClick={() => setPitchFactor(opt.factor)}
                    className={`py-2 px-2 text-[11px] font-mono border transition-colors cursor-pointer ${
                      pitchFactor === opt.factor
                        ? 'bg-white text-carbon-950 border-white font-semibold'
                        : 'bg-carbon-900 text-white/75 border-white/15 hover:border-white/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/12 space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/55 block mb-1">
                  Turnkey Estimate ({estimate.squares} Squares · Copper Valleys Incl.)
                </span>
                <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums tracking-[-0.03em]">
                  ${estimate.low.toLocaleString()} <span className="text-copper-400">–</span> ${estimate.high.toLocaleString()}
                </div>
              </div>

              <button
                onClick={() =>
                  onOpenEstimate(
                    `${current.name} (${estimate.squares} Squares · $${estimate.low.toLocaleString()}–$${estimate.high.toLocaleString()})`
                  )
                }
                className="w-full py-3.5 bg-copper-400 hover:bg-copper-300 text-carbon-950 font-display font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Lock Scope &amp; Book Drone Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-white/60">
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-copper-400" /> Free 4K Scan
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-copper-400" /> $0 Deposit
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Capabilities Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {capabilities.map((cap) => (
            <button
              key={cap.title}
              onClick={() => onOpenEstimate(cap.title)}
              className="p-4 bg-carbon-900/70 hover:bg-carbon-850 border border-white/10 text-left transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-white">{cap.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-copper-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <span className="text-[11px] font-mono text-white/60 block mt-1">{cap.meta}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
