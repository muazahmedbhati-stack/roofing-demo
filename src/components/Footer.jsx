import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ onOpenEstimate, onOpenCookies }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-carbon-950 text-white border-t border-white/12">
      <div className="max-w-site mx-auto px-5 sm:px-10 py-12 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/12">
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-white">
              RIDGELINE
            </div>
            <p className="text-xs font-mono text-white/60 mt-1">
              8350 N Central Expy, Ste 700 · Dallas, TX 75206 · Lic. #48921
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
            <a href="#craft" className="hover:text-white transition-colors">Craft</a>
            <a href="#materials" className="hover:text-white transition-colors">Systems</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Work</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <button
              onClick={() => onOpenEstimate('Footer Booking')}
              className="px-4 py-2 bg-copper-400 hover:bg-copper-300 text-carbon-950 font-display font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Book Audit
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-white/55">
          <div>
            © {new Date().getFullYear()} Ridgeline Architectural Roofing Co. · GAF Master Elite® #ME-98214
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={onOpenCookies}
              className="hover:text-copper-400 transition-colors cursor-pointer underline underline-offset-4"
            >
              Cookie Preferences
            </button>
            <span>$2M Liability &amp; Workers Comp</span>
            <button
              onClick={scrollToTop}
              aria-label="Return to top"
              className="w-8 h-8 border border-white/20 hover:border-copper-400 flex items-center justify-center text-white/75 hover:text-copper-400 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
