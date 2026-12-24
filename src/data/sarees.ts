export interface SilkSwatch {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  warp: [number, number, number];
  weft: [number, number, number];
  border: [number, number, number];
  zari: [number, number, number];
  swatchHex: string;
  swatchEdge: string;
  portrait: string;
  colorFamily: string;
  kind: string;
}

export const HERO_SILKS: SilkSwatch[] = [
  {
    id: 'magenta-shot',
    name: 'Magenta Shot Silk',
    subtitle: 'Shot silk, magenta on violet',
    price: 29800,
    warp: [0.69, 0.08, 0.41],
    weft: [0.35, 0.09, 0.62],
    border: [0.22, 0.05, 0.25],
    zari: [0.91, 0.72, 0.29],
    swatchHex: 'linear-gradient(135deg, #b8156b 0%, #5b189a 100%)',
    swatchEdge: '#7e124c',
    portrait: '/images/hero-magenta.webp',
    colorFamily: 'Magenta',
    kind: 'Kanjivaram',
  },
  {
    id: 'kumkum-heirloom',
    name: 'Kumkum Heirloom Silk',
    subtitle: 'Three-shuttle korvai, antique zari',
    price: 38400,
    warp: [0.56, 0.08, 0.16],
    weft: [0.38, 0.05, 0.1],
    border: [0.24, 0.03, 0.07],
    zari: [0.93, 0.75, 0.32],
    swatchHex: 'linear-gradient(135deg, #981529 0%, #5e0a16 100%)',
    swatchEdge: '#6d0f1d',
    portrait: '/images/hero-crimson.webp',
    colorFamily: 'Red',
    kind: 'Bridal',
  },
  {
    id: 'marigold-festival',
    name: 'Marigold Temple Silk',
    subtitle: 'Saffron warp, molten amber weft',
    price: 26200,
    warp: [0.85, 0.43, 0.07],
    weft: [0.66, 0.23, 0.05],
    border: [0.38, 0.1, 0.04],
    zari: [0.96, 0.81, 0.37],
    swatchHex: 'linear-gradient(135deg, #df6e12 0%, #a8370c 100%)',
    swatchEdge: '#8b2f0b',
    portrait: '/images/hero-amber.webp',
    colorFamily: 'Gold & Yellow',
    kind: 'Kanjivaram',
  },
  {
    id: 'peacock-tide',
    name: 'Turquoise Tide Silk',
    subtitle: 'Peacock teal with coral weft glint',
    price: 31500,
    warp: [0.06, 0.45, 0.46],
    weft: [0.08, 0.28, 0.36],
    border: [0.04, 0.2, 0.23],
    zari: [0.89, 0.71, 0.3],
    swatchHex: 'linear-gradient(135deg, #0d7a7d 0%, #10495e 100%)',
    swatchEdge: '#0b474b',
    portrait: '/images/hero-teal.webp',
    colorFamily: 'Teal',
    kind: 'Kanjivaram',
  },
  {
    id: 'rani-brocade',
    name: 'Rani Rose Brocade',
    subtitle: 'Woven jasmine buttis, rose-gold zari',
    price: 33900,
    warp: [0.76, 0.1, 0.38],
    weft: [0.51, 0.08, 0.29],
    border: [0.27, 0.04, 0.16],
    zari: [0.92, 0.74, 0.36],
    swatchHex: 'linear-gradient(135deg, #c91860 0%, #7d1249 100%)',
    swatchEdge: '#8f1247',
    portrait: '/images/hero-rani.webp',
    colorFamily: 'Pink',
    kind: 'Banarasi & Paithani',
  },
  {
    id: 'sapphire-darbar',
    name: 'Sapphire Darbar Silk',
    subtitle: 'Midnight indigo, temple gold pallu',
    price: 34200,
    warp: [0.1, 0.19, 0.56],
    weft: [0.06, 0.11, 0.38],
    border: [0.04, 0.06, 0.22],
    zari: [0.92, 0.76, 0.33],
    swatchHex: 'linear-gradient(135deg, #1b3191 0%, #0e1a61 100%)',
    swatchEdge: '#101d63',
    portrait: '/images/hero-cobalt.webp',
    colorFamily: 'Blue',
    kind: 'Kanjivaram',
  },
  {
    id: 'emerald-vaigai',
    name: 'Vaigai Emerald Checks',
    subtitle: 'Forest emerald with antique checks',
    price: 27900,
    warp: [0.07, 0.42, 0.23],
    weft: [0.18, 0.3, 0.09],
    border: [0.35, 0.06, 0.1],
    zari: [0.92, 0.74, 0.3],
    swatchHex: 'linear-gradient(135deg, #146b3b 0%, #2d4c17 100%)',
    swatchEdge: '#164d2b',
    portrait: '/images/hero-emerald.webp',
    colorFamily: 'Green',
    kind: 'Soft Silk',
  },
  {
    id: 'ivory-kasavu',
    name: 'Nilavu Tissue Ivory',
    subtitle: 'Pure spun cream with silver-gold zari',
    price: 24800,
    warp: [0.89, 0.85, 0.74],
    weft: [0.78, 0.7, 0.52],
    border: [0.64, 0.48, 0.2],
    zari: [0.95, 0.8, 0.39],
    swatchHex: 'linear-gradient(135deg, #f3ebd7 0%, #c8ad72 100%)',
    swatchEdge: '#a28343',
    portrait: '/images/hero-ivory.webp',
    colorFamily: 'Ivory & Gold',
    kind: 'Soft Silk',
  },
];

