import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Check } from 'lucide-react';

export default function SectionFaq({ onOpenEstimate }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [zipInput, setZipInput] = useState('');
  const [zipVerified, setZipVerified] = useState(false);

  const faqs = [
    {
      q: 'What makes Ridgeline different from standard roofing contractors?',
      a: 'We never subcontract labor. Every crew is 100% salaried W2 artisans, every project begins with a complimentary 4K thermal drone twin, and our valleys are hand-braked from 20 oz. architectural copper.',
    },
    {
      q: 'How long does a full architectural replacement take?',
      a: 'Most Dallas–Fort Worth residences are completed in 1 to 2 days—including full decking inspection, landscaping protection, copperwork, and triple-pass magnetic yard sweeps.',
    },
    {
      q: 'Do you handle storm & hail insurance claims directly?',
      a: 'Yes. Our forensic team compiles 4K aerial impact documentation and meets your insurance adjuster on the roof so code-required valleys, drip edge, and decking upgrades are never omitted.',
    },
    {
      q: 'Is the 50-year warranty transferable if I sell my home?',
      a: 'Yes. As a GAF Master Elite® contractor (#ME-98214), our Golden Pledge® warranty covers 100% of materials and workmanship for 50 non-prorated years and transfers to the next homeowner.',
    },
    {
      q: 'Do Class 4 impact shingles lower Texas insurance premiums?',
      a: 'Most Texas homeowners insurers grant up to a 20%–28% annual wind/hail premium credit upon submitting our UL 2218 Class 4 completion certificate.',
    },
    {
      q: 'Is the 4K drone inspection really free with zero obligation?',
      a: 'Completely free. You receive the high-resolution aerial photos, attic moisture readings, and an itemized written scope—even if no work is needed right now.',
    },
  ];

  const handleZipCheck = (e) => {
    e.preventDefault();
    if (zipInput.trim().length >= 5) {
      setZipVerified(true);
    }
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white text-carbon-950 border-t border-carbon-950/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Header & Quick DFW Dispatch Check */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-600 block mb-3">
                05 · Frequently Asked Questions
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-carbon-950 leading-[1.06] tracking-[-0.03em] mb-4">
                Clear answers. <br />
                <span className="text-copper-600">Zero ambiguity.</span>
              </h2>
              <p className="text-sm text-carbon-700 leading-relaxed">
                Everything homeowners ask across Highland Park, Southlake, Frisco, Plano, and Fort Worth.
              </p>
            </div>

            {/* Compact DFW Service Area Check */}
            <div className="p-5 bg-limestone-100 border border-carbon-950/12 space-y-3">
              <span className="text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-copper-600 block">
                DFW Dispatch Check
              </span>
              <form onSubmit={handleZipCheck} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="Enter ZIP (e.g. 75205)"
                    value={zipInput}
                    onChange={(e) => {
                      setZipInput(e.target.value);
                      setZipVerified(false);
                    }}
                    className="w-full pl-8 pr-3 py-2 bg-white border border-carbon-950/15 text-xs font-mono text-carbon-950 focus:outline-none focus:border-copper-600"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-carbon-950 hover:bg-copper-600 text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Check
                </button>
              </form>

              {zipVerified && (
                <div className="flex items-center justify-between gap-2 text-xs text-copper-700 bg-copper-50 border border-copper-200 px-3 py-2">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-copper-600 shrink-0" />
                    Same-day drone audit active in {zipInput}.
                  </span>
                  <button
                    onClick={() => onOpenEstimate(`ZIP ${zipInput} Drone Audit`)}
                    className="font-mono font-semibold underline cursor-pointer shrink-0"
                  >
                    Book
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-7 divide-y divide-carbon-950/12 border-y border-carbon-950/12">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-carbon-950 group-hover:text-copper-600 transition-colors">
                      {item.q}
                    </span>
                    <span className="w-7 h-7 border border-carbon-950/15 flex items-center justify-center shrink-0 text-carbon-800 group-hover:border-copper-600 group-hover:text-copper-600 transition-colors">
                      <Plus
                        className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm text-carbon-700 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
