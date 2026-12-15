export type ProductStatus = 'available' | 'coming-soon';

export interface Product {
  id: 'lyrics' | 'metronome' | 'studio' | 'sounds' | 'setlist';
  name: string;
  summary: string;
  status: ProductStatus;
  /** Only set for products with status "available". Comes from config/links.ts. */
  url?: string;
  free: boolean;
  /** Optional screenshot in public/screenshots/. The card shows it only when set. */
  image?: { src: string; alt: string; width: number; height: number };
}