export interface MoodArch {
  id: string;
  label: string;
  caption: string;
  target: string;
  curtainColor: string;
  curtainDark: string;
  curtainHighlight: string;
  zariTint: string;
  backdrop: string;
  portrait: string;
}

export const MOOD_ARCHES: MoodArch[] = [
  {
    id: 'wedding',
    label: 'Wedding Edit',
    caption: 'Kumkum reds for the seven steps',
    target: '#bridal',
    curtainColor: '#8d1424',
    curtainDark: '#4a0710',
    curtainHighlight: '#c92d40',
    zariTint: '#dfab4d',
    backdrop: '/images/mood-edit-1.webp',
    portrait: '/images/mood-edit-1.webp',
  },
  {
    id: 'kanjivaram',
    label: 'Kanjivaram Icons',
    caption: 'Heavyweight korvai temple borders',
    target: '#pick-a-silk',
    curtainColor: '#7b1953',
    curtainDark: '#3f0a2a',
    curtainHighlight: '#b0307b',
    zariTint: '#e2b155',
    backdrop: '/images/mood-edit-2.webp',
    portrait: '/images/mood-edit-2.webp',
  },
  {
    id: 'banarasi',
    label: 'Banarasi Heirlooms',
    caption: 'Broidered kadwa in deep jewel tones',
    target: '#the-muse',
    curtainColor: '#1f2e70',
    curtainDark: '#10183d',
    curtainHighlight: '#3a4ea3',
    zariTint: '#e6c064',
    backdrop: '/images/mood-edit-3.webp',
    portrait: '/images/mood-edit-3.webp',
  },
  {
    id: 'festive',
    label: 'Festive Radiance',
    caption: 'Marigold, lamplight, laughter',
    target: '#try-the-look',
    curtainColor: '#c97510',
    curtainDark: '#693a04',
    curtainHighlight: '#eda038',
    zariTint: '#f5d478',
    backdrop: '/images/mood-edit-4.webp',
    portrait: '/images/mood-edit-4.webp',
  },
  {
    id: 'zari',
    label: 'Zari Signatures',
    caption: 'Pure silver-core threads dipped in gold',
    target: '#the-weave',
    curtainColor: '#185936',
    curtainDark: '#0b2d1b',
    curtainHighlight: '#2c8a56',
    zariTint: '#e4bd5d',
    backdrop: '/images/mood-edit-5.webp',
    portrait: '/images/mood-edit-5.webp',
  },
  {
    id: 'bridal-elan',
    label: 'Bridal Élan',
    caption: 'Woven for the muhurtham dawn',
    target: '#bridal',
    curtainColor: '#9e1941',
    curtainDark: '#52091f',
    curtainHighlight: '#cc3361',
    zariTint: '#f2ca6b',
    backdrop: '/images/mood-edit-6.webp',
    portrait: '/images/mood-edit-6.webp',
  },
];

export interface LookPiece {
  id: string;
  slot: 'saree' | 'blouse' | 'choker' | 'earrings' | 'bangles' | 'belt';
  name: string;
  price: number;
  image: string;
  zoom: { x: number; y: number; scale: number };
}

export interface StyledLook {
  id: string;
  name: string;
  portrait: string;
  accentColor: string;
  pieces: LookPiece[];
}

const makeLookPieces = (
  lookId: string,
  sareeName: string,
  sareePrice: number,
  sareeImg: string,
  blouseName: string,
  blousePrice: number,
  hueShift = 0,
): LookPiece[] => [
  {
    id: `${lookId}-saree`,
    slot: 'saree',
    name: sareeName,
    price: sareePrice,
    image: sareeImg,
    zoom: { x: 50, y: 54, scale: 1.38 },
  },
  {
    id: `${lookId}-blouse`,
    slot: 'blouse',
    name: blouseName,
    price: blousePrice,
    image: '/images/piece-blouse.webp', zoom: { x: 46, y: 31, scale: 1.95 },
  },
  {
    id: `${lookId}-choker`,
    slot: 'choker',
    name: hueShift % 2 === 0 ? 'Coral and Pearl Choker' : 'Temple Lakshmi Haram',
    price: 8800 + (hueShift % 3) * 1400,
    image: '/images/piece-choker.webp', zoom: { x: 49, y: 24, scale: 2.35 },
  },
  {
    id: `${lookId}-earrings`,
    slot: 'earrings',
    name: 'Coral Jhumka Pair',
    price: 4900 + (hueShift % 2) * 800,
    image: '/images/piece-jhumka.webp', zoom: { x: 55, y: 18, scale: 2.5 },
  },
  {
    id: `${lookId}-bangles`,
    slot: 'bangles',
    name: 'Gold and Turquoise Bangles',
    price: 3400 + (hueShift % 3) * 600,
    image: '/images/piece-bangles.webp', zoom: { x: 35, y: 42, scale: 2.15 },
  },
  {
    id: `${lookId}-belt`,
    slot: 'belt',
    name: 'Conch Shell Ottiyanam',
    price: 10400,
    image: '/images/piece-belt.webp', zoom: { x: 50, y: 44, scale: 2.1 },
  },
];

