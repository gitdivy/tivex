export type IntentMode = 'theatre' | 'ward';
export type Category = 'ALL' | 'SCRUBS' | 'APRONS' | 'CAPS' | 'BOTTOMS';
export type Currency = 'INR' | 'USD';

export interface Colorway {
  code: string;
  name: string;
  hex: string;
  pantone: string;
  stageBg: string;
  variantImage?: string;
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
    code: 'SG-04',
    name: 'Forest Surgical',
    hex: '#111F1B',
    pantone: 'HEX #111F1B',
    stageBg: 'radial-gradient(circle at 50% 48%, #264038 0%, #111F1B 65%, #080E0C 100%)',
    variantImage: '/images/products/vneck-green.png',
  },
  {
    code: 'OB-01',
    name: 'Obsidian Black',
    hex: '#0B0D10',
    pantone: 'HEX #0B0D10',
    stageBg: 'radial-gradient(circle at 50% 48%, #2B3038 0%, #14171C 65%, #07090B 100%)',
    variantImage: '/images/products/vneck-black.png',
  },
  {
    code: 'CB-08',
    name: 'Cobalt Theatre',
    hex: '#162178',
    pantone: 'HEX #162178',
    stageBg: 'radial-gradient(circle at 50% 48%, #2A389E 0%, #162178 62%, #0A0F3B 100%)',
    variantImage: '/images/products/vneck-cobalt.png',
  },
  {
    code: 'NV-05',
    name: 'Midnight Navy',
    hex: '#142038',
    pantone: 'HEX #142038',
    stageBg: 'radial-gradient(circle at 50% 48%, #273B63 0%, #142038 62%, #090F1C 100%)',
    variantImage: '/images/products/vneck-navy.png',
  },
  {
    code: 'CR-06',
    name: 'Cerulean Ward',
    hex: '#01648A',
    pantone: 'HEX #01648A',
    stageBg: 'radial-gradient(circle at 50% 48%, #1085B3 0%, #01648A 62%, #012E40 100%)',
    variantImage: '/images/products/vneck-cerulean.png',
  },
  {
    code: 'IV-03',
    name: 'Ivory Mist',
    hex: '#B8C4CC',
    pantone: 'PANTONE 13-4108',
    stageBg: 'radial-gradient(circle at 50% 48%, #D4DEE4 0%, #8E9DA8 62%, #39424A 100%)',
    variantImage: '/images/products/vneck-ivory.png',
  },
  {
    code: 'KH-02',
    name: 'Sandstone Khaki',
    hex: '#B5A68E',
    pantone: 'PANTONE 15-1214',
    stageBg: 'radial-gradient(circle at 50% 48%, #D1C4B0 0%, #8F806B 62%, #383128 100%)',
    variantImage: '/images/products/vneck-khaki.png',
  },
  {
    code: 'WN-10',
    name: 'Burgundy Wine',
    hex: '#4A1C24',
    pantone: 'HEX #4A1C24',
    stageBg: 'radial-gradient(circle at 50% 48%, #6E2B37 0%, #4A1C24 62%, #1F0A0E 100%)',
    variantImage: '/images/products/vneck-wine.png',
  },
];

export const MANDARIN_COLORWAYS: Colorway[] = [
  {
    code: 'MC-02',
    name: 'Deep Charcoal',
    hex: '#12141C',
    pantone: 'HEX #12141C',
    stageBg: 'radial-gradient(circle at 50% 48%, #282C3D 0%, #12141C 62%, #07080C 100%)',
    variantImage: '/images/products/mandarin-charcoal.png',
  },
  {
    code: 'MC-01',
    name: 'Obsidian Black',
    hex: '#000000',
    pantone: 'HEX #000000',
    stageBg: 'radial-gradient(circle at 50% 48%, #242424 0%, #0D0D0D 62%, #000000 100%)',
    variantImage: '/images/products/mandarin-black.png',
  },
  {
    code: 'MC-03',
    name: 'Ash Lilac Lab',
    hex: '#B9AEE6',
    pantone: 'HEX #B9AEE6',
    stageBg: 'radial-gradient(circle at 50% 48%, #CFC7F2 0%, #8A7EC2 62%, #342D52 100%)',
    variantImage: '/images/products/mandarin-lilac.png',
  },
  {
    code: 'MC-04',
    name: 'Oxblood Wine',
    hex: '#171214',
    pantone: 'HEX #171214',
    stageBg: 'radial-gradient(circle at 50% 48%, #472833 0%, #26151B 62%, #10080B 100%)',
    variantImage: '/images/products/mandarin-wine.png',
  },
];

