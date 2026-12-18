import { useMemo, useState } from 'react'
import { Chip, DemoBadge, Section, WhatsAppIcon, productImage } from '../components/ui'
import { DAYS, DRIVE_NOTE, GROUP_TIP, SECOND_DAY, type DayTheme, type Group, type Stop, type Vibe } from '../data/planner'
import { TOWN_LABEL, useI18n, type TKey } from '../lib/i18n'
import { shopPath, useStore } from '../lib/store'
import type { Shop } from '../lib/types'
import { aed, orderNumber, waLink } from '../lib/whatsapp'
import { PHOTOS } from '../lib/art'
import { PLACES, mapsUrl } from '../data/places'

const VIBES: { k: Vibe; label: TKey; icon: string }[] = [
  { k: 'desert', label: 'vDesert', icon: '🏜️' },
  { k: 'farms', label: 'vFarms', icon: '🌴' },
  { k: 'coast', label: 'vCoast', icon: '🌊' },
  { k: 'culture', label: 'vCulture', icon: '🏰' },
]
const GROUPS: { k: Group; label: TKey; icon: string }[] = [
  { k: 'solo', label: 'gSolo', icon: '🧍' },
  { k: 'friends', label: 'gFriends', icon: '👫' },
  { k: 'family', label: 'gFamily', icon: '👨‍👩‍👧' },
]

/** Up to two directory sellers that fit a stop: your own/new shops first, then demo examples. */
function hostsFor(stop: Stop, shops: Shop[]): Shop[] {
  const fits = shops.filter((s) => stop.hostCats.includes(s.category) && stop.hostTowns.includes(s.town))
  return [...fits.filter((s) => !s.demo), ...fits.filter((s) => s.demo)].slice(0, 2)
}

export default function Planner() {
  const { t, lang, pick } = useI18n()
  const { shops } = useStore()
  const [days, setDays] = useState<1 | 2>(2)
  const [vibe, setVibe] = useState<Vibe>('desert')
  const [group, setGroup] = useState<Group>('family')

  const plan: DayTheme[] = days === 1 ? [vibe] : [vibe, SECOND_DAY[vibe]]
  const planName = `${t(days === 1 ? 'd1' : 'd2')}, ${t(VIBES.find((v) => v.k === vibe)!.label)}, ${t(GROUPS.find((g) => g.k === group)!.label)}`
  const hostCount = useMemo(() => new Set(plan.flatMap((d) => DAYS[d].stops.flatMap((st) => hostsFor(st, shops).map((h) => h.id)))).size, [plan.join(), shops])

  return (
    <Section title={t('planTitle')} intro={t('planIntro')}>
      <div className="card space-y-5 p-5">
        <fieldset>
          <legend className="label">{t('duration')}</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={days === 1} onClick={() => setDays(1)}>☀️ {t('d1')}</Chip>
            <Chip active={days === 2} onClick={() => setDays(2)}>🌙 {t('d2')}</Chip>
          </div>
        </fieldset>
        <fieldset>
          <legend className="label">{t('vibe')}</legend>
          <div className="flex flex-wrap gap-2">
            {VIBES.map((v) => <Chip key={v.k} active={vibe === v.k} onClick={() => setVibe(v.k)}>{v.icon} {t(v.label)}</Chip>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label">{t('group')}</legend>
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => <Chip key={g.k} active={group === g.k} onClick={() => setGroup(g.k)}>{g.icon} {t(g.label)}</Chip>)}
          </div>
        </fieldset>
      </div>

      <div className="mt-5 space-y-2 rounded-2xl bg-navy p-4 text-sm text-white">
        <p className="font-bold text-gold">👥 {GROUP_TIP[group][lang]}</p>
        <p className="text-white/80">🌡️ {t('summerTip')}</p>
        <p className="text-white/80">🤝 {t('supportsHosts', { n: hostCount })}</p>
      </div>

      {plan.map((theme, di) => (
        <section key={theme + di} className="mt-8">
          <h2 className="text-lg font-extrabold">
            {t('day', { n: di + 1 })} · <span className="text-terracotta">{pick(DAYS[theme].baseEn, DAYS[theme].baseAr)}</span>
          </h2>
          <p className="text-sm text-navy/60">🚗 {DRIVE_NOTE[theme][lang]}</p>
          <ol className="relative mt-4 space-y-4 border-s-2 border-dashed border-gold/60 ps-5">
            {DAYS[theme].stops.map((stop) => {
              const hosts = hostsFor(stop, shops)
              return (
                <li key={stop.time + stop.titleEn} className="relative">
                  <span className="absolute -start-[34px] top-3 grid h-7 w-7 place-items-center rounded-full bg-white text-sm ring-2 ring-gold">{stop.icon}</span>
                  <div className="card overflow-hidden">
                    {stop.photo && <img src={PHOTOS[stop.photo]} alt="" loading="lazy" className="aspect-[21/9] w-full bg-sand-100 object-cover" />}
                    <div className="p-4">
                    <p className="text-xs font-bold tabular-nums text-terracotta" dir="ltr">{stop.time}</p>
                    <h3 className="font-bold">{pick(stop.titleEn, stop.titleAr)}</h3>
                    <p className="mt-1 text-sm text-navy/70">{pick(stop.descEn, stop.descAr)}</p>
                    <a href={mapsUrl(PLACES[stop.place])} target="_blank" rel="noopener"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1.5 text-xs font-semibold text-navy ring-1 ring-sand-200 hover:ring-gold">
                      📍 {pick(PLACES[stop.place].en, PLACES[stop.place].ar)} · <span className="text-terracotta">{t('openMaps')}</span>
                    </a>
                    <div className="mt-3 border-t border-sand-200 pt-3">
                      <p className="label">{t('localHosts')}</p>
                      {hosts.length === 0 ? (
                        <p className="text-sm text-navy/60">{t('noHosts')} <a href="#/create" className="font-semibold text-terracotta">{t('becomeHost')} <span className="inline-block rtl:-scale-x-100" aria-hidden>→</span></a></p>
                      ) : (
                        <ul className="space-y-2">
                          {hosts.map((h) => {
                            const item = h.products[0]
                            const msg = `${t('bookGreeting', { shop: pick(h.nameEn, h.nameAr), plan: planName })}\n• ${pick(stop.titleEn, stop.titleAr)} (${t('day', { n: di + 1 })}, ${stop.time})\n• ${pick(item.nameEn, item.nameAr)} (${aed(item.price)})`
                            return (
                              <li key={h.id} className="flex items-center gap-3 rounded-xl bg-sand-50 p-2 ring-1 ring-sand-200">
                                <img src={productImage(h, item, 0)} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                                <a href={`#${shopPath(h)}`} className="min-w-0 flex-1">
                                  <p className="line-clamp-2 text-sm font-semibold leading-snug">{pick(h.nameEn, h.nameAr)}</p>
                                  <p className="text-xs text-navy/60">{TOWN_LABEL[h.town][lang]} · {aed(item.price)}</p>
                                  {h.demo && <div className="mt-0.5"><DemoBadge /></div>}
                                </a>
                                <a href={waLink(orderNumber(h), msg)} target="_blank" rel="noopener" className="btn-wa shrink-0 px-3 py-2 text-xs">
                                  <WhatsAppIcon /> <span className="hidden min-[380px]:inline">{t('book')}</span>
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </Section>
  )
}
