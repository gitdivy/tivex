import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Layers, ZoomIn, RotateCcw, Crosshair } from 'lucide-react';
import type { IntentMode } from '../data/catalog';

interface Garment3DStageProps {
  intent: IntentMode;
}

interface Hotspot {
  id: string;
  label: string;
  detail: string;
  x: number; // percentage
  y: number; // percentage
  zoom: number;
}

interface InspectionView {
  index: string;
  code: string;
  title: string;
  desc: string;
  image: string;
  metric: string;
  fibers: { name: string; pct: number }[];
  hotspots: Hotspot[];
}

const INSPECTION_VIEWS: InspectionView[] = [
  {
    index: '01',
    code: 'ANGLE 01 // GHOST MANNEQUIN FRONT',
    title: 'Two-Piece Sandstone Scrub Set',
    desc: 'Studio-calibrated V-neck scrub top with twin angled lower patch pockets paired with gathered elastic-waist trousers and woven TIVEX side tag.',
    image: '/images/inspection/scrub-front.jpg',
    metric: '100% TRUE-TO-GARMENT CAPTURE',
    fibers: [
      { name: 'TENCEL™ LYOCELL', pct: 58 },
      { name: 'RECYCLED NYLON 6.6', pct: 36 },
      { name: 'LYCRA® T400 ELASTANE', pct: 6 },
    ],
    hotspots: [
      {
        id: 'neck-label',
        label: 'TIVEX WOVEN NECK LABEL',
        detail: 'Precision Wear satin-woven inner neck label with clean double-turned collar facing.',
        x: 32,
        y: 17,
        zoom: 2.35,
      },
      {
        id: 'patch-pocket',
        label: 'ANGLED PATCH POCKET',
        detail: 'Reinforced double-needle bar-tacked entry built for diagnostic instruments and phones.',
        x: 23,
        y: 65,
        zoom: 2.15,
      },
      {
        id: 'elastic-waist',
        label: '3-CHANNEL ELASTIC WAIST',
        detail: 'High-recovery shirred waistband with internal drawcord and woven TIVEX side flag.',
        x: 80,
        y: 13,
        zoom: 2.25,
      },
    ],
  },
  {
    index: '02',
    code: 'ANGLE 02 // COLLAR & STITCHING MACRO',
    title: 'V-Neck & Precision Topstitch',
    desc: 'Overlapping mitred V-neck collar band with twin-needle topstitching and clean interior finishing engineered for zero skin irritation.',
    image: '/images/inspection/scrub-collar.jpg',
    metric: 'TWIN-NEEDLE REINFORCED',
    fibers: [
      { name: 'COMBED BOTANICAL TWILL', pct: 62 },
      { name: 'SILVER-ION POLYAMIDE', pct: 30 },
      { name: 'ELASTANE RECOVERY', pct: 8 },
    ],
    hotspots: [
      {
        id: 'v-mitre',
        label: 'MITRED V-NECK APEX',
        detail: 'Double-stitched overlapping collar seam prevents curling across 250+ wash cycles.',
        x: 38,
        y: 52,
        zoom: 2.0,
      },
    ],
  },
  {
    index: '03',
    code: 'ANGLE 03 // 3/4 DYNAMIC FIT',
    title: 'Articulated Drape & Side Slit',
    desc: 'Tailored torso taper with side-hem mobility vents and straight-leg trouser silhouette that moves effortlessly through 16-hour theatre shifts.',
    image: '/images/inspection/scrub-angle.jpg',
    metric: '360° SHIFT MOBILITY',
    fibers: [
      { name: 'TENCEL™ LYOCELL', pct: 58 },
      { name: 'RECYCLED NYLON 6.6', pct: 36 },
      { name: 'LYCRA® T400 ELASTANE', pct: 6 },
    ],
    hotspots: [
      {
        id: 'side-tag',
        label: 'WOVEN TIVEX SIDE FLAG',
        detail: 'Signature micro-woven TIVEX emblem anchored into the left hip pocket seam.',
        x: 56,
        y: 58,
        zoom: 2.3,
      },
    ],
  },
  {
    index: '04',
    code: 'ANGLE 04 // REAR SILHOUETTE',
    title: 'Clean Back & Shoulder Yoke',
    desc: 'Uninterrupted rear drape with structured shoulder slope and balanced trouser rise for full coverage during clinical procedures.',
    image: '/images/inspection/scrub-back.jpg',
    metric: 'ISO CLASS 5 FINISH',
    fibers: [
      { name: 'BREATHABLE TWILL SHELL', pct: 64 },
      { name: 'MOISTURE-WICKING CORE', pct: 28 },
      { name: '4-WAY STRETCH MATRIX', pct: 8 },
    ],
    hotspots: [],
  },
];

