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
    curtainColor: '#9b1623',
    curtainDark: '#4f0710',
    curtainHighlight: '#cf3442',
    zariTint: '#e2b65c',
    backdrop: '',
    portrait: '/images/hero-crimson.webp',
  },
  {
    id: 'kanjivaram',
    label: 'Kanjivaram Icons',
    caption: 'Heavyweight korvai temple borders',
    target: '#all-sarees',
    curtainColor: '#0c7a74',
    curtainDark: '#053f3c',
    curtainHighlight: '#1fa49d',
    zariTint: '#e4be66',
    backdrop: '',
    portrait: '/images/hero-teal.webp',
  },
  {
    id: 'banarasi',
    label: 'Banarasi Heirlooms',
    caption: 'Broidered kadwa in deep jewel tones',
    target: '#the-muse',
    curtainColor: '#7a1180',
    curtainDark: '#3c0642',
    curtainHighlight: '#b32cbb',
    zariTint: '#e6c064',
    backdrop: '',
    portrait: '/images/hero-magenta.webp',
  },
  {
    id: 'festive',
    label: 'Festive Radiance',
    caption: 'Marigold, lamplight, laughter',
    target: '#try-the-look',
    curtainColor: '#d97b0b',
    curtainDark: '#7a3f03',
    curtainHighlight: '#f5a623',
    zariTint: '#f6d881',
    backdrop: '',
    portrait: '/images/hero-amber.webp',
  },
  {
    id: 'zari',
    label: 'Zari Signatures',
    caption: 'Pure silver-core threads dipped in gold',
    target: '#the-loom',
    curtainColor: '#266d14',
    curtainDark: '#123a08',
    curtainHighlight: '#489f2d',
    zariTint: '#e4bd5d',
    backdrop: '',
    portrait: '/images/hero-emerald.webp',
  },
  {
    id: 'bridal-elan',
    label: 'Bridal Élan',
    caption: 'Woven for the muhurtham dawn',
    target: '#bridal',
    curtainColor: '#c31845',
    curtainDark: '#670721',
    curtainHighlight: '#eb3d6b',
    zariTint: '#f2ca6b',
    backdrop: '/images/bridal-corridor.webp',
    portrait: '/images/hero-rani.webp',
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
  price: number;
  image: string;
  hueFilter?: string;
  note: string;
}

