export const BRAND = {
  name: 'THAMARA',
  nameLower: 'thamara',
  tagline: 'Heritage Silk House',
  city: 'Kanchipuram',
  estd: 1948,
  foundedLabel: 'ESTD 1948',
  copyright: '© 2026 THAMARA, Kanchipuram. Estd 1948. Demo brand.',
  address: '42 Gandhi Road, Silk Weavers Quarter, Kanchipuram, Tamil Nadu 631501',
  phone: '+91 44 2722 1948',
  email: 'atelier@thamara-silks.example',
  hours: 'Mon – Sun · 10:00 AM – 8:30 PM IST',
  heroEyebrow: 'Handwoven silk sarees from the temple looms of Kanchipuram, bordered in real zari.',
} as const;

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'moods', label: 'Moods' },
  { id: 'try-the-look', label: 'Try the Look' },
  { id: 'the-muse', label: 'The Muse' },
  { id: 'all-sarees', label: 'All Sarees' },
  { id: 'the-rack', label: 'The Rack' },
  { id: 'reels', label: 'Reels' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'the-loom', label: 'The Loom' },
];

export const RIBBON_ITEMS = [
  { tag: 'PURE ZARI', text: 'Silver-core zari woven into every temple border' },
  { tag: 'THE LOOMS', text: 'Handwoven in Kanchipuram, one saree at a time' },
  { tag: 'TRY THE LOOK', text: 'Eight Kanjivaram looks, styled head to toe' },
  { tag: 'ALL SAREES', text: 'Every drape in one endless row' },
  { tag: 'THE RACK', text: 'Browse the full rail of silks' },
  { tag: 'THE MUSE REELS', text: 'Five drapes, filmed the way they are lived in' },
  { tag: 'BRIDAL', text: 'Heirloom bridal silks for the day that matters' },
];

export const formatINR = (amount: number): string => {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
};
