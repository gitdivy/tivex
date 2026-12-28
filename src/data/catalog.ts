export type IntentMode = 'theatre' | 'ward';
export type Category = 'ALL' | 'SCRUBS' | 'APRONS' | 'CAPS' | 'BOTTOMS';
export type Currency = 'INR' | 'USD';

export interface Colorway {
  code: string;
  name: string;
  hex: string;
  pantone: string;
  stageBg: string;
}

export interface FiberSpec {
  label: string;
  percentage: number;
  note: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  edition: string;
  category: Exclude<Category, 'ALL'>;
  watermark: string;
  priceINR: number;
  priceUSD: number;
  image: string;
  shortDesc: string;
  protocolStep: string;
  badges: string[];
  gsm: string;
  fibers: FiberSpec[];
  colorways: Colorway[];
  sizes: string[];
}

export const UNIFORM_COLORWAYS: Colorway[] = [
  {
    code: 'OB-01',
    name: 'Obsidian Theatre',
    hex: '#1C2024',
    pantone: 'PANTONE 19-4005',
    stageBg: 'radial-gradient(circle at 50% 48%, #343A42 0%, #15181C 65%, #0A0D10 100%)',
  },
  {
    code: 'SG-04',
    name: 'Surgical Sage',
    hex: '#6B7F73',
    pantone: 'PANTONE 16-5806',
    stageBg: 'radial-gradient(circle at 50% 48%, #85998D 0%, #4C5D53 62%, #1D2420 100%)',
  },
  {
    code: 'TS-07',
    name: 'Titanium Slate',
    hex: '#5D646B',
    pantone: 'PANTONE 18-4006',
    stageBg: 'radial-gradient(circle at 50% 48%, #7E868F 0%, #434950 62%, #181B1F 100%)',
  },
  {
    code: 'BS-02',
    name: 'Bone Sterile',
    hex: '#E4DFD5',
    pantone: 'PANTONE 11-0602',
    stageBg: 'radial-gradient(circle at 50% 48%, #ECE8E0 0%, #B8B1A6 62%, #59554E 100%)',
  },
  {
    code: 'CT-09',
    name: 'Cobalt Scrub',
    hex: '#2C4259',
    pantone: 'PANTONE 19-4035',
    stageBg: 'radial-gradient(circle at 50% 48%, #3E5B78 0%, #203142 62%, #0D141C 100%)',
  },
  {
    code: 'AT-11',
    name: 'Ash Lilac Lab',
    hex: '#B0A2C2',
    pantone: 'PANTONE 15-3817',
    stageBg: 'radial-gradient(circle at 50% 48%, #C3B6D4 0%, #7C6E8F 62%, #2C2536 100%)',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kinetix-scrub-top',
    sku: 'TVX-SC-01',
    name: 'TIVEX KINETIX SCRUB TOP',
    edition: 'Surgical Sage Edition',
    category: 'SCRUBS',
    watermark: 'SCRUB SYSTEM',
    priceINR: 3490,
    priceUSD: 48,
    image: '/images/product-scrub-sage.jpg',
    shortDesc:
      'Architectural raglan-cut surgical tunic engineered with 220 GSM silver-ion weave and concealed instrument chest bay.',
    protocolStep: '02 — CORE',
    badges: ['ANTIMICROBIAL Ag+', '4-WAY KINETIC', 'AUTOCLAVE 134°C'],
    gsm: '220 GSM',
    fibers: [
      { label: 'TENCEL™ LYOCELL', percentage: 58, note: 'Thermoregulating botanical core' },
      { label: 'RECYCLED NYLON 6.6', percentage: 36, note: 'Abrasion & fluid-shedding shell' },
      { label: 'LYCRA® T400 ELASTANE', percentage: 6, note: 'Zero-bagging 360° recovery' },
    ],
    colorways: [UNIFORM_COLORWAYS[1], UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[4], UNIFORM_COLORWAYS[3]],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'aegis-fluid-apron',
    sku: 'TVX-AP-02',
    name: 'AEGIS BARRIER APRON',
    edition: 'Titanium Anodized Edition',
    category: 'APRONS',
    watermark: 'FLUID APRON',
    priceINR: 4290,
    priceUSD: 58,
    image: '/images/product-apron-slate.jpg',
    shortDesc:
      'Hydrophobic 3-layer laminated clinical barrier apron with CNC-milled matte aluminum quick-release harness.',
    protocolStep: '04 — BARRIER',
    badges: ['FLUID-SHIELD DWR', 'ANODIZED HARDWARE', 'ZERO-STATIC'],
    gsm: '265 GSM',
    fibers: [
      { label: 'CORDURA® MICRO-RIPSTOP', percentage: 64, note: 'Puncture & splash resistant membrane' },
      { label: 'PTFE-FREE BIO-MEMBRANE', percentage: 24, note: 'Breathable hydrostatic barrier' },
      { label: 'CARBON ANTI-STATIC GRID', percentage: 12, note: 'ESD-safe theatre dissipation' },
    ],
    colorways: [UNIFORM_COLORWAYS[2], UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[3]],
    sizes: ['ONE SIZE (ADJUSTABLE)'],
  },
  {
    id: 'aero-surgeon-cap',
    sku: 'TVX-CP-03',
    name: 'AERO MICRO-PERF CAP',
    edition: 'Obsidian Theatre Edition',
    category: 'CAPS',
    watermark: 'SURGEON CAP',
    priceINR: 1490,
    priceUSD: 22,
    image: '/images/product-cap-obsidian.jpg',
    shortDesc:
      'Laser-perforated ergonomic cranial cap with moisture-wicking terry brow band and zero-pressure loupe anchor.',
    protocolStep: '01 — CROWN',
    badges: ['LASER MICRO-VENT', 'LOUPE ANCHOR', '0.02s WICKING'],
    gsm: '165 GSM',
    fibers: [
      { label: 'COOLMAX® MICRO-PIQUE', percentage: 62, note: 'Rapid sweat evaporation under OR lamps' },
      { label: 'SILVER-ION POLYAMIDE', percentage: 30, note: '99.9% odor & microbe suppression' },
      { label: 'ELASTANE MEMORY BAND', percentage: 8, note: '14-hour zero-tension fit' },
    ],
    colorways: [UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[1], UNIFORM_COLORWAYS[5], UNIFORM_COLORWAYS[4]],
    sizes: ['S/M', 'L/XL'],
  },
  {
    id: 'articulated-kinetic-bottom',
    sku: 'TVX-BT-04',
    name: 'ARTICULATED KINETIC PANT',
    edition: 'Bone Sterile Edition',
    category: 'BOTTOMS',
    watermark: 'KINETIC PANT',
    priceINR: 3690,
    priceUSD: 52,
    image: '/images/product-bottom-bone.jpg',
    shortDesc:
      'Gusseted surgical trouser with articulated knee darts, 6 concealed magnetic-closure pockets, and tapered cuff.',
    protocolStep: '03 — LOWER',
    badges: ['ARTICULATED KNEE', '6-BAY STORAGE', '4-WAY KINETIC'],
    gsm: '220 GSM',
    fibers: [
      { label: 'TENCEL™ LYOCELL', percentage: 58, note: 'Cool-touch drape for 16h shifts' },
      { label: 'RECYCLED NYLON 6.6', percentage: 36, note: 'High-tensile seam integrity' },
      { label: 'LYCRA® T400 ELASTANE', percentage: 6, note: 'Unrestricted squat & stride mobility' },
    ],
    colorways: [UNIFORM_COLORWAYS[3], UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[1], UNIFORM_COLORWAYS[2]],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'monolith-mandarin-scrub',
    sku: 'TVX-SC-05',
    name: 'MONOLITH MANDARIN TUNIC',
    edition: 'Obsidian Night Shift',
    category: 'SCRUBS',
    watermark: 'MANDARIN CUT',
    priceINR: 3890,
    priceUSD: 54,
    image: '/images/hero-scrub-dark.jpg',
    shortDesc:
      'Minimalist concealed-placket mandarin collar scrub top tailored for senior consultants and surgical directors.',
    protocolStep: '02 — CORE',
    badges: ['CONCEALED PLACKET', 'WRINKLE-FREE', 'ANTIMICROBIAL Ag+'],
    gsm: '235 GSM',
    fibers: [
      { label: 'JAPANESE TWILL NYLON', percentage: 60, note: 'Architectural structure & drape' },
      { label: 'MODAL BOTANICAL', percentage: 32, note: 'Silk-smooth skin contact' },
      { label: 'SPANDEX CORE', percentage: 8, note: 'Dynamic shoulder articulation' },
    ],
    colorways: [UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[4], UNIFORM_COLORWAYS[1]],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'lab-coat-hybrid-apron',
    sku: 'TVX-AP-06',
    name: 'ATELIER LAB COAT APRON',
    edition: 'Sterile Studio Edition',
    category: 'APRONS',
    watermark: 'CLINICAL COAT',
    priceINR: 4790,
    priceUSD: 64,
    image: '/images/product-apron-slate.jpg',
    shortDesc:
      'Full-length asymmetric ward coat-apron hybrid with stain-repellent hydrophobic finish and tablet sleeve.',
    protocolStep: '04 — BARRIER',
    badges: ['HYDROPHOBIC NANO', 'TABLET BAY', 'ISO CLASS 5'],
    gsm: '250 GSM',
    fibers: [
      { label: 'COMPACT COTTON-NYLON', percentage: 70, note: 'Crisp clinical authority' },
      { label: 'DWR FLUORINE-FREE', percentage: 22, note: 'Instant liquid bead-off' },
      { label: 'ELASTANE', percentage: 8, note: 'Tailored armhole freedom' },
    ],
    colorways: [UNIFORM_COLORWAYS[2], UNIFORM_COLORWAYS[3], UNIFORM_COLORWAYS[0]],
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

export const SHIFT_PROTOCOL_STEPS = [
  {
    step: '01',
    zone: 'CROWN / CRANIAL',
    title: 'Aero Micro-Perf Cap',
    subtitle: 'Thermal dissipation under high-kelvin surgical lamps',
    productId: 'aero-surgeon-cap',
    metric: '42% COOLER SCALP',
  },
  {
    step: '02',
    zone: 'CORE / TORSO',
    title: 'Kinetix Scrub Top',
    subtitle: 'Silver-ion botanical weave with zero-restrictive raglan gussets',
    productId: 'kinetix-scrub-top',
    metric: '99.9% Ag+ SHIELD',
  },
  {
    step: '03',
    zone: 'LOWER / MOBILITY',
    title: 'Articulated Kinetic Pant',
    subtitle: 'Six-bay instrument geometry with 4-way recovery stretch',
    productId: 'articulated-kinetic-bottom',
    metric: '360° ARTICULATION',
  },
  {
    step: '04',
    zone: 'BARRIER / EXTERIOR',
    title: 'Aegis Fluid Apron',
    subtitle: 'Hydrostatic splash protection with CNC-anodized release',
    productId: 'aegis-fluid-apron',
    metric: '10,000MM FLUID BARRIER',
  },
];