const RACK_BASE: Array<[string, RackItem['category'], string, number, string, string?, string?]> = [
  ['Koorai Rani Checks', 'Silk Sarees', 'Silk saree', 18400, '/images/rack-1.webp', undefined, 'Double-warp madras check with korvai border.'],
  ['Sapphire Temple Zari', 'Silk Sarees', 'Silk saree', 26800, '/images/rack-2.webp', undefined, 'Deep indigo silk with gleaming antique zari buttis.'],
  ['Mullai Ivory Brocade', 'Silk Sarees', 'Silk saree', 22500, '/images/rack-3.webp', undefined, 'Unbleached ivory silk patterned with gold florals.'],
  ['Koorai Madras Checks', 'Silk Sarees', 'Silk saree', 16900, '/images/rack-6.webp', undefined, 'Heirloom multi-tone weave straight from Koorai looms.'],
  ['Magenta Shot Zari', 'Silk Sarees', 'Silk saree', 29800, '/images/rack-4.webp', undefined, 'Dual-tone magenta and violet weave with wide pallu.'],
  ['Temple Gold Brocade', 'Zari & Brocade', 'Brocade silk', 34500, '/images/rack-5.webp', undefined, 'Dense tissue zari woven across pure mulberry warp.'],
  ['Amber Ochre Checks', 'Checked Sarees', 'Checked silk', 17600, '/images/rack-1.webp', 'hue-rotate(32deg) saturate(1.05)', 'Warm turmeric checks paired with temple zari edge.'],
  ['Peacock Teal Checks', 'Checked Sarees', 'Checked silk', 19200, '/images/rack-6.webp', 'hue-rotate(155deg) saturate(1.08)', 'Coastal teal tartan weave in supple mulberry silk.'],
  ['Rosewood Rani Checks', 'Checked Sarees', 'Checked silk', 18900, '/images/rack-1.webp', 'hue-rotate(-18deg) saturate(1.1)', 'Berry-pink plaid balanced with deep maroon borders.'],
  ['Emerald Korvai Silk', 'Silk Sarees', 'Silk saree', 27400, '/images/rack-2.webp', 'hue-rotate(-85deg) saturate(0.95)', 'Classic temple emerald edged in pure gold thread.'],
  ['Saffron Half Saree', 'Half Sarees', 'Pattu pavadai', 15800, '/images/rack-5.webp', 'hue-rotate(-15deg) saturate(1.15)', 'Traditional dawn-gold silk drape set for festive evenings.'],
  ['Ruby Half Saree', 'Half Sarees', 'Pattu pavadai', 16400, '/images/rack-4.webp', 'hue-rotate(25deg) saturate(1.1)', 'Deep crimson pleated set bordered in copper zari.'],
  ['Ivory Lotus Half Saree', 'Half Sarees', 'Pattu pavadai', 14900, '/images/rack-3.webp', 'brightness(1.02)', 'Featherlight cream weave with gold lotus motifs.'],
  ['Indigo Night Half Saree', 'Half Sarees', 'Pattu pavadai', 17200, '/images/rack-2.webp', 'hue-rotate(12deg)', 'Royal blue drape paired with antique zari border.'],
  ['Coral Zari Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 3900, '/images/rack-5.webp', undefined, 'Hand-embroidered neckline and elbow cuffs in gold thread.'],
  ['Maroon Temple Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4100, '/images/rack-5.webp', 'hue-rotate(-18deg) brightness(0.78)', 'Classic kumkum raw silk tailored with fine maggam work.'],
  ['Emerald Maggam Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4300, '/images/rack-5.webp', 'hue-rotate(138deg) brightness(0.86)', 'Bottle-green raw silk with zari lotus sleeves.'],
  ['Sapphire Velvet Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4600, '/images/rack-5.webp', 'hue-rotate(210deg) brightness(0.75)', 'Plush evening indigo silk with subtle antique edging.'],
  ['Gold Tissue Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4900, '/images/rack-5.webp', 'hue-rotate(42deg) saturate(0.9) brightness(1.02)', 'Luminous tissue zari weave for heirloom pairings.'],
  ['Plum Brocade Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4400, '/images/rack-5.webp', 'hue-rotate(-46deg) brightness(0.82)', 'Deep plum mulberry silk stitched with gold piping.'],
  ['Turquoise Silk Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4000, '/images/rack-5.webp', 'hue-rotate(175deg) saturate(1.05)', 'Peacock raw silk edged in antique gold coin lace.'],
  ['Saffron Mirror Blouse', 'Half-Sleeve Blouses', 'Silk blouse', 4200, '/images/rack-5.webp', 'hue-rotate(28deg) saturate(1.1)', 'Festive amber silk with tonal thread detailing.'],
  ['Royal Full-Sleeve Ruby', 'Full-Sleeve Blouses', 'Full-sleeve blouse', 5400, '/images/rack-5.webp', 'hue-rotate(-12deg) brightness(0.82)', 'Tailored full-sleeve bridal silk with zari cuffs.'],
  ['Antique Full-Sleeve Gold', 'Full-Sleeve Blouses', 'Full-sleeve blouse', 5800, '/images/rack-5.webp', 'hue-rotate(40deg) saturate(0.85)', 'Structured brocade full sleeve for cool temple mornings.'],
  ['Ivory Full-Sleeve Pearl', 'Full-Sleeve Blouses', 'Full-sleeve blouse', 5200, '/images/rack-3.webp', 'saturate(0.8) brightness(1.04)', 'Pure cream handloom silk cut with pearl buttons.'],
];

export const RACK_ITEMS: RackItem[] = RACK_BASE.map(
  ([name, category, kindLabel, price, image, hueFilter, note], idx) => ({
    id: `rack-${idx + 1}`,
    name,
    category,
    kindLabel,
    price,
    image,
    hueFilter,
    note: note ?? 'Handwoven in Kanchipuram with pure mulberry silk.',
  }),
);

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
  { id: 'reel-1', code: 'REEL 01', duration: '0:16', durationSec: 16, kind: 'TISSUE KANJIVARAM', title: 'Ponni Kanjivaram', location: 'Lamp room, Kanchipuram', price: 38900, image: '/images/muse-gold.webp', accent: '#c9932c' },
  { id: 'reel-2', code: 'REEL 02', duration: '0:31', durationSec: 31, kind: 'COURTYARD SILK', title: 'Marina Morning', location: 'Mylapore to the sea', price: 27400, image: '/images/mood-courtyard.webp', accent: '#d97b0b' },
  { id: 'reel-3', code: 'REEL 03', duration: '0:17', durationSec: 17, kind: 'BANARASI KATAN', title: 'Kaali Banarasi', location: 'Studio, Varanasi red', price: 39200, image: '/images/muse-wine.webp', accent: '#8e1b2c' },
  { id: 'reel-4', code: 'REEL 04', duration: '0:15', durationSec: 15, kind: 'KANJIVARAM SILK', title: 'Pachai Pattu', location: "The bride's chamber", price: 32100, image: '/images/mood-palace.webp', accent: '#5e7e46' },
  { id: 'reel-5', code: 'REEL 05', duration: '0:38', durationSec: 38, kind: 'BRIDAL HEIRLOOM', title: 'Galli Sindoor', location: 'Old-city lanes', price: 48500, image: '/images/hero-rani.webp', accent: '#b0182b' },
];

export interface BridalSaree {
  id: string;
  name: string;
  weave: string;
  price: number;
  image: string;
  glowColor: string;
}

export const BRIDAL_SAREES: BridalSaree[] = [
  { id: 'bridal-1', name: 'Arakku Nischayam Silk', weave: 'Kanjivaram · Temple border', price: 38700, image: '/images/hero-crimson.webp', glowColor: '#ffae42' },
  { id: 'bridal-2', name: 'Sindoor Muhurtham Korvai', weave: 'Banarasi · Kadwa zari', price: 52400, image: '/images/hero-rani.webp', glowColor: '#ff9635' },
  { id: 'bridal-3', name: 'Kanakam Tissue Bridal', weave: 'Kanjivaram · Pure gold tissue', price: 61800, image: '/images/hero-amber.webp', glowColor: '#ffca5c' },
  { id: 'bridal-4', name: 'Kumkum Vow Heirloom', weave: 'Kanjivaram · Three-shuttle weave', price: 48900, image: '/images/hero-crimson.webp', glowColor: '#ff8a3d' },
  { id: 'bridal-5', name: 'Managalam Deep Crimson', weave: 'Bridal · Silver-core zari', price: 55200, image: '/images/hero-rani.webp', glowColor: '#ffb347' },
  { id: 'bridal-6', name: 'Subha Gold Mandapam', weave: 'Kanjivaram · Antique tissue', price: 64500, image: '/images/hero-amber.webp', glowColor: '#ffd166' },
  { id: 'bridal-7', name: 'Sengamalam Sanctum Silk', weave: 'Bridal · Heavyweight temple border', price: 58400, image: '/images/hero-crimson.webp', glowColor: '#ffa03c' },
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
