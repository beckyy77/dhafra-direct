import { useI18n } from '../lib/i18n'
import { shopPath, useStore } from '../lib/store'
import { CategoryTag, DemoPill, productImage } from '../components/ui'

export default function Home() {
  const { t, pick } = useI18n()
  const { shops } = useStore()
  const steps = [
    { n: 1, title: t('step1T'), body: t('step1B') },
    { n: 2, title: t('step2T'), body: t('step2B') },
    { n: 3, title: t('step3T'), body: t('step3B') },
  ]
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <svg className="absolute inset-x-0 bottom-0 h-28 w-full text-gold/60" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
          <path d="M0 40 C60 10 120 15 190 35 S320 55 400 25 V60 H0Z" fill="currentColor" />
          <path d="M0 52 C90 35 180 42 260 50 S360 54 400 46 V60 H0Z" fill="#C8643B" opacity=".45" />
        </svg>
        <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-10 sm:pb-32 sm:pt-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">{t('tagline')}</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">{t('heroTitle')}</h1>
          <p className="mt-4 max-w-xl text-white/80">{t('heroBody')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#/create" className="btn-gold px-5 py-3 text-base">{t('heroSell')}</a>
            <a href="#/directory" className="btn px-5 py-3 text-base text-white ring-1 ring-white/30 hover:bg-white/10">{t('heroBrowse')}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-xl font-extrabold">{t('homeHow')}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold font-extrabold text-navy">{s.n}</span>
              <h3 className="mt-3 font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-navy/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-extrabold">{t('dirTitle')}</h2>
          <a href="#/directory" className="text-sm font-semibold text-terracotta">{t('heroBrowse')} <span className="inline-block rtl:-scale-x-100" aria-hidden>→</span></a>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shops.slice(0, 8).map((s) => (
            <li key={s.id}>
              <a href={`#${shopPath(s)}`} className="card block h-full overflow-hidden transition hover:ring-gold">
                <div className="relative">
                  <img src={productImage(s, s.products[0], 0)} alt="" loading="lazy" className="aspect-[4/3] w-full bg-sand-100 object-cover" />
                  {s.demo && <DemoPill />}
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-bold leading-snug sm:text-base">{pick(s.nameEn, s.nameAr)}</h3>
                  <CategoryTag shop={s} />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:grid-cols-2">
        <a href="#/plan" className="card group p-6 transition hover:ring-gold">
          <p className="text-3xl">🏜️</p>
          <h3 className="mt-2 text-lg font-bold">{t('homePlanT')}</h3>
          <p className="mt-1 text-sm text-navy/70">{t('homePlanB')}</p>
        </a>
        <a href="#/impact" className="card group p-6 transition hover:ring-gold">
          <p className="text-3xl">📈</p>
          <h3 className="mt-2 text-lg font-bold">{t('homeImpactT')}</h3>
          <p className="mt-1 text-sm text-navy/70">{t('homeImpactB')}</p>
        </a>
      </section>
    </>
  )
}
