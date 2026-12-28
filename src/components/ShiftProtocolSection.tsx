import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Shield } from 'lucide-react';
import { PRODUCTS, SHIFT_PROTOCOL_STEPS, type Currency, type Product } from '../data/catalog';

interface ShiftProtocolSectionProps {
  currency: Currency;
  onAddProtocolSet: (products: Product[]) => void;
  onInspectProduct: (product: Product) => void;
}

export const ShiftProtocolSection: React.FC<ShiftProtocolSectionProps> = ({
  currency,
  onAddProtocolSet,
  onInspectProduct,
}) => {
  const [shiftMode, setShiftMode] = useState<'12H' | '24H'>('12H');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const protocolProducts = SHIFT_PROTOCOL_STEPS.map((s) =>
    PRODUCTS.find((p) => p.id === s.productId)
  ).filter((p): p is Product => Boolean(p));

  const totalINR = Math.round(
    protocolProducts.reduce((sum, p) => sum + p.priceINR, 0) * 0.85
  );
  const totalUSD = Math.round(
    protocolProducts.reduce((sum, p) => sum + p.priceUSD, 0) * 0.85
  );

  const handleAddSet = () => {
    onAddProtocolSet(protocolProducts);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <section
      id="shift-protocol"
      className="py-24 md:py-32 border-t transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div
              className="text-[10px] font-mono-tech tracking-[0.22em] uppercase mb-3"
              style={{ color: 'var(--accent-sage)' }}
            >
              EPIONE-INSPIRED CLINICAL AUTHORITY · NUMBERED SHIFT PROTOCOL
            </div>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              The 4-Step{' '}
              <span className="font-serif-editorial italic" style={{ color: 'var(--accent-gold)' }}>
                Shift Protocol
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Engineered as a sequential clinical uniform system—from cranial thermoregulation to
              outermost hydrostatic fluid defense.
            </p>
          </div>

          {/* 12H vs 24H Shift Protocol Switcher */}
          <div
            className="inline-flex p-1 rounded-full border self-start"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {(['12H', '24H'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setShiftMode(mode)}
                className="px-4 py-2 rounded-full text-[10px] font-mono-tech tracking-[0.16em] uppercase transition-all cursor-pointer"
                style={{
                  backgroundColor: shiftMode === mode ? 'var(--text-primary)' : 'transparent',
                  color: shiftMode === mode ? 'var(--bg-primary)' : 'var(--text-secondary)',
                }}
              >
                {mode === '12H' ? '12H OR SHIFT' : '24H TRAUMA CALL'}
              </button>
            ))}
          </div>
        </div>

        {/* Protocol Grid + Macro Lab Study */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* 4 Numbered Protocol Steps */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SHIFT_PROTOCOL_STEPS.map((step, i) => {
              const prod = PRODUCTS.find((p) => p.id === step.productId);
              return (
                <motion.button
                  type="button"
                  key={step.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => prod && onInspectProduct(prod)}
                  className="group p-6 rounded-xl border flex flex-col justify-between gap-6 cursor-pointer transition-all hover:border-[#D4B483]/60 text-left w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B483]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="font-serif-editorial italic text-4xl leading-none"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      {step.step}
                    </span>
                    <span
                      className="text-[9px] font-mono-tech tracking-[0.16em] px-2.5 py-1 rounded-full border"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent-sage)',
                      }}
                    >
                      {step.metric}
                    </span>
                  </div>

                  <div>
                    <div
                      className="text-[10px] font-mono-tech tracking-[0.18em] uppercase mb-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {step.zone}
                    </div>
                    <h3 className="text-lg font-medium group-hover:underline underline-offset-4">
                      {step.title}
                    </h3>
                    <p
                      className="text-xs mt-1.5 leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {shiftMode === '24H'
                        ? `${step.subtitle} · Extended Ag+ odor lock.`
                        : step.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Macro Hydrophobic Textile Study + Bundle CTA */}
          <div
            className="lg:col-span-5 rounded-2xl border overflow-hidden flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="/images/textile-macro.jpg"
                alt="Tivex Hydrophobic Silver-Ion Textile Macro"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <div className="text-[9px] font-mono-tech tracking-[0.2em] text-[#D4B483]">
                    LAB VALIDATION // 200X MACRO
                  </div>
                  <div className="text-sm font-medium mt-0.5">
                    Hydrophobic Silver-Ion Matrix
                  </div>
                </div>
                <Shield className="w-5 h-5 text-[#8CA396]" />
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <div className="flex justify-between py-1.5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <span className="font-mono-tech">ISO 16603 FLUID RESISTANCE</span>
                  <span className="font-mono-tech text-[#8CA396]">PASS · CLASS 4</span>
                </div>
                <div className="flex justify-between py-1.5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <span className="font-mono-tech">ASTM E2149 ANTIMICROBIAL</span>
                  <span className="font-mono-tech text-[#8CA396]">99.92% LOG-3</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="font-mono-tech">PROTOCOL SET SAVINGS</span>
                  <span className="font-mono-tech" style={{ color: 'var(--accent-gold)' }}>
                    -15% BUNDLE
                  </span>
                </div>
              </div>

              <button
                onClick={handleAddSet}
                className="w-full btn-chamfer py-4 px-6 text-xs font-mono-tech font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                style={{
                  backgroundColor: addedFeedback ? 'var(--accent-sage)' : 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                }}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>PROTOCOL SET ADDED TO BAG</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>
                      ADD FULL 4-PIECE SET ·{' '}
                      {currency === 'INR' ? `₹${totalINR.toLocaleString('en-IN')}` : `$${totalUSD}`}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
