import { useSyncExternalStore } from 'react'
import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import { SEED_SHOPS } from '../data/seed'
import { CATEGORIES, MAX_PRODUCTS, TOWNS, type Shop } from './types'

// Zero-backend storage: shops live in localStorage, and a shop can also travel
// inside its own link (#/s/<compressed data>), so a QR code works on any phone.
const SHOPS_KEY = 'dd.shops.v1'
const MINE_KEY = 'dd.mine.v1'
const FAV_KEY = 'dd.favs.v1'

function read<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback } catch { return fallback }
}
function write(key: string, v: unknown): boolean {
  try { localStorage.setItem(key, JSON.stringify(v)); return true } catch { return false }
}

let localShops: Shop[] = read<Shop[]>(SHOPS_KEY, [])
let mine: string[] = read<string[]>(MINE_KEY, [])
let favs: string[] = read<string[]>(FAV_KEY, [])
let snapshot = { shops: [...localShops].sort((a, b) => b.createdAt - a.createdAt).concat(SEED_SHOPS), mine, favs }
const listeners = new Set<() => void>()

function emit() {
  snapshot = { shops: [...localShops].sort((a, b) => b.createdAt - a.createdAt).concat(SEED_SHOPS), mine, favs }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l) }

export function useStore() {
  return useSyncExternalStore(subscribe, () => snapshot)
}

export const getShop = (id: string) => snapshot.shops.find((s) => s.id === id)

/** Save a shop. If photos make it too big for storage, keep it without photos. */
export function saveShop(shop: Shop, opts: { mine?: boolean } = {}) {
  const others = localShops.filter((s) => s.id !== shop.id)
  localShops = [shop, ...others]
  if (!write(SHOPS_KEY, localShops)) {
    localShops = [{ ...shop, products: shop.products.map(({ image: _i, ...rest }) => rest) }, ...others]
    write(SHOPS_KEY, localShops)
  }
  if (opts.mine && !mine.includes(shop.id)) { mine = [...mine, shop.id]; write(MINE_KEY, mine) }
  emit()
}

export function deleteShop(id: string) {
  localShops = localShops.filter((s) => s.id !== id)
  mine = mine.filter((m) => m !== id)
  favs = favs.filter((f) => f !== id)
  write(SHOPS_KEY, localShops); write(MINE_KEY, mine); write(FAV_KEY, favs)
  emit()
}

export function toggleFav(id: string) {
  favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
  write(FAV_KEY, favs)
  emit()
}

// ---- share links ----
// Compact array form keeps QR codes small. Photos are left out (too big for a link).
export function encodeShop(s: Shop): string {
  const compact = [1, s.id, s.nameEn, s.nameAr, CATEGORIES.indexOf(s.category), TOWNS.indexOf(s.town), s.storyEn, s.storyAr, s.whatsapp,
    s.products.map((p) => [p.nameEn, p.nameAr, p.price])]
  return compressToEncodedURIComponent(JSON.stringify(compact))
}

export function decodeShop(data: string): Shop | null {
  try {
    const raw = JSON.parse(decompressFromEncodedURIComponent(data) ?? '')
    if (!Array.isArray(raw) || raw[0] !== 1) return null
    const [, id, nameEn, nameAr, cat, town, storyEn, storyAr, whatsapp, products] = raw
    if (typeof id !== 'string' || !/^\d{10,15}$/.test(whatsapp) || !CATEGORIES[cat] || !TOWNS[town]) return null
    return {
      id, nameEn: String(nameEn), nameAr: String(nameAr), category: CATEGORIES[cat], town: TOWNS[town],
      storyEn: String(storyEn ?? ''), storyAr: String(storyAr ?? ''), whatsapp, createdAt: Date.now(),
      products: (products as unknown[][]).slice(0, MAX_PRODUCTS).map((p, i) => ({ id: `p${i}`, nameEn: String(p[0]), nameAr: String(p[1]), price: Number(p[2]) || 0 })),
    }
  } catch { return null }
}

/** Path for a shop: seeded shops by id, created shops carry their data. */
export const shopPath = (s: Shop) => (s.demo ? `/shop/${s.id}` : `/s/${encodeShop(s)}`)

export const newId = () => `shop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
