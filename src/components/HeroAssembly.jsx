import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, Pause } from 'lucide-react';

const TOTAL_FRAMES = 94;
const AUTOPLAY_DURATION_SEC = 8.5;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PHASES = [
  {
    code: '01',
    label: 'CDX Decking',
    pct: 0.04,
    eyebrowPrefix: '50-Year Architectural Roofs',
    title: 'Architecture built',
    highlight: 'from the roof down.',
    description: '4K Thermal Twin before tear-off. Hand-braked copper & Class 4 protection in 48 hours.',
  },
  {
    code: '02',
    label: 'Ice & Water',
    pct: 0.28,
    eyebrow: 'Layer 02 · 50-Mil Membrane',
    title: 'Sealed beneath',
    highlight: 'every valley.',
    description: 'Self-healing elastomeric barrier locked over inspected 5/8" fir substrate.',
  },
  {
    code: '03',
    label: 'Class 4 Matrix',
    pct: 0.56,
    eyebrow: 'Layer 03 · 130 MPH Uplift',
    title: 'Engineered for',
    highlight: 'extreme hail & wind.',
    description: 'UL 2218 Class 4 impact shingles secured on a 6-nail ring-shank schedule.',
  },
  {
    code: '04',
    label: 'Copper Trim',
    pct: 0.78,
    eyebrow: 'Layer 04 · 20 oz. Copper',
    title: 'Zero exposed',
    highlight: 'valley fasteners.',
    description: 'Hand-braked open copper valleys paired with continuous baffle ridge exhaust.',
  },
  {
    code: '05',
    label: '50-Yr System',
    pct: 0.96,
    eyebrow: 'Layer 05 · Master Elite®',
    title: 'Built to protect',
    highlight: 'for fifty years.',
    description: '100% salaried W2 artisans and transferable non-prorated warranty coverage.',
  },
];

function getPhaseForProgress(progress) {
  if (progress < 0.2) return 0;
  if (progress < 0.45) return 1;
  if (progress < 0.72) return 2;
  if (progress < 0.88) return 3;
  return 4;
}

