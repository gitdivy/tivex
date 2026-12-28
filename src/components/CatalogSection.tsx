import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Eye } from 'lucide-react';
import {
  PRODUCTS,
  type Category,
  type Currency,
  type Product,
  type Colorway,
} from '../data/catalog';

interface CatalogSectionProps {
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  currency: Currency;
  onInspectProduct: (product: Product, colorway?: Colorway) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: Category[] = ['ALL', 'SCRUBS', 'APRONS', 'CAPS', 'BOTTOMS'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onSelectCategory,
  currency,
  onInspectProduct,
  onQuickAdd,
}) => {
  const filtered =
    activeCategory === 'ALL'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="catalog-stage"
      className="py-24 md:py-32 border-t transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header + Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className="text-[10px] font-mono-tech tracking-[0.22em] uppercase mb-3"
              style={{ color: 'var(--accent-sage)' }}
            >
              CLINICAL ARCHIVE · 2026 EDITION
            </div>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              The{' '}
              <span className="font-serif-editorial italic" style={{ color: 'var(--accent-gold)' }}>
                Equipment
              </span>{' '}
              Index
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className="px-4 py-2 rounded-full text-[10px] font-mono-tech tracking-[0.16em] border transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                    color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                    borderColor: active ? 'var(--text-primary)' : 'var(--border-hairline)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swiss-Grid Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product, idx) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:border-[#D4B483]/50"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {/* Product Image Frame */}
              <div
                onClick={() => onInspectProduct(product)}
                className="relative aspect-[4/4.2] overflow-hidden cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[9px] font-mono-tech tracking-[0.16em] text-white border border-white/15">
                  {product.protocolStep}
                </div>

                {/* Hover & Keyboard Focus Overlay Actions */}
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectProduct(product);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono-tech tracking-[0.14em] uppercase flex items-center justify-center gap-1.5 hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>INSPECT</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    className="px-4 py-2.5 rounded-full bg-[#D4B483] text-[#0A0D10] text-[10px] font-mono-tech font-medium tracking-[0.14em] uppercase flex items-center gap-1 hover:bg-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ADD</span>
                  </button>
                </div>
              </div>

              {/* Metadata Footer */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                  <span>{product.sku}</span>
                  <span>{product.gsm}</span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    onClick={() => onInspectProduct(product)}
                    className="text-base font-medium tracking-tight cursor-pointer hover:underline underline-offset-4"
                  >
                    {product.name}
                  </h3>
                  <span className="font-mono-tech text-sm font-medium shrink-0">
                    {currency === 'INR'
                      ? `₹${product.priceINR.toLocaleString('en-IN')}`
                      : `$${product.priceUSD}`}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  {/* Colorway Dots */}
                  <div className="flex items-center gap-1.5">
                    {product.colorways.map((cw) => (
                      <button
                        type="button"
                        key={cw.code}
                        title={cw.name}
                        onClick={() => onInspectProduct(product, cw)}
                        className="w-4 h-4 rounded-full border border-white/25 cursor-pointer hover:scale-125 transition-transform"
                        style={{ backgroundColor: cw.hex }}
                        aria-label={`Inspect ${product.name} in ${cw.name}`}
                      />
                    ))}
                  </div>

                  {/* Primary Badge */}
                  <span
                    className="text-[9px] font-mono-tech tracking-[0.12em] uppercase"
                    style={{ color: 'var(--accent-sage)' }}
                  >
                    {product.badges[0]}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
