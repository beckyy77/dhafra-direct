export type Category = 'dates' | 'honey' | 'kitchen' | 'crafts' | 'guides'
export type Town = 'liwa' | 'madinat-zayed' | 'mirfa' | 'ghayathi' | 'dalma' | 'sila'
export type Lang = 'en' | 'ar'

export interface Product {
  id: string
  nameEn: string
  nameAr: string
  price: number
  /** Uploaded photo as a small JPEG data URL. Missing = built-in sample art. */
  image?: string
  /** Name of a bundled photo in src/assets/photos (used by demo sellers). */
  photo?: string
}

export interface Shop {
  id: string
  nameEn: string
  nameAr: string
  category: Category
  town: Town
  storyEn: string
  storyAr: string
  /** International format, digits only, e.g. 971501234567 */
  whatsapp: string
  products: Product[]
  /** Seeded example, not a real business */
  demo?: boolean
  createdAt: number
}

export const CATEGORIES: Category[] = ['dates', 'honey', 'kitchen', 'crafts', 'guides']
export const TOWNS: Town[] = ['liwa', 'madinat-zayed', 'mirfa', 'ghayathi', 'dalma', 'sila']

/** Most products a shop can list. Kept modest so the share link still fits in a scannable QR code. */
export const MAX_PRODUCTS = 8
