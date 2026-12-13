import { useState } from 'react'
import { Section } from '../components/ui'
import { useI18n, type TKey } from '../lib/i18n'
import { useStore } from '../lib/store'
import { aed } from '../lib/whatsapp'

function Slider({ label, value, set, min, max, step, fmt }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; fmt?: (n: number) => string }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-navy/80">{label}</span>
        <span className="text-lg font-extrabold tabular-nums text-terracotta">{fmt ? fmt(value) : value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        className="mt-2 w-full accent-[#C8643B]" />
    </label>
  )
}

export default function Impact() {
  const { t } = useI18n()
  const { shops, mine } = useStore()
  const [stalls, setStalls] = useState(120)
  const [orders, setOrders] = useState(12)
  const [avg, setAvg] = useState(120)
  const yearly = stalls * orders * avg
  const perMonth = (orders * avg) / 12
  const incomes = yearly / (5000 * 12)

  const gains: [TKey, TKey, string][] = [['gain1T', 'gain1B', '🌴'], ['gain2T', 'gain2B', '🧵'], ['gain3T', 'gain3B', '🧭'], ['gain4T', 'gain4B', '🏘️']]
  const funnel: [TKey, TKey][] = [['funnel1', 'funnel1B'], ['funnel2', 'funnel2B'], ['funnel3', 'funnel3B'], ['funnel4', 'funnel4B']]
  const proofs: TKey[] = ['proof1', 'proof2', 'proof3', 'proof4', 'proof5']
  const real = shops.filter((s) => !s.demo).length

  return (
    <Section title={t('impactTitle')} intro={t('impactIntro')}>
      <h2 className="text-lg font-extrabold">{t('whoGains')}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {gains.map(([title, body, icon]) => (
          <div key={title} className="card flex gap-3 p-4">
            <span className="text-2xl">{icon}</span>
            <div><h3 className="font-bold">{t(title)}</h3><p className="text-sm text-navy/70">{t(body)}</p></div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-extrabold">{t('funnelTitle')}</h2>
      <ol className="mt-3 grid gap-3 sm:grid-cols-4">
        {funnel.map(([title, body], i) => (
          <li key={title} className="relative rounded-2xl bg-navy p-4 text-white">
            <span className="text-xs font-bold text-gold">0{i + 1}</span>
            <h3 className="font-bold">{t(title)}</h3>
            <p className="text-sm text-white/70">{t(body)}</p>
          </li>
        ))}
      </ol>

      <div className="card mt-10 overflow-hidden">
        <div className="bg-gold/15 px-5 py-4"><h2 className="text-lg font-extrabold">📊 {t('calcTitle')}</h2></div>
        <div className="grid gap-6 p-5 sm:grid-cols-2">
          <div className="space-y-5">
            <Slider label={t('calcStalls')} value={stalls} set={setStalls} min={10} max={500} step={10} />
            <Slider label={t('calcOrders')} value={orders} set={setOrders} min={1} max={60} step={1} />
            <Slider label={t('calcAvg')} value={avg} set={setAvg} min={20} max={500} step={10} fmt={aed} />
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-navy p-5 text-white">
            <p className="text-sm text-white/70">{t('calcResult')}</p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums text-gold" aria-live="polite">{aed(yearly)}</p>
            <p className="mt-4 text-sm text-white/70">{t('calcPerStall')}</p>
            <p className="text-xl font-bold tabular-nums">{aed(Math.round(perMonth))}</p>
            <p className="mt-4 text-sm text-white/80">{t('calcIncomes', { n: incomes.toLocaleString('en-US', { maximumFractionDigits: 1 }) })}</p>
            <p className="mt-4 text-[11px] text-white/50">{t('calcNote')} {stalls} × {orders} × {aed(avg)}</p>
          </div>
        </div>
      </div>

      <h2 className="mt-10 text-lg font-extrabold">{t('proofTitle')}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
        <ul className="card space-y-2 p-5">
          {proofs.map((p) => <li key={p} className="flex gap-2 text-sm"><span className="text-palm">✔</span>{t(p)}</li>)}
        </ul>
        <div className="card grid grid-cols-3 gap-2 p-5 text-center sm:grid-cols-1">
          <div><p className="text-2xl font-extrabold">{shops.length}</p><p className="text-xs text-navy/60">{t('statShops')}</p></div>
          <div><p className="text-2xl font-extrabold text-terracotta">{real}</p><p className="text-xs text-navy/60">{t('statReal')}</p></div>
          <div><p className="text-2xl font-extrabold">{mine.length}</p><p className="text-xs text-navy/60">{t('statMine')}</p></div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <a href="#/create" className="btn-gold">{t('heroSell')}</a>
        <a href="#/plan" className="btn-ghost">{t('navPlan')}</a>
      </div>
    </Section>
  )
}