export const STYLED_LOOKS: StyledLook[] = [
  {
    id: 'look-1',
    name: 'Magenta Dusk',
    portrait: '/images/hero-magenta.webp',
    accentColor: '#9f135d',
    pieces: makeLookPieces('l1', 'Magenta Shot Kanjivaram', 29800, '/images/rack-4.webp', 'Violet Zari Blouse', 4100, 1),
  },
  {
    id: 'look-2',
    name: 'Kumkum Dawn',
    portrait: '/images/hero-crimson.webp',
    accentColor: '#8e1b2c',
    pieces: makeLookPieces('l2', 'Kumkum Heirloom Kanjivaram', 38400, '/images/rack-1.webp', 'Crimson Silk Blouse', 4400, 2),
  },
  {
    id: 'look-3',
    name: 'Rani Court',
    portrait: '/images/hero-rani.webp',
    accentColor: '#c3185b',
    pieces: makeLookPieces('l3', 'Rani Rose Brocade', 33900, '/images/rack-4.webp', 'Rose Gold Silk Blouse', 4200, 3),
  },
  {
    id: 'look-4',
    name: 'Turquoise Tide',
    portrait: '/images/hero-teal.webp',
    accentColor: '#0c7a74',
    pieces: makeLookPieces('l4', 'Turquoise Kanjivaram with Fish Pallu', 24600, '/images/rack-6.webp', 'Coral Rose Silk Blouse', 3900, 0),
  },
  {
    id: 'look-5',
    name: 'Sapphire Evening',
    portrait: '/images/hero-cobalt.webp',
    accentColor: '#1b3191',
    pieces: makeLookPieces('l5', 'Sapphire Darbar Kanjivaram', 34200, '/images/rack-2.webp', 'Indigo Zari Blouse', 4300, 4),
  },
  {
    id: 'look-6',
    name: 'Vaigai Canopy',
    portrait: '/images/hero-emerald.webp',
    accentColor: '#166b3a',
    pieces: makeLookPieces('l6', 'Emerald Temple Checks', 27900, '/images/rack-6.webp', 'Maroon Border Blouse', 3800, 5),
  },
  {
    id: 'look-7',
    name: 'Marigold Light',
    portrait: '/images/hero-amber.webp',
    accentColor: '#d97b0b',
    pieces: makeLookPieces('l7', 'Marigold Temple Kanjivaram', 26200, '/images/rack-5.webp', 'Saffron Tissue Blouse', 4000, 6),
  },
  {
    id: 'look-8',
    name: 'Nilavu Ivory',
    portrait: '/images/hero-ivory.webp',
    accentColor: '#b8862f',
    pieces: makeLookPieces('l8', 'Nilavu Tissue Ivory', 24800, '/images/rack-3.webp', 'Champagne Zari Blouse', 3700, 7),
  },
];

export interface MusePanel {
  id: string;
  kind: string;
  name: string;
  caption: string;
  price: number;
  image: string;
}

export const MUSE_PANELS: MusePanel[] = [
  { id: 'm1', kind: 'Georgette silk', name: 'Wine Georgette Flight', caption: 'Plain wine drape, pallu caught mid-swirl.', price: 34800, image: '/images/muse-wine.webp' },
  { id: 'm2', kind: 'Temple Kanjivaram', name: 'Golden Mandapam Drape', caption: 'Burnished temple gold under dusk stone.', price: 42600, image: '/images/muse-gold.webp' },
  { id: 'm3', kind: 'Banarasi silk', name: 'Sandstone Courtyard Silk', caption: 'Crimson brocade glowing at golden hour.', price: 39200, image: '/images/mood-palace.webp' },
  { id: 'm4', kind: 'Festive weave', name: 'Chettinad Marigold', caption: 'Saffron silk woven for warm courtyard afternoons.', price: 27400, image: '/images/mood-courtyard.webp' },
  { id: 'm5', kind: 'Bridal heirloom', name: 'Arakku Sanctum Silk', caption: 'Deep maroon woven beside temple lamps.', price: 48500, image: '/images/hero-crimson.webp' },
  { id: 'm6', kind: 'Shot silk', name: 'Magenta Twilight Weave', caption: 'Two threads dancing between magenta and violet.', price: 29800, image: '/images/hero-magenta.webp' },
  { id: 'm7', kind: 'Korvai silk', name: 'Kumkum Seven Steps', caption: 'Classic bridal crimson bordered in silver-core zari.', price: 38400, image: '/images/hero-rani.webp' },
  { id: 'm8', kind: 'Tissue Kanjivaram', name: 'Subha Gold Tissue', caption: 'Radiant metallic tissue framed in rani pink.', price: 46000, image: '/images/hero-amber.webp' },
  { id: 'm9', kind: 'Kanjivaram silk', name: 'Peacock Tide Drape', caption: 'Ocean teal lit with antique gold fish motifs.', price: 31500, image: '/images/hero-teal.webp' },
  { id: 'm10', kind: 'Soft silk', name: 'Nilavu Kasavu', caption: 'Featherweight ivory tissue with crisp temple border.', price: 24800, image: '/images/hero-ivory.webp' },
];

export interface CatalogSaree {
  id: string;
  name: string;
  kind: 'Kanjivaram' | 'Banarasi & Paithani' | 'Bridal' | 'Soft Silk' | 'Georgette' | 'Cotton';
  colorFamily: 'Red' | 'Gold & Yellow' | 'Pink' | 'Blue' | 'Teal' | 'Green' | 'Ivory';
  price: number;
  priceBand: 'Under ₹15k' | '₹15k – ₹30k' | 'Above ₹30k';
  portrait: string;
  cardBg: string;
  cardFooterBg: string;
  mandalaColor: string;
}

