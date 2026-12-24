export const BRAND = {
  name: 'THAMARA',
  nameLower: 'thamara',
  subtitle: 'KANCHIPURAM SILK',
  tagline: 'Heritage Silk House',
  city: 'Kanchipuram',
  estd: 1948,
  foundedLabel: 'ESTD 1948',
  copyright: '© 2026 THAMARA · Kanchipuram Silk. Estd 1948. Demo heritage showcase.',
  address: '42 Gandhi Road, Silk Weavers Quarter, Kanchipuram, Tamil Nadu 631501',
  phone: '+91 44 2722 1948',
  email: 'atelier@thamara-silks.example',
  hours: 'Mon – Sun · 10:00 AM – 8:30 PM IST',
  heroEyebrow: 'Kanchipuram · Pure Zari · Handwoven Silk',
  heroCopy:
    'THAMARA brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari and finished by hand.',
} as const;

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'try-the-look', label: 'Try the Look' },
  { id: 'pick-a-silk', label: 'Pick a Silk' },
  { id: 'the-rack', label: 'The Rack' },
  { id: 'the-muse', label: 'The Muse' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'the-weave', label: 'The Weave' },
];

export const RIBBON_ITEMS = [
  { tag: 'TRY THE LOOK', text: 'Eight Kanjivaram looks, styled head to toe' },
  { tag: 'PURE ZARI', text: 'Silver-core zari woven into every temple border' },
  { tag: 'THE RACK', text: 'Browse the full rail of silks and blouses' },
  { tag: 'BRIDAL', text: 'Heirloom bridal silks for the day that matters' },
  { tag: 'THE LOOMS', text: 'Handwoven in Kanchipuram, one saree at a time' },
  { tag: 'THE MUSE REELS', text: 'Five drapes, filmed the way they are lived in' },
];

export const formatINR = (amount: number): string => {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
};