export const Garment3DStage: React.FC<Garment3DStageProps> = ({ intent }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  // Subtle 3D spatial perspective tilt following pointer
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 24 });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (activeHotspot) return; // Don't override while user is zoomed into a hotspot
    if (latest < 0.34) setActiveIndex(0);
    else if (latest < 0.52) setActiveIndex(1);
    else if (latest < 0.70) setActiveIndex(2);
    else setActiveIndex(3);
  });

  const currentView = INSPECTION_VIEWS[activeIndex];

  const handleSelectView = (idx: number) => {
    setActiveHotspot(null);
    setActiveIndex(idx);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current || activeHotspot) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  // Compute zoom transform origin when a hotspot is active
  const zoomOrigin = activeHotspot
    ? `${activeHotspot.x}% ${activeHotspot.y}%`
    : '50% 50%';
  const zoomScale = activeHotspot ? activeHotspot.zoom : 1;

  return (
    <section
      id="inspection-3d"
      ref={containerRef}
      className="relative py-24 md:py-32 border-t transition-colors duration-500 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              className="text-[10px] font-mono-tech tracking-[0.22em] uppercase flex items-center gap-2 mb-3"
              style={{ color: 'var(--accent-sage)' }}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>STUDIO GARMENT INSPECTION · SANDSTONE EDITION</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              Photographic{' '}
              <span className="font-serif-editorial italic" style={{ color: 'var(--accent-gold)' }}>
                Detail Inspection
              </span>
            </h2>
          </div>

          <div
            className="flex items-center gap-2 text-[10px] font-mono-tech tracking-[0.16em] uppercase"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>HOVER TO TILT · CLICK HOTSPOTS TO INSPECT</span>
          </div>
        </div>

        {/* 2-Column Spatial Studio Stage + Epione Fiber Proportion Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Interactive Spatial Inspection Stage */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-7 relative h-[460px] md:h-[560px] rounded-2xl border overflow-hidden flex items-center justify-center"
            style={{
              background:
                intent === 'theatre'
                  ? 'radial-gradient(circle at 50% 45%, #23282E 0%, #111519 75%)'
                  : 'radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EAE6DD 80%)',
              borderColor: 'var(--border-hairline)',
              perspective: 1100,
            }}
          >
            <motion.div
              style={{
                rotateX: activeHotspot ? 0 : rotateX,
                rotateY: activeHotspot ? 0 : rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-full flex items-center justify-center p-4 md:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView.image}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full flex items-center justify-center overflow-hidden rounded-xl bg-white shadow-2xl"
                >
                  <div className="relative inline-flex items-center justify-center max-h-full max-w-full">
                    <motion.img
                      src={currentView.image}
                      alt={currentView.title}
                      animate={{ scale: zoomScale }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: zoomOrigin }}
                      className="max-h-full max-w-full object-contain select-none block"
                    />

                    {/* Interactive Detail Hotspots positioned relative to image bounds */}
                    {!activeHotspot &&
                      currentView.hotspots.map((spot) => (
                        <button
                          key={spot.id}
                          onClick={() => setActiveHotspot(spot)}
                          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
                          title={spot.label}
                          aria-label={spot.label}
                        >
                          <span className="relative flex h-7 w-7 items-center justify-center">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4B483] opacity-55" />
                            <span className="relative inline-flex rounded-full h-6 w-6 bg-[#0A0D10]/85 border border-[#D4B483] items-center justify-center text-[#D4B483] group-hover:scale-110 transition-transform">
                              <Crosshair className="w-3 h-3" />
                            </span>
                          </span>
                        </button>
                      ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Top-Left Telemetry */}
            <div
              className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full border backdrop-blur-md text-[10px] font-mono-tech tracking-[0.16em]"
              style={{
                backgroundColor: 'var(--glass-bg)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {currentView.code}
            </div>

            {/* Active Hotspot Reset / Callout */}
            {activeHotspot ? (
              <div
                className="absolute bottom-4 left-4 right-4 z-20 p-3.5 rounded-xl border backdrop-blur-md flex items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--glass-bg)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--text-primary)',
                }}
              >
                <div>
                  <div className="text-[10px] font-mono-tech tracking-[0.16em]" style={{ color: 'var(--accent-gold)' }}>
                    {activeHotspot.label}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {activeHotspot.detail}
                  </div>
                </div>
                <button
                  onClick={() => setActiveHotspot(null)}
                  className="px-3 py-1.5 rounded-full border text-[10px] font-mono-tech tracking-[0.14em] uppercase flex items-center gap-1.5 shrink-0 cursor-pointer hover:opacity-80"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>RESET ZOOM</span>
                </button>
              </div>
            ) : (
              <div
                className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-full border backdrop-blur-md text-[10px] font-mono-tech tracking-[0.14em]"
                style={{
                  backgroundColor: 'var(--glass-bg)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--accent-gold)',
                }}
              >
                {currentView.metric}
              </div>
            )}
          </div>

          {/* Right: Angle Selector + Epione Fiber Proportion Bars */}
          <div className="lg:col-span-5 space-y-8">
            {/* Angle Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {INSPECTION_VIEWS.map((item, idx) => (
                <button
                  key={item.index}
                  onClick={() => handleSelectView(idx)}
                  className="px-3.5 py-2 text-[10px] font-mono-tech tracking-[0.16em] border transition-all cursor-pointer"
                  style={{
                    borderColor:
                      activeIndex === idx ? 'var(--accent-gold)' : 'var(--border-hairline)',
                    backgroundColor:
                      activeIndex === idx ? 'var(--bg-elevated)' : 'transparent',
                    color: activeIndex === idx ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {item.index}
                </button>
              ))}
            </div>

            <motion.div
              key={currentView.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <h3 className="text-2xl md:text-3xl font-light">{currentView.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {currentView.desc}
              </p>
            </motion.div>

            {/* Hotspot Quick Pills */}
            {currentView.hotspots.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {currentView.hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(activeHotspot?.id === spot.id ? null : spot)}
                    className="px-3 py-1.5 rounded-full border text-[10px] font-mono-tech tracking-[0.14em] flex items-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      borderColor:
                        activeHotspot?.id === spot.id
                          ? 'var(--accent-gold)'
                          : 'var(--border-hairline)',
                      color:
                        activeHotspot?.id === spot.id
                          ? 'var(--accent-gold)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    <Crosshair className="w-3 h-3" />
                    <span>{spot.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Epione-Inspired Transparent Fiber Proportion Bars */}
            <div
              className="p-5 rounded-xl border space-y-4"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div
                className="text-[10px] font-mono-tech tracking-[0.2em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                TRANSPARENT FIBER PROPORTION MATRIX
              </div>
              {currentView.fibers.map((fiber) => (
                <div key={fiber.name} className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono-tech">
                    <span>{fiber.name}</span>
                    <span style={{ color: 'var(--accent-gold)' }}>{fiber.pct}%</span>
                  </div>
                  <div
                    className="h-1.5 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--border-hairline)' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${fiber.pct}%` }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: 'var(--accent-sage)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
