import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Garment3DStage } from './components/Garment3DStage';
import { PatikeStage } from './components/PatikeStage';
import { ShiftProtocolSection } from './components/ShiftProtocolSection';
import { CatalogSection } from './components/CatalogSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  PRODUCTS,
  type Category,
  type Colorway,
  type Currency,
  type IntentMode,
  type Product,
} from './data/catalog';

export function App() {
  const [intent, setIntent] = useState<IntentMode>('theatre');
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [inspected, setInspected] = useState<{
    product: Product;
    colorway?: Colorway;
  } | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Apply SEASE-inspired Dual-Intent theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-intent', intent);
  }, [intent]);

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      allowNestedScroll: true,
    });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const categoryCounts = useMemo(() => {
    return {
      ALL: PRODUCTS.length,
      SCRUBS: PRODUCTS.filter((p) => p.category === 'SCRUBS').length,
      APRONS: PRODUCTS.filter((p) => p.category === 'APRONS').length,
      CAPS: PRODUCTS.filter((p) => p.category === 'CAPS').length,
      BOTTOMS: PRODUCTS.filter((p) => p.category === 'BOTTOMS').length,
    };
  }, []);

  const addToBag = (product: Product, colorway: Colorway, size: string) => {
    const key = `${product.id}-${colorway.code}-${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, colorway, size, quantity: 1 }];
    });
  };

  const handleAddProtocolSet = (products: Product[]) => {
    products.forEach((p) => {
      const defaultSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
      addToBag(p, p.colorways[0], defaultSize);
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const bagCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const isModalOpen = bagOpen || Boolean(inspected);

  return (
    <div className="min-h-screen relative grain-overlay">
      <div inert={isModalOpen || undefined}>
        <Navbar
        intent={intent}
        onToggleIntent={() => setIntent((m) => (m === 'theatre' ? 'ward' : 'theatre'))}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        currency={currency}
        onToggleCurrency={() => setCurrency((c) => (c === 'INR' ? 'USD' : 'INR'))}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        categoryCounts={categoryCounts}
      />

      <main>
        <HeroSection intent={intent} />
        <Garment3DStage intent={intent} />
        <PatikeStage
          currency={currency}
          onInspectProduct={(product, colorway) => setInspected({ product, colorway })}
        />
        <ShiftProtocolSection
          currency={currency}
          onAddProtocolSet={handleAddProtocolSet}
          onInspectProduct={(product) => setInspected({ product })}
        />
        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          currency={currency}
          onInspectProduct={(product, colorway) => setInspected({ product, colorway })}
          onQuickAdd={(product) => {
            const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
            addToBag(product, product.colorways[0], defaultSize);
            setBagOpen(true);
          }}
        />
      </main>

        <Footer />
      </div>

      <ProductModal
        product={inspected?.product || null}
        initialColorway={inspected?.colorway}
        currency={currency}
        onClose={() => setInspected(null)}
        onAddToBag={addToBag}
      />

      <CartDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