const SAREE_SEED_NAMES: Array<[string, CatalogSaree['kind'], CatalogSaree['colorFamily'], number, string, string, string, string]> = [
  ['Sandhanam Organza', 'Georgette', 'Ivory', 15900, '/images/hero-ivory.webp', '#a267d6', '#4c1f74', '#d8b6f7'],
  ['Maalai Marigold Linen', 'Cotton', 'Gold & Yellow', 8900, '/images/hero-amber.webp', '#2aa49c', '#6c1646', '#74e0d8'],
  ['Arakku Temple Silk', 'Kanjivaram', 'Red', 28400, '/images/hero-crimson.webp', '#f0ba31', '#7f1125', '#ffe18a'],
  ['Kaavi Temple Kanjivaram', 'Kanjivaram', 'Blue', 44200, '/images/hero-cobalt.webp', '#2983d8', '#143377', '#7ac4ff'],
  ['Mayil Peacock Korvai', 'Bridal', 'Teal', 36800, '/images/hero-teal.webp', '#0d8f86', '#063d3a', '#6ae8df'],
  ['Koorai Rani Brocade', 'Banarasi & Paithani', 'Pink', 31200, '/images/hero-rani.webp', '#d94d90', '#631036', '#ffb1d6'],
  ['Vaira Magenta Shot', 'Kanjivaram', 'Pink', 29800, '/images/hero-magenta.webp', '#8e3cc0', '#4d0e4f', '#df9cff'],
  ['Maragatham Checks', 'Soft Silk', 'Green', 22400, '/images/hero-emerald.webp', '#2d9354', '#164222', '#8ee6af'],
  ['Sindoor Muhurtham', 'Bridal', 'Red', 52400, '/images/hero-crimson.webp', '#c82b3a', '#520812', '#ff8b95'],
  ['Ponni Gold Tissue', 'Kanjivaram', 'Gold & Yellow', 38900, '/images/hero-amber.webp', '#e0a525', '#6b4704', '#ffe18d'],
  ['Mullai Ivory Soft', 'Soft Silk', 'Ivory', 14200, '/images/hero-ivory.webp', '#cbb486', '#5a4320', '#f6e7c5'],
  ['Neelam Darbar Weave', 'Banarasi & Paithani', 'Blue', 33600, '/images/hero-cobalt.webp', '#3655b8', '#16245e', '#8fb0ff'],
  ['Pachai Valli Silk', 'Soft Silk', 'Green', 18600, '/images/hero-emerald.webp', '#3f8a4b', '#1b471e', '#9fe0aa'],
  ['Thenmozhi Georgette', 'Georgette', 'Pink', 12900, '/images/hero-rani.webp', '#d65d85', '#5c1831', '#ffadc8'],
  ['Kanchana Bridal Zari', 'Bridal', 'Gold & Yellow', 49500, '/images/hero-amber.webp', '#d48d1e', '#5a3204', '#ffd782'],
  ['Vaigai Handloom Cotton', 'Cotton', 'Teal', 7600, '/images/hero-teal.webp', '#1a8b8e', '#0a3a3d', '#86e2e5'],
  ['Karpagam Deep Wine', 'Banarasi & Paithani', 'Red', 35400, '/images/hero-magenta.webp', '#a42254', '#4d0a24', '#f28eb6'],
  ['Annapakshi Korvai', 'Kanjivaram', 'Teal', 41800, '/images/hero-teal.webp', '#137c8c', '#083a42', '#7fd8e6'],
  ['Vellai Kasavu Border', 'Cotton', 'Ivory', 6800, '/images/hero-ivory.webp', '#d7c39a', '#634f26', '#faf0d7'],
  ['Sengamalam Crimson', 'Bridal', 'Red', 46200, '/images/hero-crimson.webp', '#b62030', '#4f0710', '#ff8c99'],
  ['Manjal Temple Cotton', 'Cotton', 'Gold & Yellow', 8200, '/images/hero-amber.webp', '#df9b22', '#644006', '#ffd67d'],
  ['Thamarai Pink Paithani', 'Banarasi & Paithani', 'Pink', 37900, '/images/hero-rani.webp', '#cb2f7a', '#5a0e32', '#ff9ecc'],
  ['Kuyil Sapphire Soft', 'Soft Silk', 'Blue', 19400, '/images/hero-cobalt.webp', '#3162b5', '#122959', '#90baff'],
  ['Parijatham Emerald', 'Kanjivaram', 'Green', 32100, '/images/hero-emerald.webp', '#1d7d47', '#0a361d', '#7ee6ac'],
  ['Nila Organza Whisper', 'Georgette', 'Ivory', 13800, '/images/hero-ivory.webp', '#a989cb', '#493166', '#dec9f7'],
  ['Madurai Sungudi Silk', 'Cotton', 'Red', 9400, '/images/hero-crimson.webp', '#c83c3c', '#5c1414', '#ff9b9b'],
  ['Yazhini Shot Violet', 'Georgette', 'Pink', 16500, '/images/hero-magenta.webp', '#7f33a8', '#381052', '#d39bf5'],
  ['Chozha Royal Bridal', 'Bridal', 'Gold & Yellow', 56800, '/images/hero-amber.webp', '#ce8316', '#5c3403', '#ffd27f'],
  ['Ilampirai Teal Soft', 'Soft Silk', 'Teal', 17800, '/images/hero-teal.webp', '#229699', '#0e4244', '#8cebef'],
  ['Oliya Banarasi Gold', 'Banarasi & Paithani', 'Ivory', 41200, '/images/hero-ivory.webp', '#c59e50', '#543f14', '#f7df9d'],
  ['Rathna Ruby Kanjivaram', 'Kanjivaram', 'Red', 39600, '/images/hero-crimson.webp', '#a81c36', '#4a0715', '#f2829a'],
  ['Kaveri Mist Georgette', 'Georgette', 'Blue', 11900, '/images/hero-cobalt.webp', '#406fc2', '#172e5c', '#9ec2ff'],
  ['Puthuyugam Emerald', 'Bridal', 'Green', 43500, '/images/hero-emerald.webp', '#166e3d', '#09301a', '#70de9f'],
  ['Shenbagam Saffron', 'Soft Silk', 'Gold & Yellow', 21300, '/images/hero-amber.webp', '#de861c', '#633505', '#ffcf85'],
  ['Kamalam Rose Tissue', 'Banarasi & Paithani', 'Pink', 34700, '/images/hero-rani.webp', '#d24584', '#5c1334', '#ffa8cf'],
  ['Thenral Teal Cotton', 'Cotton', 'Teal', 7200, '/images/hero-teal.webp', '#2a8f85', '#103e3a', '#8de8df'],
  ['Thiruvizha Magenta', 'Bridal', 'Pink', 47900, '/images/hero-magenta.webp', '#9b1c6d', '#470931', '#f086cb'],
  ['Pavazham Indigo Silk', 'Kanjivaram', 'Blue', 36200, '/images/hero-cobalt.webp', '#23449e', '#0d1c4b', '#87a8ff'],
  ['Vennila Ivory Georgette', 'Georgette', 'Ivory', 14600, '/images/hero-ivory.webp', '#beab92', '#524432', '#f2e4cf'],
  ['Aalayam Green Checks', 'Cotton', 'Green', 9100, '/images/hero-emerald.webp', '#2f8249', '#123a1f', '#8ee3a8'],
  ['Gopuram Crimson Zari', 'Kanjivaram', 'Red', 42900, '/images/hero-crimson.webp', '#9c1c28', '#47090f', '#f5848f'],
  ['Kanakam Gold Paithani', 'Banarasi & Paithani', 'Gold & Yellow', 44800, '/images/hero-amber.webp', '#cf931b', '#5c3c05', '#ffe08a'],
];

