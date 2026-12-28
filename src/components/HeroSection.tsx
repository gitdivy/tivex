import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ShieldCheck, Sparkles } from 'lucide-react';
import type { IntentMode } from '../data/catalog';

interface HeroSectionProps {
  intent: IntentMode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ intent }) => {
  const { scrollY } = useScroll();
  const imgScale = useTransform(scrollY, [0, 700], [1.04, 1.16]);
  const imgY = useTransform(scrollY, [0, 700], [0, 90]);
  const contentOpacity = useTransform(scrollY, [0, 480], [1, 0.15]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-end pb-14 md:pb-20 pt-32">
      {/* Background Parallax Editorial Photography */}
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-scrub-dark.jpg"
          alt="Tivex Surgical Uniform System"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background:
              intent === 'theatre'
                ? 'linear-gradient(180deg, rgba(10,13,16,0.45) 0%, rgba(10,13,16,0.35) 45%, rgba(10,13,16,0.96) 100%)'
                : 'linear-gradient(180deg, rgba(244,241,234,0.35) 0%, rgba(20,23,26,0.45) 55%, rgba(10,13,16,0.92) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
      >
        <div className="lg:col-span-8 space-y-6">
          {/* SEASE-style Prompt / Intent Tag */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-[10px] font-mono-tech tracking-[0.2em] uppercase text-[#E8E4DC]"
          >
            <Sparkles className="w-3 h-3 text-[#D4B483]" />
            <span>
              {intent === 'theatre'
                ? 'PROTOCOL 01 · HIGH-ACUITY SURGICAL SYSTEM'
                : 'PROTOCOL 02 · CONTINUOUS WARD PERFORMANCE'}
            </span>
          </motion.div>

          {/* Epione + SEASE Synthesized Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.96] tracking-tight text-[#F2EFE9]"
          >
            <span className="font-light block">Engineered for</span>
            <span className="font-serif-editorial italic font-normal text-[#D4B483]">
              the Theatre.
            </span>{' '}
            <span className="font-light">Tailored for</span>{' '}
            <span className="font-semibold">Humanity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="max-w-xl text-sm md:text-base text-[#C4C8CC] font-light leading-relaxed"
          >
            Clinical-grade scrubs, hydrophobic barrier aprons, laser-perforated surgeon caps, and
            articulated kinetic bottoms. Built with Swiss atelier precision to outlast 16-hour shifts.
          </motion.p>

          {/* SEASE Chamfered CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={() => scrollTo('catalog-stage')}
              className="btn-chamfer bg-[#F2EFE9] text-[#0A0D10] px-7 py-3.5 text-xs font-mono-tech font-medium tracking-[0.18em] uppercase flex items-center gap-2 hover:bg-[#D4B483] transition-colors cursor-pointer"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollTo('shift-protocol')}
              className="btn-chamfer border border-white/30 bg-black/35 backdrop-blur-md text-[#F2EFE9] px-7 py-3.5 text-xs font-mono-tech tracking-[0.18em] uppercase hover:border-[#D4B483] hover:text-[#D4B483] transition-colors cursor-pointer"
            >
              BUILD SHIFT PROTOCOL
            </button>
          </motion.div>
        </div>

        {/* Right Side: Patike "Start to Scroll" + Clinical Authority Badges */}
        <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-6">
          <div className="grid grid-cols-2 gap-2.5 w-full max-w-xs">
            {[
              { label: 'Ag+ SHIELD', val: '99.9%' },
              { label: 'FLUID BARRIER', val: '220 GSM' },
              { label: 'STRETCH', val: '4-WAY' },
              { label: 'WASH CYCLES', val: '250+' },
            ].map((badge) => (
              <div
                key={badge.label}
                className="border border-white/15 bg-black/45 backdrop-blur-md px-3 py-2.5"
              >
                <div className="text-[9px] font-mono-tech tracking-[0.16em] text-[#9DA6B0]">
                  {badge.label}
                </div>
                <div className="text-sm font-mono-tech font-medium text-[#F2EFE9] mt-0.5">
                  {badge.val}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollTo('inspection-3d')}
            className="flex items-center gap-3 text-[10px] font-mono-tech tracking-[0.24em] uppercase text-[#D4B483] hover:text-white transition-colors cursor-pointer group"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>START TO SCROLL · 3D INSPECTION</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              ↓
            </motion.span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
