import { useEffect, useMemo, useState } from 'react'
import { StallCard } from '../components/StallCard'
import { CategoryTag, DemoBadge, TownMapLink, WhatsAppIcon, productImage } from '../components/ui'
import { useI18n } from '../lib/i18n'
import { go } from '../lib/router'
import { decodeShop, deleteShop, getShop, saveShop, toggleFav, useStore } from '../lib/store'
import type { Shop } from '../lib/types'
import { aed, formatUaeMobile, orderNumber, waLink } from '../lib/whatsapp'

/** Resolve #/shop/<id> or a shared #/s/<data> link. */
export default function ShopPage({ id, data }: { id?: string; data?: string }) {
  const { t } = useI18n()
  const { shops } = useStore()
  const [imported, setImported] = useState(false)
  const shared = useMemo(() => (data ? decodeShop(data) : null), [data])

  useEffect(() => {
    // A shared link adds the shop to this phone's directory (keeping any local copy with photos).
    if (shared && !getShop(shared.id)) { saveShop(shared); setImported(true) }
  }, [shared])

  const shop = shops.find((s) => s.id === (id ?? shared?.id)) ?? shared
  if (!shop) return <p className="mx-auto max-w-xl px-4 py-16 text-center text-navy/70">{t('notFound')}</p>
  return <ShopView shop={shop} imported={imported} />
}

function ShopView({ shop, imported }: { shop: Shop; imported: boolean }) {
  const { t, pick } = useI18n()
  const { favs, mine } = useStore()
  const [qty, setQty] = useState<Record<string, number>>({})
  const [showCard, setShowCard] = useState(false)
  const isFav = favs.includes(shop.id)
  const isMine = mine.includes(shop.id)
  const name = pick(shop.nameEn, shop.nameAr)
  const story = pick(shop.storyEn, shop.storyAr)

  const lines = shop.products.filter((p) => (qty[p.id] ?? 0) > 0)
  const total = lines.reduce((s, p) => s + p.price * qty[p.id], 0)
  // Reads like a message a customer would write: quantity only when more than one, blank lines between parts.
  const message = [
    t('orderGreeting', { shop: name }),
    '',
    ...lines.map((p) => {
      const n = qty[p.id]
      const item = pick(p.nameEn, p.nameAr)
      return n === 1 ? `• ${item}: ${aed(p.price)}` : `• ${n} × ${item} (${aed(p.price)} ${t('orderEach')}): ${aed(p.price * n)}`
    }),
    '',
    `${t('orderTotal')}: ${aed(total)}`,
    t('orderThanks'),
  ].join('\n')
  const step = (pid: string, d: number) => setQty((q) => ({ ...q, [pid]: Math.max(0, Math.min(99, (q[pid] ?? 0) + d)) }))

  return (
    <div className="mx-auto max-w-5xl px-4 pb-32 pt-4 sm:pb-12">
      <a href="#/directory" className="inline-block py-2 text-sm font-semibold text-navy/60 hover:text-terracotta"><span className="inline-block rtl:-scale-x-100" aria-hidden>←</span> {t('backToDirectory')}</a>
      {imported && <p className="mt-3 rounded-xl bg-palm/10 p-3 text-sm font-medium text-palm">{t('sharedImported')}</p>}
      {isMine && <p className="mt-3 rounded-xl bg-gold/15 p-3 text-sm font-medium text-navy">{t('sellerView')} <bdi dir="ltr" className="whitespace-nowrap font-bold">{formatUaeMobile(shop.whatsapp)}</bdi></p>}

      <header className="mt-4 overflow-hidden rounded-3xl bg-navy text-white">
        <img src={productImage(shop, shop.products[0], 0)} alt="" className="h-40 w-full object-cover opacity-80 sm:h-56" />
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            {shop.demo && <DemoBadge />}
            {isMine && <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-navy">{t('myShop')}</span>}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{name}</h1>
          {shop.nameEn && shop.nameAr && <p className="text-white/70">{pick(shop.nameAr, shop.nameEn)}</p>}
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1"><span className="[&_*]:text-white/70"><CategoryTag shop={shop} /></span><TownMapLink town={shop.town} className="text-gold" /></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => toggleFav(shop.id)} aria-pressed={isFav}
              className={`btn ${isFav ? 'bg-terracotta text-white' : 'bg-white/10 text-white ring-1 ring-white/30'}`}>
              {isFav ? '♥' : '♡'} {isFav ? t('favourited') : t('favourite')}
            </button>
            {!shop.demo && (
              <a href={waLink(shop.whatsapp)} target="_blank" rel="noopener" className="btn bg-white/10 text-white ring-1 ring-white/30" dir="ltr">
                <WhatsAppIcon /> {formatUaeMobile(shop.whatsapp)}
              </a>
            )}
            <button type="button" onClick={() => setShowCard((v) => !v)} className="btn bg-white/10 text-white ring-1 ring-white/30">▦ {t('stallCard')}</button>
          </div>
        </div>
      </header>

      {showCard && <div className="card mt-4 p-4 sm:p-6"><StallCard shop={shop} /></div>}

      {story && (
        <section className="mt-6">
          <h2 className="label">{t('aboutSeller')}</h2>
          <p dir="auto" className="text-navy/80">{story}</p>
        </section>
      )}

      <section className="mt-6">
        <h2 className="label">{t('pickItems')}</h2>
        {shop.demo && <p className="mb-3 rounded-xl bg-gold/15 p-3 text-sm text-navy/80">ℹ️ {t('demoOrderNote')}</p>}
        <ul className="grid gap-3 sm:grid-cols-2">
          {shop.products.map((p, i) => (
            <li key={p.id} className="card flex gap-3 p-3">
              <img src={productImage(shop, p, i)} alt="" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 dir="auto" className="font-semibold leading-snug">{pick(p.nameEn, p.nameAr)}</h3>
                <p className="text-sm font-bold text-terracotta">{aed(p.price)}</p>
                <div className="mt-auto flex items-center gap-2 pt-2" aria-label={t('qty')}>
                  <button type="button" onClick={() => step(p.id, -1)} className="grid h-9 w-9 place-items-center rounded-lg bg-sand-100 text-lg font-bold ring-1 ring-sand-200" aria-label="−">−</button>
                  <span className="w-8 text-center font-bold tabular-nums">{qty[p.id] ?? 0}</span>
                  <button type="button" onClick={() => step(p.id, 1)} className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-lg font-bold text-white" aria-label="+">+</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {isMine && (
        <button type="button" className="mt-8 py-2 text-xs font-semibold text-navy/40 hover:text-terracotta"
          onClick={() => { if (window.confirm(t('confirmDelete'))) { deleteShop(shop.id); go('/directory') } }}>
          {t('deleteShop')}
        </button>
      )}

      {/* sticky order bar */}
      <div data-order-bar className="fixed inset-x-0 bottom-16 z-20 px-4 sm:static sm:mt-6 sm:px-0">
        <div className="card mx-auto flex max-w-5xl items-center gap-3 p-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-navy/60">{t('total')}</p>
            <p className="text-lg font-extrabold tabular-nums">{aed(total)}</p>
          </div>
          <a href={lines.length ? waLink(orderNumber(shop), message) : undefined} target="_blank" rel="noopener"
            aria-disabled={!lines.length} className={`btn-wa px-5 py-3 ${lines.length ? '' : 'pointer-events-none opacity-40'}`}>
            <WhatsAppIcon className="h-5 w-5" /> {t('orderWa')}
          </a>
        </div>
      </div>
    </div>
  )
}
