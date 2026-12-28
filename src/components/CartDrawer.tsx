import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import type { Colorway, Currency, Product } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  colorway: Colorway;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const checkoutTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      const focusTimer = window.setTimeout(() => {
        const firstBtn = drawerRef.current?.querySelector<HTMLElement>('button, [href], input, [tabindex]:not([tabindex="-1"])');
        firstBtn?.focus();
      }, 20);
      return () => window.clearTimeout(focusTimer);
    } else {
      if (checkoutTimerRef.current !== null) {
        window.clearTimeout(checkoutTimerRef.current);
        checkoutTimerRef.current = null;
      }
      setCheckedOut(false);
      prevFocusRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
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
  }, [isOpen, onClose]);

  const subtotalINR = items.reduce((sum, i) => sum + i.product.priceINR * i.quantity, 0);
  const subtotalUSD = items.reduce((sum, i) => sum + i.product.priceUSD * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const qualifiesBundle = totalCount >= 4;
  const discountRate = qualifiesBundle ? 0.15 : 0;

  const finalINR = Math.round(subtotalINR * (1 - discountRate));
  const finalUSD = Math.round(subtotalUSD * (1 - discountRate));

  const handleCheckout = () => {
    setCheckedOut(true);
    if (checkoutTimerRef.current !== null) {
      window.clearTimeout(checkoutTimerRef.current);
    }
    checkoutTimerRef.current = window.setTimeout(() => {
      checkoutTimerRef.current = null;
      onClear();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l flex flex-col justify-between shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {/* Header */}
            <div
              className="px-6 py-5 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div>
                <div className="text-[10px] font-mono-tech tracking-[0.2em] uppercase" style={{ color: 'var(--accent-sage)' }}>
                  CLINICAL DISPATCH
                </div>
                <h3 id="cart-drawer-title" className="text-lg font-medium mt-0.5">
                  Your Kit ({totalCount})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--border-hairline)' }}
                aria-label="Close bag"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16">
                  <CheckCircle2 className="w-12 h-12" style={{ color: 'var(--accent-sage)' }} />
                  <h4 className="text-xl font-medium">Protocol Order Dispatched</h4>
                  <p className="text-xs max-w-xs" style={{ color: 'var(--text-secondary)' }}>
                    Your sterile-packed Tivex clinical uniform kit is queued for priority dispatch.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-2">
                  <div className="font-serif-editorial italic text-2xl" style={{ color: 'var(--text-muted)' }}>
                    Your kit is empty
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Explore the archive or add the 4-Piece Shift Protocol for 15% off.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="p-3.5 rounded-xl border flex gap-4"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <img
                      src={item.colorway.variantImage || item.product.image}
                      alt={`${item.product.name} — ${item.colorway.name}`}
                      className="w-20 h-24 rounded-lg object-cover shrink-0 bg-white"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-semibold leading-snug">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemove(item.key)}
                            className="opacity-50 hover:opacity-100 cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-[10px] font-mono-tech mt-1" style={{ color: 'var(--text-muted)' }}>
                          {item.colorway.name} · SIZE {item.size}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div
                          className="inline-flex items-center border rounded-full"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <button
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-[11px] font-mono-tech">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-mono-tech font-medium">
                          {currency === 'INR'
                            ? `₹${(item.product.priceINR * item.quantity).toLocaleString('en-IN')}`
                            : `$${item.product.priceUSD * item.quantity}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div
                className="p-6 border-t space-y-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {qualifiesBundle && (
                  <div
                    className="px-3 py-2 rounded-lg text-[10px] font-mono-tech tracking-[0.12em] flex justify-between"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent-sage)',
                    }}
                  >
                    <span>4+ PIECE SHIFT PROTOCOL DISCOUNT</span>
                    <span>-15% APPLIED</span>
                  </div>
                )}

                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-mono-tech tracking-[0.16em] uppercase" style={{ color: 'var(--text-secondary)' }}>
                    ESTIMATED TOTAL
                  </span>
                  <span className="text-xl font-mono-tech font-semibold">
                    {currency === 'INR' ? `₹${finalINR.toLocaleString('en-IN')}` : `$${finalUSD}`}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full btn-chamfer py-4 text-xs font-mono-tech font-medium tracking-[0.18em] uppercase cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                  }}
                >
                  PROCEED TO STERILE CHECKOUT
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
