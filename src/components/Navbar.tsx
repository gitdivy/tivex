import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Sun, Moon, Activity } from 'lucide-react';
import type { Category, Currency, IntentMode } from '../data/catalog';

interface NavbarProps {
  intent: IntentMode;
  onToggleIntent: () => void;
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  currency: Currency;
  onToggleCurrency: () => void;
  bagCount: number;
  onOpenBag: () => void;
  categoryCounts: Record<Category, number>;
}

const CATEGORIES: Category[] = ['ALL', 'SCRUBS', 'APRONS', 'CAPS', 'BOTTOMS'];

export const Navbar: React.FC<NavbarProps> = ({
  intent,
  onToggleIntent,
  activeCategory,
  onSelectCategory,
  currency,
  onToggleCurrency,
  bagCount,
  onOpenBag,
  categoryCounts,
}) => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* SEASE-inspired Top Telemetry Bar */}
      <div
        className="pointer-events-auto w-full border-b px-4 md:px-8 py-2 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase font-mono-tech backdrop-blur-md transition-colors duration-500"
        style={{
          backgroundColor: 'var(--glass-bg)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-secondary)',
        }}
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3 h-3" style={{ color: 'var(--accent-sage)' }} />
            <span className="hidden sm:inline">
              {intent === 'theatre' ? 'OR THEATRE · 18.0°C · ISO CLASS 5' : 'CLINICAL WARD · 22.5°C · DAY SHIFT'}
            </span>
            <span className="sm:hidden">{intent === 'theatre' ? 'OR · 18°C' : 'WARD · 22°C'}</span>
          </span>
          <span className="hidden lg:inline opacity-50">|</span>
          <span className="hidden lg:inline">AUTOCLAVE-SAFE 134°C · Ag+ ACTIVE</span>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          {/* Currency Switcher */}
          <button
            onClick={onToggleCurrency}
            className="hover:opacity-100 opacity-75 transition-opacity cursor-pointer"
            title="Switch Currency"
          >
            {currency === 'INR' ? 'INR ₹' : 'USD $'}
          </button>

          <span className="opacity-30">|</span>

          {/* SEASE Dual-Intent Mode Toggle */}
          <button
            onClick={onToggleIntent}
            className="flex items-center gap-2 px-2.5 py-1 rounded-full border cursor-pointer transition-all duration-300"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle Clinical Intent Mode"
          >
            {intent === 'theatre' ? (
              <>
                <Moon className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} />
                <span>THEATRE MODE</span>
              </>
            ) : (
              <>
                <Sun className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} />
                <span>WARD MODE</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Patike-inspired Floating Center Glassmorphic Pill Navigation */}
      <div className="max-w-7xl mx-auto px-4 pt-3 flex items-center justify-between gap-3">
        {/* Left Category Filter Pill (Desktop) */}
        <nav
          className="pointer-events-auto hidden lg:flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl"
          style={{
            backgroundColor: 'var(--glass-bg)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory(cat);
                  scrollToSection('catalog-stage');
                }}
                className="relative px-3.5 py-1.5 rounded-full text-[10px] font-mono-tech tracking-[0.14em] transition-colors cursor-pointer"
                style={{
                  color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="nav-cat-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--text-primary)' }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat}
                  <span className="opacity-60 text-[9px]">{String(categoryCounts[cat]).padStart(2, '0')}</span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Center Brand + Quick Actions Pill */}
        <div
          className="pointer-events-auto mx-auto lg:mx-0 flex items-center gap-4 px-5 py-2 rounded-full border backdrop-blur-xl shadow-2xl"
          style={{
            backgroundColor: 'var(--glass-bg)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center bg-white/95 px-2.5 py-1 rounded-full cursor-pointer hover:opacity-90 transition-opacity"
            aria-label="TIVEX Precision Wear Home"
          >
            <img
              src="/images/logo-horizontal.png"
              alt="TIVEX Precision Wear"
              className="h-4 md:h-5 w-auto object-contain"
            />
          </button>

          <span className="h-3.5 w-px" style={{ backgroundColor: 'var(--border-hairline)' }} />

          <div className="flex items-center gap-3 text-[10px] font-mono-tech tracking-[0.14em]">
            <button
              onClick={() => scrollToSection('inspection-3d')}
              className="hover:opacity-100 opacity-75 transition-opacity cursor-pointer hidden sm:inline"
              style={{ color: 'var(--text-primary)' }}
            >
              3D LAB
            </button>
            <button
              onClick={() => scrollToSection('shift-protocol')}
              className="hover:opacity-100 opacity-75 transition-opacity cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              PROTOCOL
            </button>
            <button
              onClick={() => scrollToSection('catalog-stage')}
              className="hover:opacity-100 opacity-75 transition-opacity cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              ARCHIVE
            </button>
          </div>

          <span className="h-3.5 w-px" style={{ backgroundColor: 'var(--border-hairline)' }} />

          <button
            onClick={onOpenBag}
            className="relative flex items-center gap-1.5 text-[11px] font-mono-tech cursor-pointer group"
            style={{ color: 'var(--text-primary)' }}
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
            <span>{String(bagCount).padStart(2, '0')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
