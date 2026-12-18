import type { Category } from './types'

// Bundled sample photos (see PHOTO-CREDITS.md). They ship inside the app, so a
// seller can publish instantly with no camera and nothing depends on outside hosting.
const FILES = import.meta.glob('../assets/photos/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
export const PHOTOS: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split('/').pop()!.replace('.jpg', ''), url]),
)

// The first photo of each list is deliberately NOT a demo seller's cover photo,
// so a newly created shop never looks like a copy of the demo shop beside it.
const POOL: Record<Category, string[]> = {
  dates: ['dates-bowl', 'dates-stuffed', 'dates-liwa-festival', 'dates-khalas'],
  honey: ['honey-dripping', 'honey-comb', 'honey-spoon', 'spice-souq'],
  kitchen: ['kitchen-machboos', 'kitchen-balaleet', 'kitchen-karak', 'kitchen-luqaimat'],
  crafts: ['crafts-sadu-majlis', 'crafts-woven-basket', 'crafts-palm-basket', 'crafts-sadu-textile'],
  guides: ['desert-moreeb', 'desert-stars', 'desert-liwa-sunset', 'coast-mangrove-kayak'],
}

// A product name can say more than the shop category ("Sidr honey" sold by a date farm).
const KEYWORDS: [RegExp, string[]][] = [
  [/honey|comb|sidr|samar|عسل|سدر|سمر/i, ['honey-dripping', 'honey-comb', 'honey-spoon']],
  [/spice|bezar|loomi|lime|بهار|بزار|لومي/i, ['spice-loomi', 'spice-dried-lime', 'spice-souq']],
  [/karak|tea|coffee|gahwa|كرك|شاي|قهوة/i, ['kitchen-karak']],
  [/luqaim|لقيمات/i, ['kitchen-luqaimat']],
  [/machboos|kabsa|majboos|rice|مكبوس|كبسة|مجبوس/i, ['kitchen-machboos']],
  [/balaleet|بلاليط/i, ['kitchen-balaleet', 'kitchen-balaleet-tray']],
  [/date|ruttab|rutab|khalas|tamr|تمر|رطب|خلاص/i, ['dates-bowl', 'dates-stuffed', 'dates-khalas']],
  [/sadu|talli|weav|embroider|سدو|تلي|نسيج/i, ['crafts-sadu-majlis', 'crafts-sadu-textile']],
  [/basket|khoos|palm.?frond|خوص|سلة|سعف/i, ['crafts-woven-basket', 'crafts-palm-basket']],
  [/pearl|لؤلؤ/i, ['crafts-pearl-oyster']],
  [/kayak|paddle|mangrove|beach|كاياك|تجديف|قرم|شاطئ/i, ['coast-kayak-dawn', 'coast-mangrove-kayak']],
  [/star|night|نجوم|ليل/i, ['desert-stars']],
  [/dune|desert|sunrise|sunset|camp|كثبان|صحراء|شروق|غروب/i, ['desert-moreeb', 'desert-liwa-sunset', 'desert-liwa-dune']],
]

/** Sample photo for a product slot: matched from the product name, else from the shop category.
 *  Deterministic, so the Sell form preview, the shop page and shared links all show the same photo. */
export function samplePhoto(cat: Category, slot = 0, name = ''): string {
  const pool = KEYWORDS.find(([re]) => re.test(name))?.[1] ?? POOL[cat]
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