export const ALL_SAREES: CatalogSaree[] = SAREE_SEED_NAMES.map(
  ([name, kind, colorFamily, price, portrait, cardBg, cardFooterBg, mandalaColor], idx) => ({
    id: `saree-${idx + 1}`,
    name,
    kind,
    colorFamily,
    price,
    priceBand: price < 15000 ? 'Under ₹15k' : price <= 30000 ? '₹15k – ₹30k' : 'Above ₹30k',
    portrait,
    cardBg,
    cardFooterBg,
    mandalaColor,
  }),
);

export interface PickSilkCard {
  id: string;
  line1: string;
  line2: string;
  title: string;
  subtitle: string;
  price: number;
  portrait: string;
  cardBg: string;
  titleColor: string;
  priceColor: string;
}

export const PICK_SILKS: PickSilkCard[] = [
  {
    id: 'pick-1',
    line1: 'MANDAPAM',
    line2: 'SAFFRON',
    title: 'Mandapam Saffron',
    subtitle: 'Saffron temple silk with molten gold zari',
    price: 26200,
    portrait: '/images/hero-amber.webp',
    cardBg: '#e88b26',
    titleColor: '#fff5e0',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-2',
    line1: 'MAGENTA',
    line2: 'SHOT SILK',
    title: 'Magenta Shot Silk',
    subtitle: 'Two-thread shot silk, magenta on violet',
    price: 29800,
    portrait: '/images/hero-magenta.webp',
    cardBg: '#6b229e',
    titleColor: '#ffffff',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-3',
    line1: 'PALACE',
    line2: 'CHECK',
    title: 'Palace Check',
    subtitle: 'Kumkum crimson korvai with antique border',
    price: 19900,
    portrait: '/images/hero-crimson.webp',
    cardBg: '#a41628',
    titleColor: '#f7f1e8',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-4',
    line1: 'IVORY',
    line2: 'GARDEN',
    title: 'Ivory Garden',
    subtitle: 'Handwoven cream tissue with floral buttis',
    price: 24600,
    portrait: '/images/hero-ivory.webp',
    cardBg: '#f0b148',
    titleColor: '#23170d',
    priceColor: '#23170d',
  },
  {
    id: 'pick-5',
    line1: 'KANCHI',
    line2: 'RANI',
    title: 'Kanchi Rani',
    subtitle: 'Deep rani rose silk with antique zari pallu',
    price: 32400,
    portrait: '/images/hero-rani.webp',
    cardBg: '#c91b42',
    titleColor: '#ffffff',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-6',
    line1: 'PEACOCK',
    line2: 'TIDE',
    title: 'Peacock Tide',
    subtitle: 'Coastal teal Kanjivaram with coral contrast',
    price: 31500,
    portrait: '/images/hero-teal.webp',
    cardBg: '#0c7c7b',
    titleColor: '#f2fcfb',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-7',
    line1: 'KOORAI',
    line2: 'CHECK',
    title: 'Koorai Check',
    subtitle: 'Forest emerald checks with temple zari edge',
    price: 18600,
    portrait: '/images/hero-emerald.webp',
    cardBg: '#1c7c47',
    titleColor: '#f2fbf5',
    priceColor: '#ffffff',
  },
  {
    id: 'pick-8',
    line1: 'SAPPHIRE',
    line2: 'DARBAR',
    title: 'Sapphire Darbar',
    subtitle: 'Royal indigo weave with gold coin motifs',
    price: 34200,
    portrait: '/images/hero-cobalt.webp',
    cardBg: '#1d368a',
    titleColor: '#f2f5ff',
    priceColor: '#ffffff',
  },
];

