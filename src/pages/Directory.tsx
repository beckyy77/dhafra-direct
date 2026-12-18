import { useMemo, useState } from 'react'
import { CategoryTag, Chip, DemoPill, Section, TownMapLink, productImage } from '../components/ui'
import { CATEGORY_LABEL, TOWN_LABEL, useI18n } from '../lib/i18n'
import { shopPath, toggleFav, useStore } from '../lib/store'
import { CATEGORIES, TOWNS, type Category, type Town } from '../lib/types'
import { aed } from '../lib/whatsapp'

export default function Directory() {
  const { t, lang, pick } = useI18n()
  const { shops, favs } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<Category | 'all'>('all')
  const [town, setTown] = useState<Town | 'all'>('all')
  const [favOnly, setFavOnly] = useState(false)

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return shops.filter((s) => {
      if (cat !== 'all' && s.category !== cat) return false
      if (town !== 'all' && s.town !== town) return false
      if (favOnly && !favs.includes(s.id)) return false
      if (!needle) return true
      const hay = [s.nameEn, s.nameAr, s.storyEn, s.storyAr, TOWN_LABEL[s.town].en, TOWN_LABEL[s.town].ar,
        CATEGORY_LABEL[s.category].en, CATEGORY_LABEL[s.category].ar, ...s.products.flatMap((p) => [p.nameEn, p.nameAr])].join(' ').toLowerCase()
      return hay.includes(needle)
    })
  }, [shops, favs, q, cat, town, favOnly])

  return (
    <Section title={t('dirTitle')} intro={t('dirIntro')}>
      <p className="-mt-3 mb-4 flex gap-2 rounded-xl bg-gold/15 px-3 py-2 text-xs font-medium text-navy/80 ring-1 ring-gold/30"><span aria-hidden>ℹ️</span><span>{t('demoNote')}</span></p>
      <div className="sticky top-[61px] z-20 -mx-4 space-y-3 bg-sand-50/95 px-4 pb-3 pt-1 backdrop-blur">
        <input type="search" className="input bg-white py-3" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <Chip active={cat === 'all'} onClick={() => setCat('all')}>{t('allCategories')}</Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(cat === c ? 'all' : c)}>{CATEGORY_LABEL[c].emoji} {CATEGORY_LABEL[c][lang]}</Chip>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <select className="input bg-white" value={town} onChange={(e) => setTown(e.target.value as Town | 'all')} aria-label={t('fTown')}>
            <option value="all">{t('allTowns')}</option>
            {TOWNS.map((x) => <option key={x} value={x}>{TOWN_LABEL[x][lang]}</option>)}
          </select>
          <Chip active={favOnly} onClick={() => setFavOnly((v) => !v)}>♥ {t('favOnly')}</Chip>
        </div>
      </div>

      {results.length === 0 ? (
        <p className="py-16 text-center text-navy/60">{t('noResults')}</p>
      ) : (
        <ul className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => {
            const fav = favs.includes(s.id)
            const min = Math.min(...s.products.map((p) => p.price))
            return (
              <li key={s.id} className="card relative flex flex-col overflow-hidden">
                <a href={`#${shopPath(s)}`} className="block flex-1">
                  <div className="relative">
                    <img src={productImage(s, s.products[0], 0)} alt="" loading="lazy" className="aspect-[16/9] w-full bg-sand-100 object-cover" />
                    {s.demo && <DemoPill />}
                  </div>
                  <div className="space-y-1 p-4 pb-2">
                    <h3 className="font-bold leading-snug">{pick(s.nameEn, s.nameAr)}</h3>
                    <CategoryTag shop={s} />
                    <p className="line-clamp-2 text-sm text-navy/70">{pick(s.storyEn, s.storyAr)}</p>
                    <p className="pt-1 text-xs font-semibold text-navy/60">
                      {t('items', { n: s.products.length })} · {t('from')} <span className="text-terracotta">{aed(min)}</span>
                    </p>
                  </div>
                </a>
                <div className="px-4 pb-4"><TownMapLink town={s.town} /></div>
                <button type="button" onClick={() => toggleFav(s.id)} aria-pressed={fav} aria-label={fav ? t('favourited') : t('favourite')}
                  className={`absolute start-3 top-3 grid h-9 w-9 place-items-center rounded-full text-lg shadow ${fav ? 'bg-terracotta text-white' : 'bg-white/90 text-navy'}`}>
                  {fav ? '♥' : '♡'}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