export default function HeroAssembly({ onOpenEstimate, lenisInstance, siteBrand }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const coverRectRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const lastDrawnFloatRef = useRef(-1);
  const isVisibleRef = useRef(true);

  const progressLineRef = useRef(null);
  const frameCounterRef = useRef(null);
  const scrollCueRef = useRef(null);

  const progressRef = useRef(0);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const isPlayingAutoRef = useRef(false);

  const [currentPhase, setCurrentPhase] = useState(0);
  const [isPlayingAuto, setIsPlayingAuto] = useState(false);

  useEffect(() => {
    isPlayingAutoRef.current = isPlayingAuto;
  }, [isPlayingAuto]);

  const computeCoverRect = useCallback((sourceWidth, sourceHeight) => {
    const canvas = canvasRef.current;
    if (!canvas || !sourceWidth || !sourceHeight) return null;
    const width = canvas.width;
    const height = canvas.height;
    const imgRatio = sourceWidth / sourceHeight;
    const canvasRatio = width / height;

    let drawWidth, drawHeight, offsetX, offsetY;
    if (canvasRatio > imgRatio) {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      drawHeight = height;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    }

    const rect = { offsetX, offsetY, drawWidth, drawHeight, canvasWidth: width, canvasHeight: height };
    coverRectRef.current = rect;
    return rect;
  }, []);

  const findNearestLoadedFrame = useCallback((targetIdx) => {
    const frames = framesRef.current;
    if (frames[targetIdx]) return frames[targetIdx];
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (targetIdx - offset >= 0 && frames[targetIdx - offset]) {
        return frames[targetIdx - offset];
      }
      if (targetIdx + offset < TOTAL_FRAMES && frames[targetIdx + offset]) {
        return frames[targetIdx + offset];
      }
    }
    return null;
  }, []);

  const syncHudTelemetry = useCallback((frameFloat) => {
    const progress = Math.max(0, Math.min(1, frameFloat / (TOTAL_FRAMES - 1)));
    if (progressLineRef.current) {
      progressLineRef.current.style.transform = `scaleX(${Math.max(0.02, progress)})`;
    }
    if (frameCounterRef.current) {
      const idx = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(frameFloat) + 1));
      frameCounterRef.current.textContent = `${String(idx).padStart(2, '0')} / ${TOTAL_FRAMES}`;
    }
    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = progress > 0.04 ? '0' : '1';
    }
  }, []);

  const drawBlendedFrame = useCallback(
    (frameFloat) => {
      const canvas = canvasRef.current;
      const ctx = ctxRef.current;
      if (!canvas || !ctx) return;

      const clampedFloat = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameFloat));
      const idx0 = Math.floor(clampedFloat);
      const idx1 = Math.min(TOTAL_FRAMES - 1, idx0 + 1);
      const frac = clampedFloat - idx0;

      const baseFrame = findNearestLoadedFrame(idx0);
      if (!baseFrame) return;

      const rect =
        coverRectRef.current ||
        computeCoverRect(
          baseFrame.naturalWidth || baseFrame.width,
          baseFrame.naturalHeight || baseFrame.height
        );
      if (!rect) return;

      // Subtle architectural camera pull-back (1.03 -> 1.00) across the 94-frame assembly
      const t = clampedFloat / (TOTAL_FRAMES - 1);
      const zoom = 1.03 - 0.03 * t;
      const zWidth = rect.drawWidth * zoom;
      const zHeight = rect.drawHeight * zoom;
      const zX = rect.offsetX - (zWidth - rect.drawWidth) / 2;
      const zY = rect.offsetY - (zHeight - rect.drawHeight) / 2;

      ctx.globalAlpha = 1;
      ctx.drawImage(baseFrame, zX, zY, zWidth, zHeight);

      if (frac > 0.008 && idx1 !== idx0) {
        const nextFrame = framesRef.current[idx1];
        if (nextFrame) {
          ctx.globalAlpha = frac;
          ctx.drawImage(nextFrame, zX, zY, zWidth, zHeight);
          ctx.globalAlpha = 1;
        }
      }

      syncHudTelemetry(clampedFloat);
    },
    [computeCoverRect, findNearestLoadedFrame, syncHudTelemetry]
  );

  // Progressive keyframe-first preloading with bounded concurrency and ImageBitmap decode
  useEffect(() => {
    let isCancelled = false;
    const bitmapsToClose = [];

    const loadFrame = (index) =>
      new Promise((resolve) => {
        if (isCancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        const frameNum = String(index).padStart(3, '0');
        img.src = `/media/roof-frames/frame_${frameNum}.webp`;

        const finalize = async () => {
          if (isCancelled) {
            resolve();
            return;
          }
          try {
            if (typeof createImageBitmap === 'function') {
              const bitmap = await createImageBitmap(img);
              if (isCancelled) {
                bitmap.close();
                resolve();
                return;
              }
              bitmapsToClose.push(bitmap);
              framesRef.current[index] = bitmap;
            } else {
              framesRef.current[index] = img;
            }
          } catch {
            if (img.naturalWidth > 0) {
              framesRef.current[index] = img;
            }
          }

          if (index === 0 || lastDrawnFloatRef.current < 0) {
            drawBlendedFrame(currentFrameRef.current);
            lastDrawnFloatRef.current = currentFrameRef.current;
          }
          resolve();
        };

        img.onload = () => {
          if (img.decode) {
            img.decode().then(finalize).catch(finalize);
          } else {
            finalize();
          }
        };
        img.onerror = () => resolve();
      });

    const loadAllFrames = async () => {
      await loadFrame(0);
      if (isCancelled) return;

      const queue = [];
      const seen = new Set([0]);
      for (let i = 4; i < TOTAL_FRAMES; i += 4) {
        queue.push(i);
        seen.add(i);
      }
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!seen.has(i)) queue.push(i);
      }

      const CONCURRENCY = 6;
      let cursor = 0;
      const worker = async () => {
        while (!isCancelled && cursor < queue.length) {
          const nextIdx = queue[cursor++];
          await loadFrame(nextIdx);
        }
      };

      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    };

    loadAllFrames();

    return () => {
      isCancelled = true;
      bitmapsToClose.forEach((bmp) => {
        try {
          bmp.close();
        } catch {}
      });
      framesRef.current = new Array(TOTAL_FRAMES).fill(null);
    };
  }, [drawBlendedFrame]);

  // Canvas sizing & context caching
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      const ctx = canvas.getContext('2d', { alpha: false });
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctxRef.current = ctx;
      }

      coverRectRef.current = null;
      lastDrawnFloatRef.current = -1;
      drawBlendedFrame(currentFrameRef.current);
      lastDrawnFloatRef.current = currentFrameRef.current;
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [drawBlendedFrame]);

  // Pause canvas loop when hero is scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll tracking synchronized with Lenis or native scroll
  useEffect(() => {
    const updateProgress = () => {
      if (!containerRef.current || isPlayingAutoRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const rawProgress = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      progressRef.current = clamped;
      targetFrameRef.current = clamped * (TOTAL_FRAMES - 1);

      const nextPhase = getPhaseForProgress(clamped);
      setCurrentPhase((prev) => (prev !== nextPhase ? nextPhase : prev));
    };

    updateProgress();

    if (lenisInstance) {
      lenisInstance.on('scroll', updateProgress);
      return () => lenisInstance.off('scroll', updateProgress);
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [lenisInstance]);

  // Unified delta-time normalized 60/120fps render loop
  useEffect(() => {
    let animId;
    let lastTime = performance.now();

    const renderLoop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisibleRef.current) {
        if (isPlayingAutoRef.current) {
          let nextProgress = progressRef.current + dt / AUTOPLAY_DURATION_SEC;
          if (nextProgress >= 1) nextProgress = 0;
          progressRef.current = nextProgress;
          targetFrameRef.current = nextProgress * (TOTAL_FRAMES - 1);

          if (targetFrameRef.current < currentFrameRef.current - TOTAL_FRAMES * 0.5) {
            currentFrameRef.current = targetFrameRef.current;
          } else {
            const alpha = 1 - Math.exp(-16 * dt);
            currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * alpha;
          }

          const nextPhase = getPhaseForProgress(nextProgress);
          setCurrentPhase((prev) => (prev !== nextPhase ? nextPhase : prev));
        } else {
          const diff = targetFrameRef.current - currentFrameRef.current;
          if (Math.abs(diff) > 0.002) {
            const alpha = 1 - Math.exp(-12 * dt);
            currentFrameRef.current += diff * alpha;
          } else {
            currentFrameRef.current = targetFrameRef.current;
          }
        }

        if (Math.abs(currentFrameRef.current - lastDrawnFloatRef.current) > 0.002) {
          drawBlendedFrame(currentFrameRef.current);
          lastDrawnFloatRef.current = currentFrameRef.current;
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [drawBlendedFrame]);

  const toggleAutoPlay = () => {
    setIsPlayingAuto((prev) => {
      const next = !prev;
      if (next && progressRef.current >= 0.96) {
        progressRef.current = 0;
        targetFrameRef.current = 0;
      }
      return next;
    });
  };

  const seekToStage = (progress) => {
    setIsPlayingAuto(false);
    isPlayingAutoRef.current = false;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetScrollY = window.scrollY + rect.top + progress * totalScrollable;

    if (lenisInstance) {
      lenisInstance.scrollTo(targetScrollY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  const active = PHASES[currentPhase];
  const activeEyebrow =
    currentPhase === 0 ? `${siteBrand.city} · ${active.eyebrowPrefix}` : active.eyebrow;

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-carbon-950 text-white"
      style={{ height: '240vh' }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* 60FPS Sub-Frame Blended Architectural Assembly Canvas */}
        <div className="absolute inset-0 z-0 select-none">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon-950/75 via-carbon-950/35 to-carbon-950/15 w-full pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/60 via-transparent to-carbon-950/25 pointer-events-none" />
        </div>

        {/* Architectural Viewport Reticle Hairlines */}
        <div className="pointer-events-none absolute inset-x-5 sm:inset-x-10 top-24 bottom-8 z-10 hidden sm:block">
          <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/25" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/25" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/25" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/25" />
        </div>

        <div className="relative z-20 pt-20 sm:pt-24" />

        {/* Main Content */}
        <div className="relative z-20 max-w-site mx-auto px-5 sm:px-10 w-full my-auto flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              >
                <p className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-copper-400 mb-3.5 drop-shadow-sm">
                  {activeEyebrow}
                </p>

                <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] text-white leading-[1.03] tracking-[-0.03em] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                  {active.title} <br />
                  <span className="text-copper-400">{active.highlight}</span>
                </h1>

                <p className="text-sm sm:text-base text-white/90 font-normal leading-relaxed max-w-md mb-6 drop-shadow-sm">
                  {active.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onOpenEstimate()}
                className="group px-6 py-3.5 bg-copper-400 hover:bg-copper-300 text-carbon-950 font-display font-bold text-xs tracking-wider uppercase transition-colors flex items-center gap-2 cursor-pointer shadow-obsidian-lg"
              >
                <span>Book Free Drone Audit</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#portfolio"
                className="px-6 py-3.5 bg-carbon-950/45 backdrop-blur-sm border border-white/35 hover:border-white text-white font-display font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                Selected Work
              </a>
            </div>

            {/* Mobile & Tablet Compact 5-Layer Interactive Dock */}
            <div className="lg:hidden mt-6 bg-carbon-950/80 backdrop-blur-md border border-white/15 p-2.5">
              <div className="flex items-center justify-between gap-2 mb-2 px-1">
                <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-white/70">
                  5-Layer Assembly · {active.label}
                </span>
                <button
                  onClick={toggleAutoPlay}
                  className="text-copper-400 hover:text-white flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider cursor-pointer"
                >
                  {isPlayingAuto ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isPlayingAuto ? 'Pause' : 'Play'}</span>
                </button>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {PHASES.map((step, idx) => {
                  const isActive = currentPhase === idx;
                  return (
                    <button
                      key={step.code}
                      onClick={() => seekToStage(step.pct)}
                      className={`relative py-2 text-center font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${
                        isActive ? 'text-carbon-950 font-bold' : 'text-white/75 bg-white/5'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroPhaseMobileActive"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-copper-400"
                        />
                      )}
                      <span className="relative z-10">{step.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Layer Selector */}
          <div className="hidden lg:flex flex-col w-72 bg-carbon-950/85 backdrop-blur-md border border-white/15 p-4 shadow-obsidian-lg">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/15 text-[10px] font-mono uppercase tracking-[0.18em] text-white/75">
              <span>5-Layer Build</span>
              <span ref={frameCounterRef} className="text-white/50 tabular-nums">
                01 / {TOTAL_FRAMES}
              </span>
              <button
                onClick={toggleAutoPlay}
                className="text-copper-400 hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors font-medium"
              >
                {isPlayingAuto ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlayingAuto ? 'Pause' : 'Play'}</span>
              </button>
            </div>

            <div className="space-y-1">
              {PHASES.map((step, idx) => {
                const isActive = currentPhase === idx;
                return (
                  <button
                    key={step.code}
                    onClick={() => seekToStage(step.pct)}
                    className={`relative w-full px-3 py-2 text-left text-xs transition-colors flex items-center gap-2.5 cursor-pointer ${
                      isActive
                        ? 'text-carbon-950 font-semibold'
                        : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroPhaseActive"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-copper-400"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-[10px] tabular-nums transition-colors ${
                        isActive ? 'text-carbon-950 font-semibold' : 'text-copper-400'
                      }`}
                    >
                      {step.code}
                    </span>
                    <span className="relative z-10 truncate font-sans">{step.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Progress Hairline */}
            <div className="mt-3 pt-2.5 border-t border-white/10">
              <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                <div
                  ref={progressLineRef}
                  className="h-full w-full bg-copper-400 origin-left"
                  style={{ transform: 'scaleX(0.02)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="relative z-20 pb-6 sm:pb-8 flex justify-center">
          <div
            ref={scrollCueRef}
            className="hidden sm:flex flex-col items-center gap-2 transition-opacity duration-500 pointer-events-none"
          >
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-white/60">
              Scroll to Assemble
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[1px] h-5 bg-gradient-to-b from-copper-400 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