export const MUSE_COLUMNS = {
  left: [
    { image: '/images/mood-edit-1.webp', alt: 'Crimson Kanjivaram bridal drape in courtyard light' },
    { image: '/images/mood-edit-4.webp', alt: 'Marigold festive silk saree in warm afternoon light' },
    { image: '/images/mood-edit-2.webp', alt: 'Magenta shot silk saree with gold temple border' },
    { image: '/images/bridal-arch-7.webp', alt: 'Ivory tissue Kanjivaram bridal silk' },
  ],
  right: [
    { image: '/images/mood-edit-3.webp', alt: 'Sapphire heirloom Banarasi silk portrait' },
    { image: '/images/mood-edit-5.webp', alt: 'Emerald zari signature silk saree' },
    { image: '/images/mood-edit-6.webp', alt: 'Rani rose bridal silk portrait' },
    { image: '/images/bridal-arch-3.webp', alt: 'Golden tissue festive silk saree' },
  ],
};

export type RackCategory =
  | 'All pieces'
  | 'Silk Sarees'
  | 'Half Sarees'
  | 'Full-Sleeve Blouses'
  | 'Half-Sleeve Blouses'
  | 'Checked Sarees'
  | 'Zari & Brocade';

export interface RackItem {
  id: string;
  name: string;
  category: Exclude<RackCategory, 'All pieces'>;
  kindLabel: string;
  kindType: 'saree' | 'blouse';
  sleeveType?: 'half' | 'full';
  blouseColor?: string;
  blouseDark?: string;
  blouseLight?: string;
  blouseZari?: string;
  price: number;
  image: string;
  note: string;
}

