import type { Category } from './types'

// Bundled sample photos (see PHOTO-CREDITS.md). They ship inside the app, so a
// seller can publish instantly with no camera and nothing depends on outside hosting.
const FILES = import.meta.glob('../assets/photos/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
export const PHOTOS: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split('/').pop()!.replace('.jpg', ''), url]),
)

const POOL: Record<Category, string[]> = {
  dates: ['dates-khalas', 'dates-bowl', 'dates-stuffed', 'dates-liwa-festival'],
  honey: ['honey-jars', 'honey-comb', 'honey-dripping', 'spice-souq'],
  kitchen: ['kitchen-luqaimat', 'kitchen-machboos', 'kitchen-balaleet', 'kitchen-karak'],
  crafts: ['crafts-sadu-majlis', 'crafts-sadu-textile', 'crafts-woven-basket', 'crafts-palm-basket'],
  guides: ['desert-moreeb', 'desert-stars', 'desert-liwa-sunset', 'coast-mangrove-kayak'],
}

/** Sample photo for a product slot: same category + slot always gives the same photo. */
export function samplePhoto(cat: Category, slot = 0): string {
  const pool = POOL[cat]
  return PHOTOS[pool[Math.abs(slot) % pool.length]]
}

/** Shrink an uploaded photo so it fits comfortably in localStorage. */
export function resizeImage(file: File, max = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * scale)
      c.height = Math.round(img.height * scale)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.78))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')) }
    img.src = url
  })
}
