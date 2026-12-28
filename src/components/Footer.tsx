import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      className="border-t py-16 md:py-24 transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block bg-white rounded-xl p-2.5 border border-black/10 shadow-sm">
              <img
                src="/images/logo-stacked.jpg"
                alt="TIVEX Precision Wear — A Quantum Attire LLP Brand"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              TIVEX™ Precision Wear (A Quantum Attire LLP Brand). Clinical apparel engineered in
              India for global operating theatres and medical institutions.
            </p>
            <div className="text-[10px] font-mono-tech tracking-[0.18em]" style={{ color: 'var(--accent-gold)' }}>
              ISO CLASS 5 · ASTM E2149 · AUTOCLAVE 134°C CERTIFIED
            </div>
          </div>

          <div className="md:col-span-2 space-y-3 text-xs">
            <div className="text-[10px] font-mono-tech tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
              SYSTEMS
            </div>
            <ul className="space-y-2" style={{ color: 'var(--text-secondary)' }}>
              <li><a href="#catalog-stage" className="hover:underline">Surgical Scrubs</a></li>
              <li><a href="#catalog-stage" className="hover:underline">Barrier Aprons</a></li>
              <li><a href="#catalog-stage" className="hover:underline">Surgeon Caps</a></li>
              <li><a href="#catalog-stage" className="hover:underline">Kinetic Bottoms</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-xs">
            <div className="text-[10px] font-mono-tech tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
              ATELIER
            </div>
            <ul className="space-y-2" style={{ color: 'var(--text-secondary)' }}>
              <li><a href="#inspection-3d" className="hover:underline">3D Textile Lab</a></li>
              <li><a href="#shift-protocol" className="hover:underline">Shift Protocol</a></li>
              <li>
                <a
                  href="mailto:concierge@tivex.in?subject=TIVEX%20Hospital%20Bulk%20Order%20Inquiry"
                  className="hover:underline"
                >
                  Hospital Bulk Orders
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[10px] font-mono-tech tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
              INSTITUTIONAL CONCIERGE
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Outfitting a surgical department or multi-specialty clinic? Request custom embroidery & sizing kits.
            </p>
            <a
              href="mailto:concierge@tivex.in?subject=TIVEX%20Clinical%20Kit%20Request"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech tracking-[0.14em] uppercase hover:underline"
              style={{ color: 'var(--accent-gold)' }}
            >
              <span>REQUEST CLINICAL KIT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono-tech tracking-[0.16em]"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>© 2026 TIVEX CLINICAL APPAREL. ALL RIGHTS RESERVED.</span>
          <span>ENGINEERED FOR PRECISION · DESIGNED TO STAND APART</span>
        </div>
      </div>
    </footer>
  );
};