const RACK_BASE: Array<{
  name: string;
  category: RackItem['category'];
  kindLabel: string;
  kindType: 'saree' | 'blouse';
  price: number;
  image: string;
  note: string;
  sleeveType?: 'half' | 'full';
  blouseColor?: string;
  blouseDark?: string;
  blouseLight?: string;
  blouseZari?: string;
}> = [
  { name: 'Koorai Rani Checks', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 18400, image: '/images/rack-1.webp', note: 'Double-warp madras check with korvai border.' },
  { name: 'Sapphire Temple Zari', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 26800, image: '/images/rack-2.webp', note: 'Deep indigo silk with gleaming antique zari buttis.' },
  { name: 'Mullai Ivory Brocade', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 22500, image: '/images/rack-3.webp', note: 'Unbleached ivory silk patterned with gold florals.' },
  { name: 'Koorai Madras Checks', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 16900, image: '/images/rack-6.webp', note: 'Heirloom multi-tone weave straight from Koorai looms.' },
  { name: 'Magenta Shot Zari', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 29800, image: '/images/rack-4.webp', note: 'Dual-tone magenta and violet weave with wide pallu.' },
  { name: 'Temple Gold Brocade', category: 'Zari & Brocade', kindLabel: 'Brocade silk', kindType: 'saree', price: 32000, image: '/images/rack-5.webp', note: 'Dense tissue zari woven across pure mulberry warp.' },
  { name: 'Crimson Ruby Checks', category: 'Checked Sarees', kindLabel: 'Checked silk', kindType: 'saree', price: 18900, image: '/images/rack-smooth-ruby.webp', note: 'Deep ruby plaid framed by woven zari temple edges.' },
  { name: 'Amber Ochre Checks', category: 'Checked Sarees', kindLabel: 'Checked silk', kindType: 'saree', price: 17600, image: '/images/rack-smooth-amber.webp', note: 'Warm turmeric checks paired with temple zari edge.' },
  { name: 'Peacock Teal Checks', category: 'Checked Sarees', kindLabel: 'Checked silk', kindType: 'saree', price: 19200, image: '/images/rack-smooth-teal.webp', note: 'Coastal teal tartan weave in supple mulberry silk.' },
  { name: 'Emerald Korvai Silk', category: 'Silk Sarees', kindLabel: 'Silk saree', kindType: 'saree', price: 27400, image: '/images/rack-smooth-emerald.webp', note: 'Classic temple emerald edged in woven peacock zari.' },
  { name: 'Plum Brocade Silk', category: 'Zari & Brocade', kindLabel: 'Brocade silk', kindType: 'saree', price: 34500, image: '/images/rack-smooth-plum.webp', note: 'Rich wine-plum brocade spun with antique metallic sheen.' },
  { name: 'Saffron Tissue Brocade', category: 'Zari & Brocade', kindLabel: 'Brocade silk', kindType: 'saree', price: 31200, image: '/images/rack-smooth-saffron.webp', note: 'Festive saffron tissue woven for temple celebrations.' },
  { name: 'Heritage Gold Check', category: 'Checked Sarees', kindLabel: 'Checked silk', kindType: 'saree', price: 19800, image: '/images/rack-5.webp', note: 'Luminous gold check weave finished with hand-tied tassels.' },
  { name: 'Saffron Half Saree', category: 'Half Sarees', kindLabel: 'Half saree', kindType: 'saree', price: 15800, image: '/images/rack-smooth-saffron.webp', note: 'Traditional dawn-gold silk drape set for festive evenings.' },
  { name: 'Ruby Half Saree', category: 'Half Sarees', kindLabel: 'Half saree', kindType: 'saree', price: 16400, image: '/images/rack-smooth-ruby.webp', note: 'Deep crimson pleated set bordered in antique zari.' },
  { name: 'Ivory Lotus Half Saree', category: 'Half Sarees', kindLabel: 'Half saree', kindType: 'saree', price: 14900, image: '/images/rack-3.webp', note: 'Featherlight cream weave with gold lotus motifs.' },
  { name: 'Indigo Night Half Saree', category: 'Half Sarees', kindLabel: 'Half saree', kindType: 'saree', price: 17200, image: '/images/rack-2.webp', note: 'Royal blue drape paired with antique zari border.' },
  { name: 'Saffron Raw Silk Blouse', category: 'Half-Sleeve Blouses', kindLabel: 'Half-sleeve blouse', kindType: 'blouse', sleeveType: 'half', price: 3600, image: '/images/rack-smooth-saffron.webp', blouseColor: '#c9760c', blouseDark: '#7c4403', blouseLight: '#eba33b', blouseZari: '#f3d485', note: 'Hand-embroidered square neckline and elbow cuffs in gold thread.' },
  { name: 'Sage Zari Raw Silk Blouse', category: 'Half-Sleeve Blouses', kindLabel: 'Half-sleeve blouse', kindType: 'blouse', sleeveType: 'half', price: 3900, image: '/images/rack-smooth-emerald.webp', blouseColor: '#6f8772', blouseDark: '#3f5242', blouseLight: '#97ae9a', blouseZari: '#e6c87d', note: 'Muted temple sage raw silk with fine floral zari cuffs.' },
  { name: 'Rani Pink Raw Silk Blouse', category: 'Half-Sleeve Blouses', kindLabel: 'Half-sleeve blouse', kindType: 'blouse', sleeveType: 'half', price: 4100, image: '/images/rack-4.webp', blouseColor: '#c74c83', blouseDark: '#7e254e', blouseLight: '#e37ba9', blouseZari: '#f2d389', note: 'Bright festive rani silk finished with hand maggam piping.' },
  { name: 'Dusty Rose Silk Blouse', category: 'Half-Sleeve Blouses', kindLabel: 'Half-sleeve blouse', kindType: 'blouse', sleeveType: 'half', price: 4200, image: '/images/rack-1.webp', blouseColor: '#d38a91', blouseDark: '#8f4d54', blouseLight: '#ebafb5', blouseZari: '#ecd08c', note: 'Soft blush mulberry silk with delicate pearl-zari neckline.' },
  { name: 'Peacock Teal Silk Blouse', category: 'Half-Sleeve Blouses', kindLabel: 'Half-sleeve blouse', kindType: 'blouse', sleeveType: 'half', price: 4000, image: '/images/rack-smooth-teal.webp', blouseColor: '#36757e', blouseDark: '#1b474d', blouseLight: '#5a9ba4', blouseZari: '#e9c878', note: 'Peacock raw silk edged in antique gold coin lace.' },
  { name: 'Slate Indigo Silk Blouse', category: 'Full-Sleeve Blouses', kindLabel: 'Full-sleeve blouse', kindType: 'blouse', sleeveType: 'full', price: 4800, image: '/images/rack-2.webp', blouseColor: '#4c5775', blouseDark: '#262d42', blouseLight: '#737f9f', blouseZari: '#ebd088', note: 'Structured full-sleeve evening silk with zari wrist bands.' },
  { name: 'Royal Maroon Full-Sleeve', category: 'Full-Sleeve Blouses', kindLabel: 'Full-sleeve blouse', kindType: 'blouse', sleeveType: 'full', price: 5400, image: '/images/rack-smooth-ruby.webp', blouseColor: '#7a1929', blouseDark: '#420a13', blouseLight: '#a63346', blouseZari: '#f0cf7b', note: 'Tailored full-sleeve bridal silk with maggam cuffs.' },
  { name: 'Antique Gold Full-Sleeve', category: 'Full-Sleeve Blouses', kindLabel: 'Full-sleeve blouse', kindType: 'blouse', sleeveType: 'full', price: 5800, image: '/images/rack-5.webp', blouseColor: '#b58d3c', blouseDark: '#6b4f18', blouseLight: '#d8b468', blouseZari: '#fae6aa', note: 'Pure tissue brocade cut with classic deep-back tie.' },
];

export const RACK_ITEMS: RackItem[] = RACK_BASE.map((item, idx) => ({
  id: `rack-${idx + 1}`,
  ...item,
}));

export const RACK_CATEGORIES: RackCategory[] = [
  'All pieces',
  'Silk Sarees',
  'Half Sarees',
  'Full-Sleeve Blouses',
  'Half-Sleeve Blouses',
  'Checked Sarees',
  'Zari & Brocade',
];

export interface ReelItem {
  id: string;
  code: string;
  duration: string;
  durationSec: number;
  kind: string;
  title: string;
  location: string;
  price: number;
  image: string;
  accent: string;
}

