import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function SectionProcess({ onOpenEstimate }) {
  const stages = [
    { code: '01', title: '4K Drone & Thermal Scan', desc: '45-min non-invasive inspection.' },
    { code: '02', title: 'Line-Item Proposal', desc: 'Delivered within 24 hours.' },
    { code: '03', title: 'Estate Shielding', desc: 'Landscaping & HVAC fully boxed.' },
    { code: '04', title: 'Master Installation', desc: 'Copper valleys & 6-nail Class 4.' },
    { code: '05', title: '3x Magnet Sweep', desc: '50-yr warranty registered.' },
  ];

  const stats = [
    { value: '18+', label: 'Years Experience' },
    { value: '100%', label: 'W2 Salaried Crews' },
    { value: '3,400+', label: 'Roofs Built' },
    { value: '4.9 ★', label: '280+ Verified Reviews' },
  ];

  const credentials = [
    'GAF Master Elite® #ME-98214',
    'UL 2218 Class 4 Certified',
    'ASTM B370 Architectural Copper',
    '$2M Liability & Workers Comp',
  ];

  return (
    <section
      id="process"
      className="py-16 sm:py-24 bg-limestone-200 text-carbon-950 border-t border-carbon-950/10"
    >
      <div className="max-w-site mx-auto px-5 sm:px-10 space-y-12">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-carbon-950/12">
          <div>
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-600 block mb-2.5">
              04 · Execution &amp; Practice
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-carbon-950 leading-[1.06] tracking-[-0.03em]">
              Built in 48 hours. <span className="text-copper-600">Guaranteed for 50 years.</span>
            </h2>
          </div>

          <button
            onClick={() => onOpenEstimate('Process Consultation')}
            className="group px-5 py-3 bg-carbon-950 hover:bg-copper-600 text-white font-display font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer self-start md:self-auto"
          >
            <span>Start Step 01</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* 5-Stage Horizontal Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-carbon-950/12 divide-y sm:divide-y-0 sm:divide-x divide-carbon-950/12 bg-white">
          {stages.map((stg, idx) => (
            <motion.div
              key={stg.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
              className="p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:bg-limestone-100"
            >
              <span className="text-[11px] font-mono font-semibold text-copper-600 tabular-nums mb-3 block">
                {stg.code}
              </span>
              <div>
                <h3 className="font-display font-bold text-base text-carbon-950 mb-1">
                  {stg.title}
                </h3>
                <p className="text-xs text-carbon-600">{stg.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Artisan Photo + Stats + Verified Quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative min-h-[260px] overflow-hidden border border-carbon-950/12 bg-carbon-950 group">
            <img
              src="/images/team-craftsmanship.jpg"
              alt="Master artisans hand-fitting oxidized copper valley flashing"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-white/85">
              <span>Salaried Copper Artisans</span>
              <span className="text-copper-400">Zero Subcontractors</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-carbon-950/12 divide-x divide-y sm:divide-y-0 divide-carbon-950/12 bg-white">
              {stats.map((st) => (
                <div key={st.label} className="p-5">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-carbon-950 tabular-nums tracking-[-0.02em]">
                    {st.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-stone-500 mt-1">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <blockquote className="p-6 bg-white border border-carbon-950/10 flex flex-col justify-between space-y-3">
                <p className="text-xs sm:text-sm text-carbon-800 leading-relaxed">
                  “Enclosed every hydrangea bed, boxed our condensers, and swept the lawn three times before leaving.”
                </p>
                <footer className="flex items-center justify-between text-[11px] font-mono text-stone-500 pt-2 border-t border-carbon-950/8">
                  <span>
                    David &amp; Sarah H. · <span className="text-copper-600">Highland Park</span>
                  </span>
                  <span className="text-[10px] text-stone-400">Google 5.0★</span>
                </footer>
              </blockquote>

              <blockquote className="p-6 bg-white border border-carbon-950/10 flex flex-col justify-between space-y-3">
                <p className="text-xs sm:text-sm text-carbon-800 leading-relaxed">
                  “Their 4K drone audit convinced our adjuster on the roof—full replacement approved that afternoon.”
                </p>
                <footer className="flex items-center justify-between text-[11px] font-mono text-stone-500 pt-2 border-t border-carbon-950/8">
                  <span>
                    Marcus V. · <span className="text-copper-600">Stonebriar</span>
                  </span>
                  <span className="text-[10px] text-stone-400">Google 5.0★</span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Verified Credentials Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-white border border-carbon-950/12 text-[11px] font-mono text-carbon-700">
          {credentials.map((cred) => (
            <span key={cred} className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-copper-600 shrink-0" />
              <span>{cred}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
