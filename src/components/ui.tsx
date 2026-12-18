import type { ReactNode } from 'react'
import { PHOTOS, samplePhoto } from '../lib/art'
import { CATEGORY_LABEL, TOWN_LABEL, useI18n } from '../lib/i18n'
import type { Product, Shop, Town } from '../lib/types'
import { PLACES, TOWN_PLACE, mapsUrl } from '../data/places'

/** Uploaded photo, else the bundled photo chosen for a demo product, else the category sample for that slot. */
export function productImage(shop: Shop, product: Product, index: number) {
  return product.image ?? (product.photo && PHOTOS[product.photo]) ?? samplePhoto(shop.category, index, `${product.nameEn} ${product.nameAr}`)
}

export function DemoBadge() {
  const { t } = useI18n()
  return <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy/60 ring-1 ring-sand-200">{t('demoBadge')}</span>
}

/** Small "Demo" pill that sits on the top corner of a card photo, so the name below is never squeezed. */
export function DemoPill() {
  const { t } = useI18n()
  return (
    <span className="absolute end-2 top-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy/70 shadow-sm backdrop-blur" title={t('demoBadge')}>
      {t('demoPill')}
    </span>
  )
}

/** "Open in Google Maps" link for a shop's town. */
export function TownMapLink({ town, className = '' }: { town: Town; className?: string }) {
  const { t, pick } = useI18n()
  const place = PLACES[TOWN_PLACE[town]]
  return (
    <a href={mapsUrl(place)} target="_blank" rel="noopener" className={`inline-flex items-center gap-1 py-1.5 text-xs font-semibold hover:underline ${className.includes('text-') ? className : `text-terracotta ${className}`}`}
      aria-label={`${t('openMaps')}: ${pick(place.en, place.ar)}`}>
      📍 {t('openMaps')}
    </a>
  )
}

export function CategoryTag({ shop }: { shop: Shop }) {
  const { lang } = useI18n()
  const c = CATEGORY_LABEL[shop.category]
  return (
    <span className="text-xs font-medium text-navy/60">
      {c.emoji} {c[lang]} · {TOWN_LABEL[shop.town][lang]}
    </span>
  )
}

export function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
      {intro && <p className="mt-2 max-w-2xl text-navy/70">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`chip whitespace-nowrap ${active ? 'bg-navy text-white ring-navy' : 'bg-white text-navy ring-sand-200 hover:ring-gold'}`}>
      {children}
    </button>
  )
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}