export const REEL_ITEMS: ReelItem[] = [
  { id: 'reel-1', code: 'REEL 01', duration: '0:16', durationSec: 16, kind: 'TISSUE KANJIVARAM', title: 'Ponni Kanjivaram', location: 'Lamp room, Kanchipuram', price: 38900, image: '/images/mood-edit-4.webp', accent: '#c9932c' },
  { id: 'reel-2', code: 'REEL 02', duration: '0:31', durationSec: 31, kind: 'COURTYARD SILK', title: 'Marina Morning', location: 'Mylapore to the sea', price: 27400, image: '/images/mood-edit-1.webp', accent: '#d97b0b' },
  { id: 'reel-3', code: 'REEL 03', duration: '0:17', durationSec: 17, kind: 'BANARASI KATAN', title: 'Kaali Banarasi', location: 'Studio, Varanasi red', price: 39200, image: '/images/mood-edit-3.webp', accent: '#6e1020' },
  { id: 'reel-4', code: 'REEL 04', duration: '0:15', durationSec: 15, kind: 'KANJIVARAM SILK', title: 'Pachai Pattu', location: "The bride's chamber", price: 32100, image: '/images/mood-edit-5.webp', accent: '#4d7344' },
  { id: 'reel-5', code: 'REEL 05', duration: '0:38', durationSec: 38, kind: 'BRIDAL HEIRLOOM', title: 'Galli Sindoor', location: 'Old-city lanes', price: 48500, image: '/images/mood-edit-6.webp', accent: '#a81c36' },
];

export interface BridalSaree {
  id: string;
  name: string;
  weave: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  glowColor: string;
}

export const BRIDAL_SAREES: BridalSaree[] = [
  { id: 'bridal-1', name: 'Arakku Nischayam Silk', weave: 'Pattu · Antique temple border', price: 38700, image: '/images/bridal-arch-1.webp', glowColor: '#ffae42' },
  { id: 'bridal-2', name: 'Sindoor Muhurtham Korvai', weave: 'Pattu · Rose-gold kadwa zari', price: 48200, originalPrice: 52400, discountPercent: 8, image: '/images/bridal-arch-2.webp', glowColor: '#ff9635' },
  { id: 'bridal-3', name: 'Manjal Kalyanam Pattu', weave: 'Pattu · Red-gold pallu', price: 27300, originalPrice: 30400, discountPercent: 10, image: '/images/bridal-arch-3.webp', glowColor: '#ffca5c' },
  { id: 'bridal-4', name: 'Kumkum Vow Heirloom', weave: 'Pattu · Three-shuttle weave', price: 44000, originalPrice: 48900, discountPercent: 10, image: '/images/bridal-arch-4.webp', glowColor: '#ff8a3d' },
  { id: 'bridal-5', name: 'Mayil Peacock Bridal', weave: 'Kanjivaram · Silver-core zari', price: 50600, image: '/images/bridal-arch-5.webp', glowColor: '#76c5bf' },
  { id: 'bridal-6', name: 'Pachai Mandapam Pattu', weave: 'Kanjivaram · Antique tissue', price: 54500, originalPrice: 61900, discountPercent: 12, image: '/images/bridal-arch-6.webp', glowColor: '#98c47a' },
  { id: 'bridal-7', name: 'Nilavu Ivory Sanctum', weave: 'Tissue · Champagne zari border', price: 41800, image: '/images/bridal-arch-7.webp', glowColor: '#ffd166' },
];

export interface LoomSilk {
  id: string;
  name: string;
  price: number;
  baseHex: string;
  stripeHex: string;
  zariHex: string;
  pattern: 'checks' | 'solid' | 'brocade' | 'shot';
  swatchImage: string;
}

export const LOOM_SILKS: LoomSilk[] = [
  { id: 'loom-1', name: 'Koorai Rani Checks', price: 18400, baseHex: '#8d1649', stripeHex: '#d5a12a', zariHex: '#efd074', pattern: 'checks', swatchImage: '/images/rack-1.webp' },
  { id: 'loom-2', name: 'Sapphire Temple Silk', price: 24200, baseHex: '#172c7c', stripeHex: '#2544ad', zariHex: '#ebc966', pattern: 'solid', swatchImage: '/images/rack-2.webp' },
  { id: 'loom-3', name: 'Mullai Ivory Tissue', price: 19600, baseHex: '#e6dcc5', stripeHex: '#cbb486', zariHex: '#cfa13f', pattern: 'brocade', swatchImage: '/images/rack-3.webp' },
  { id: 'loom-4', name: 'Koorai Madras Checks', price: 16900, baseHex: '#2e6875', stripeHex: '#b94a2d', zariHex: '#e6c064', pattern: 'checks', swatchImage: '/images/rack-6.webp' },
  { id: 'loom-5', name: 'Magenta Shot Silk', price: 22800, baseHex: '#9d1460', stripeHex: '#59168c', zariHex: '#f1cc6b', pattern: 'shot', swatchImage: '/images/rack-4.webp' },
  { id: 'loom-6', name: 'Temple Gold Brocade', price: 32000, baseHex: '#7d611b', stripeHex: '#b68f2c', zariHex: '#f8df89', pattern: 'brocade', swatchImage: '/images/rack-5.webp' },
  { id: 'loom-7', name: 'Turmeric Gold Checks', price: 17400, baseHex: '#ba7e18', stripeHex: '#703a19', zariHex: '#f5d97d', pattern: 'checks', swatchImage: '/images/rack-1.webp' },
  { id: 'loom-8', name: 'Vaigai Emerald Weave', price: 21500, baseHex: '#145a38', stripeHex: '#1f7c4f', zariHex: '#eac665', pattern: 'shot', swatchImage: '/images/rack-6.webp' },
  { id: 'loom-9', name: 'Kumkum Heirloom Red', price: 26400, baseHex: '#7b1121', stripeHex: '#9d1a2e', zariHex: '#f2ce70', pattern: 'brocade', swatchImage: '/images/rack-4.webp' },
];
