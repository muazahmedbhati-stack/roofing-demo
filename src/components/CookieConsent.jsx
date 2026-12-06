import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X } from 'lucide-react';

const STORAGE_KEY = 'ridgeline_cookie_preferences';

export default function CookieConsent({ isOpenExternal, onCloseExternal }) {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState({
    essential: true,
    analytics: true,
    marketing: false,
  });

  // Appear gently only after visitor scrolls past hero, keeping first-fold completely clean
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setPrefs(JSON.parse(saved));
        return;
      }
    } catch {}

    const onScroll = () => {
      if (window.scrollY > 450) {
        setVisible(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isOpenExternal) {
      setVisible(true);
      setShowCustomize(true);
    }
  }, [isOpenExternal]);

  const saveAndClose = (nextPrefs) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPrefs));
    } catch {}
    setPrefs(nextPrefs);
    setVisible(false);
    setShowCustomize(false);
    if (onCloseExternal) onCloseExternal();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] z-50 bg-carbon-950/95 backdrop-blur-md text-white border border-white/15 p-5 shadow-obsidian-lg"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-copper-400 shrink-0" />
              <span className="font-display font-bold text-sm tracking-tight">
                Cookie Preferences
              </span>
            </div>
            <button
              onClick={() => saveAndClose({ essential: true, analytics: false, marketing: false })}
              aria-label="Close cookie banner"
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-white/75 leading-relaxed mb-4">
            We use essential cookies for site performance and optional analytics to improve your consultation experience.
          </p>

          {showCustomize && (
            <div className="space-y-2.5 py-3 mb-4 border-y border-white/12 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-white/90">Essential Site Operation</span>
                <span className="font-mono text-[10px] text-copper-400 uppercase">Always Active</span>
              </div>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white/80">Performance Analytics</span>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                  className="w-3.5 h-3.5 accent-copper-400 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white/80">Regional Service Attribution</span>
                <input
                  type="checkbox"
                  checked={prefs.marketing}
                  onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })}
                  className="w-3.5 h-3.5 accent-copper-400 cursor-pointer"
                />
              </label>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => saveAndClose({ essential: true, analytics: true, marketing: true })}
              className="flex-1 py-2.5 px-3 bg-copper-400 hover:bg-copper-300 text-carbon-950 font-display font-bold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Accept All
            </button>

            {showCustomize ? (
              <button
                onClick={() => saveAndClose(prefs)}
                className="flex-1 py-2.5 px-3 border border-white/25 hover:border-white text-white font-display font-semibold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Save Choices
              </button>
            ) : (
              <>
                <button
                  onClick={() => saveAndClose({ essential: true, analytics: false, marketing: false })}
                  className="py-2.5 px-3 border border-white/20 hover:border-white text-white/85 font-display font-semibold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Essential
                </button>
                <button
                  onClick={() => setShowCustomize(true)}
                  className="py-2.5 px-2.5 text-[11px] font-mono text-white/65 hover:text-copper-400 transition-colors cursor-pointer"
                >
                  Customize
                </button>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
