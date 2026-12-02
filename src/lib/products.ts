export const CATEGORIES = [
  { label: 'All phones', value: 'all' },
  { label: 'Everyday', value: 'everyday' },
  { label: 'Pro', value: 'pro' },
  { label: 'Foldable', value: 'foldable' },
] as const;

export type PhoneCategory = (typeof CATEGORIES)[number]['value'];
export type ArtworkPalette = 'mint' | 'sunrise' | 'ocean' | 'graphite';

export type Phone = {
  id: string;
  name: string;
  category: Exclude<PhoneCategory, 'all'>;
  storage: string;
  price: number;
  description: string;
  palette: ArtworkPalette;
};

export const PRODUCTS: Phone[] = [
  {
    id: 'aster-one',
    name: 'Aster One',
    category: 'everyday',
    storage: '128 GB',
    price: 549,
    description: 'An easy everyday choice, thoughtfully balanced.',
    palette: 'ocean',
  },
  {
    id: 'aster-one-plus',
    name: 'Aster One Plus',
    category: 'everyday',
    storage: '256 GB',
    price: 699,
    description: 'Extra room for photos, apps, and everyday essentials.',
    palette: 'mint',
  },
  {
    id: 'aster-pro',
    name: 'Aster Pro',
    category: 'pro',
    storage: '256 GB',
    price: 899,
    description: 'A confident all-rounder for work and weekends.',
    palette: 'sunrise',
  },
  {
    id: 'aster-pro-max',
    name: 'Aster Pro Max',
    category: 'pro',
    storage: '512 GB',
    price: 1099,
    description: 'More storage and a larger canvas for your day.',
    palette: 'graphite',
  },
  {
    id: 'aster-fold',
    name: 'Aster Fold',
    category: 'foldable',
    storage: '512 GB',
    price: 1299,
    description: 'A foldable design for a bigger view on the go.',
    palette: 'ocean',
  },
  {
    id: 'aster-flip',
    name: 'Aster Flip',
    category: 'foldable',
    storage: '256 GB',
    price: 999,
    description: 'A compact foldable that slips easily into your routine.',
    palette: 'sunrise',
  },
];

export const PRODUCTS_BY_ID = new Map(
  PRODUCTS.map((product) => [product.id, product]),
);

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
