import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PRODUCTS, type Currency, type Product, type Colorway } from '../data/catalog';

interface PatikeStageProps {
  currency: Currency;
  onInspectProduct: (product: Product, colorway?: Colorway) => void;
}

export const PatikeStage: React.FC<PatikeStageProps> = ({ currency, onInspectProduct }) => {
  const featured = PRODUCTS;
  const [index, setIndex] = useState(0);
  const activeProduct = featured[index];
  const [activeColorway, setActiveColorway] = useState<Colorway>(activeProduct.colorways[0]);
  const displayImage = activeColorway.variantImage || activeProduct.image;

  const handleSelectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + featured.length) % featured.length;
    setIndex(normalized);
    setActiveColorway(featured[normalized].colorways[0]);
  };

  const nextProduct = featured[(index + 1) % featured.length];

  return (
    <section className="relative w-full overflow-hidden border-t" style={{ borderColor: 'var(--border-hairline)' }}>
      {/* Atmospheric Radial Stage (Patike Zurich Signature) */}
      <div
        className="relative min-h-[78vh] md:min-h-[86vh] w-full flex flex-col justify-between px-6 md:px-14 py-12 md:py-16 transition-all duration-700"
        style={{ background: activeColorway.stageBg }}
      >
        {/* Top Metadata Row */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech tracking-[0.2em] uppercase text-white/75">
          <span>ATELIER GALLERY · PATIKE EDITION</span>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
          </span>
        </div>

        {/* Center Stage: Giant Watermark + Floating Tactile Object + Next Peek */}
        <div className="relative flex-1 flex items-center justify-center my-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.watermark}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 0.13, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
            >
              <span className="text-[14vw] md:text-[10.5vw] font-bold tracking-[0.06em] uppercase text-white whitespace-nowrap leading-none">
                {activeProduct.watermark}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Main Floating Product */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeProduct.id}-${activeColorway.code}`}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.94 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => onInspectProduct(activeProduct, activeColorway)}
              className="relative z-10 w-64 sm:w-80 md:w-[390px] aspect-[4/4.3] rounded-2xl overflow-hidden shadow-[0_38px_80px_rgba(0,0,0,0.55)] cursor-pointer border border-white/15 group bg-white"
            >
              <img
                src={displayImage}
                alt={`${activeProduct.name} — ${activeColorway.name}`}
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle colorway tint ring */}
              <div
                className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-[9px] font-mono-tech tracking-[0.16em] uppercase bg-black/55 backdrop-blur-md text-white border border-white/20 flex items-center gap-1.5"
              >
                <span
                  className="w-2 h-2 rounded-full border border-white/40"
                  style={{ backgroundColor: activeColorway.hex }}
                />
                {activeColorway.code}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Peek Card (Patike Carousel Cue) */}
          <motion.button
            onClick={() => handleSelectIndex(index + 1)}
            whileHover={{ x: -6, opacity: 0.95 }}
            className="hidden xl:block absolute right-0 w-44 aspect-[4/4.3] rounded-xl overflow-hidden opacity-45 border border-white/15 shadow-2xl cursor-pointer transition-opacity"
            title={`Next: ${nextProduct.name}`}
          >
            <img
              src={nextProduct.image}
              alt={nextProduct.name}
              className="w-full h-full object-cover"
            />
          </motion.button>
        </div>

        {/* Bottom Info + Discover Controls */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="text-[10px] font-mono-tech tracking-[0.22em] uppercase text-white/65">
              {activeProduct.sku} · {activeProduct.gsm} ·{' '}
              {currency === 'INR'
                ? `₹${activeProduct.priceINR.toLocaleString('en-IN')}`
                : `$${activeProduct.priceUSD}`}
            </div>
            <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">
              {activeProduct.name}
            </h3>
            <p className="font-serif-editorial italic text-xl md:text-2xl text-white/85">
              {activeColorway.name} Edition
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleSelectIndex(index - 1)}
              className="w-10 h-10 rounded-full border border-white/30 bg-black/25 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
              aria-label="Previous Garment"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleSelectIndex(index + 1)}
              className="w-10 h-10 rounded-full border border-white/30 bg-black/25 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
              aria-label="Next Garment"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onInspectProduct(activeProduct, activeColorway)}
              className="px-6 py-2.5 rounded-full bg-white text-[#0A0D10] text-[11px] font-mono-tech font-medium tracking-[0.16em] uppercase flex items-center gap-2 hover:bg-[#D4B483] transition-colors cursor-pointer"
            >
              <span>DISCOVER</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Uniform Colorway Swiss Grid (Patike Tactile Swatch Matrix) */}
      <div
        className="w-full border-t px-6 md:px-14 py-8 transition-colors duration-500"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div
              className="text-[10px] font-mono-tech tracking-[0.2em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              UNIFORM COLORWAY MATRIX
            </div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Select a clinical dye standard to recalibrate stage atmosphere
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {activeProduct.colorways.map((cw) => {
              const selected = activeColorway.code === cw.code;
              return (
                <button
                  key={cw.code}
                  onClick={() => setActiveColorway(cw)}
                  className="group text-left p-2.5 rounded-lg border transition-all cursor-pointer"
                  style={{
                    borderColor: selected ? 'var(--accent-gold)' : 'var(--border-hairline)',
                    backgroundColor: selected ? 'var(--bg-elevated)' : 'transparent',
                  }}
                >
                  <div
                    className="w-full h-7 rounded-sm mb-2 border border-white/10 transition-transform group-hover:scale-[1.03]"
                    style={{ backgroundColor: cw.hex }}
                  />
                  <div className="text-[10px] font-mono-tech font-medium">{cw.code}</div>
                  <div
                    className="text-[9px] truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {cw.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
