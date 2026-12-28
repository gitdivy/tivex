import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ShieldCheck } from 'lucide-react';
import type { Colorway, Currency, Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  initialColorway?: Colorway;
  currency: Currency;
  onClose: () => void;
  onAddToBag: (product: Product, colorway: Colorway, size: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialColorway,
  currency,
  onClose,
  onAddToBag,
}) => {
  const [selectedColorway, setSelectedColorway] = useState<Colorway | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [justAdded, setJustAdded] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (product) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      setSelectedColorway(initialColorway || product.colorways[0]);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setJustAdded(false);
      const timer = window.setTimeout(() => {
        const firstBtn = dialogRef.current?.querySelector<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])');
        firstBtn?.focus();
      }, 20);
      return () => {
        window.clearTimeout(timer);
        prevFocusRef.current?.focus();
      };
    }
  }, [product, initialColorway]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product || !selectedColorway) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedColorway, selectedSize);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 650);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full border flex items-center justify-center backdrop-blur-md cursor-pointer hover:opacity-80"
            style={{
              backgroundColor: 'var(--glass-bg)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Visual Stage */}
          <div
            className="lg:col-span-6 relative min-h-[320px] lg:min-h-[560px] flex items-center justify-center p-8"
            style={{ background: selectedColorway.stageBg }}
          >
            <img
              src={selectedColorway.variantImage || product.image}
              alt={`${product.name} — ${selectedColorway.name}`}
              className="w-full max-w-sm rounded-xl shadow-2xl object-contain bg-white border border-white/15"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-[10px] font-mono-tech tracking-[0.16em] text-white border border-white/15">
              {selectedColorway.code} · {selectedColorway.pantone}
            </div>
          </div>

          {/* Right Clinical Spec & Purchase Controls */}
          <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-[10px] font-mono-tech tracking-[0.18em]" style={{ color: 'var(--text-muted)' }}>
                <span>{product.sku} · {product.protocolStep}</span>
                <span>{product.gsm}</span>
              </div>

              <div>
                <h3 id="product-modal-title" className="text-2xl md:text-3xl font-semibold tracking-tight">
                  {product.name}
                </h3>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-serif-editorial italic text-xl" style={{ color: 'var(--accent-gold)' }}>
                    {selectedColorway.name} Edition
                  </span>
                  <span className="font-mono-tech text-xl font-medium">
                    {currency === 'INR'
                      ? `₹${product.priceINR.toLocaleString('en-IN')}`
                      : `$${product.priceUSD}`}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {product.shortDesc}
              </p>

              {/* Technical Badges */}
              <div className="flex flex-wrap gap-2">
                {product.badges.map((b) => (
                  <span
                    key={b}
                    className="px-2.5 py-1 text-[9px] font-mono-tech tracking-[0.14em] border rounded-full flex items-center gap-1"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--accent-sage)',
                    }}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {b}
                  </span>
                ))}
              </div>

              {/* Colorway Selector */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono-tech tracking-[0.18em] uppercase" style={{ color: 'var(--text-muted)' }}>
                  COLORWAY — {selectedColorway.name}
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colorways.map((cw) => {
                    const active = cw.code === selectedColorway.code;
                    return (
                      <button
                        key={cw.code}
                        onClick={() => setSelectedColorway(cw)}
                        className="w-8 h-8 rounded-full border-2 transition-transform cursor-pointer"
                        style={{
                          backgroundColor: cw.hex,
                          borderColor: active ? 'var(--accent-gold)' : 'transparent',
                          transform: active ? 'scale(1.12)' : 'scale(1)',
                        }}
                        title={cw.name}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono-tech tracking-[0.18em] uppercase" style={{ color: 'var(--text-muted)' }}>
                  SIZE
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className="px-3.5 py-2 text-[11px] font-mono-tech border rounded-md transition-all cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                          color: active ? 'var(--bg-primary)' : 'var(--text-primary)',
                          borderColor: active ? 'var(--text-primary)' : 'var(--border-hairline)',
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Epione Fiber Proportion Breakdown */}
              <div
                className="p-4 rounded-xl border space-y-3"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="text-[9px] font-mono-tech tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
                  FIBER COMPOSITION
                </div>
                {product.fibers.map((f) => (
                  <div key={f.label} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono-tech">
                      <span>{f.label}</span>
                      <span style={{ color: 'var(--accent-gold)' }}>{f.percentage}%</span>
                    </div>
                    <div className="h-1 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border-hairline)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${f.percentage}%`, backgroundColor: 'var(--accent-sage)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleAdd}
              className="w-full btn-chamfer py-4 text-xs font-mono-tech font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              style={{
                backgroundColor: justAdded ? 'var(--accent-sage)' : 'var(--text-primary)',
                color: 'var(--bg-primary)',
              }}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO CLINICAL BAG</span>
                </>
              ) : (
                <span>ADD TO CLINICAL BAG</span>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