export const PANT_COLORWAYS: Colorway[] = [
  {
    code: 'OB-01',
    name: 'Obsidian Black',
    hex: '#0B0D10',
    pantone: 'HEX #0B0D10',
    stageBg: UNIFORM_COLORWAYS[1].stageBg,
    variantImage: '/images/products/pant-black.png',
  },
  {
    code: 'IV-03',
    name: 'Ivory Mist',
    hex: '#B8C4CC',
    pantone: 'PANTONE 13-4108',
    stageBg: UNIFORM_COLORWAYS[5].stageBg,
    variantImage: '/images/products/pant-ivory.png',
  },
  {
    code: 'WN-10',
    name: 'Burgundy Wine',
    hex: '#4A1C24',
    pantone: 'HEX #4A1C24',
    stageBg: UNIFORM_COLORWAYS[7].stageBg,
    variantImage: '/images/products/pant-wine.png',
  },
  {
    code: 'MC-01',
    name: 'Mandarin Obsidian',
    hex: '#000000',
    pantone: 'HEX #000000',
    stageBg: MANDARIN_COLORWAYS[1].stageBg,
    variantImage: '/images/products/pant-mandarin-black.png',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kinetix-scrub-top',
    sku: 'TVX-VN-01',
    name: 'TIVEX KINETIX V-NECK SET',
    edition: '8-Colorway Clinical System',
    category: 'SCRUBS',
    watermark: 'SCRUB SYSTEM',
    priceINR: 3490,
    priceUSD: 48,
    image: '/images/products/vneck-green.png',
    shortDesc:
      'Signature V-neck surgical scrub set engineered with 220 GSM silver-ion weave, twin angled patch pockets, and matching articulated trouser.',
    protocolStep: '02 — CORE',
    badges: ['ANTIMICROBIAL Ag+', '4-WAY KINETIC', 'AUTOCLAVE 134°C'],
    gsm: '220 GSM',
    fibers: [
      { label: 'TENCEL™ LYOCELL', percentage: 58, note: 'Thermoregulating botanical core' },
      { label: 'RECYCLED NYLON 6.6', percentage: 36, note: 'Abrasion & fluid-shedding shell' },
      { label: 'LYCRA® T400 ELASTANE', percentage: 6, note: 'Zero-bagging 360° recovery' },
    ],
    colorways: UNIFORM_COLORWAYS,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'monolith-mandarin-scrub',
    sku: 'TVX-MC-02',
    name: 'MONOLITH MANDARIN SET',
    edition: 'Concealed Placket Edition',
    category: 'SCRUBS',
    watermark: 'MANDARIN CUT',
    priceINR: 3890,
    priceUSD: 54,
    image: '/images/products/mandarin-charcoal.png',
    shortDesc:
      'Minimalist concealed-placket mandarin collar scrub set tailored for senior consultants, surgeons, and clinical directors.',
    protocolStep: '02 — CORE',
    badges: ['CONCEALED PLACKET', 'WRINKLE-FREE', 'ANTIMICROBIAL Ag+'],
    gsm: '235 GSM',
    fibers: [
      { label: 'JAPANESE TWILL NYLON', percentage: 60, note: 'Architectural structure & drape' },
      { label: 'MODAL BOTANICAL', percentage: 32, note: 'Silk-smooth skin contact' },
      { label: 'SPANDEX CORE', percentage: 8, note: 'Dynamic shoulder articulation' },
    ],
    colorways: MANDARIN_COLORWAYS,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'articulated-kinetic-bottom',
    sku: 'TVX-BT-03',
    name: 'ARTICULATED KINETIC PANT',
    edition: '3-Channel Elastic Waist',
    category: 'BOTTOMS',
    watermark: 'KINETIC PANT',
    priceINR: 1990,
    priceUSD: 29,
    image: '/images/products/pant-black.png',
    shortDesc:
      'Gusseted surgical trouser with 3-channel gathered elastic waistband, deep slant hip pockets, and signature woven TIVEX side flag.',
    protocolStep: '03 — LOWER',
    badges: ['3-CHANNEL WAIST', 'DEEP SLANT POCKETS', '4-WAY KINETIC'],
    gsm: '220 GSM',
    fibers: [
      { label: 'TENCEL™ LYOCELL', percentage: 58, note: 'Cool-touch drape for 16h shifts' },
      { label: 'RECYCLED NYLON 6.6', percentage: 36, note: 'High-tensile seam integrity' },
      { label: 'LYCRA® T400 ELASTANE', percentage: 6, note: 'Unrestricted squat & stride mobility' },
    ],
    colorways: PANT_COLORWAYS,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'aegis-fluid-apron',
    sku: 'TVX-AP-04',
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
    colorways: [UNIFORM_COLORWAYS[1], UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[3]],
    sizes: ['ONE SIZE (ADJUSTABLE)'],
  },
  {
    id: 'aero-surgeon-cap',
    sku: 'TVX-CP-05',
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
    colorways: [UNIFORM_COLORWAYS[1], UNIFORM_COLORWAYS[0], UNIFORM_COLORWAYS[3], UNIFORM_COLORWAYS[7]],
    sizes: ['S/M', 'L/XL'],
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
    title: 'Kinetix V-Neck Set',
    subtitle: 'Silver-ion botanical weave with twin angled instrument pockets',
    productId: 'kinetix-scrub-top',
    metric: '99.9% Ag+ SHIELD',
  },
  {
    step: '03',
    zone: 'LOWER / MOBILITY',
    title: 'Articulated Kinetic Pant',
    subtitle: '3-channel elastic waistband with deep slant hip storage',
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
