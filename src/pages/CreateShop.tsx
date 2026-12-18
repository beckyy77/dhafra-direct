import { useEffect, useState, type FormEvent } from 'react'
import { InstallPrompt } from '../components/InstallPrompt'
import { StallCard } from '../components/StallCard'
import { Section } from '../components/ui'
import { resizeImage, samplePhoto } from '../lib/art'
import { CATEGORY_LABEL, TOWN_LABEL, useI18n } from '../lib/i18n'
import { absoluteUrl } from '../lib/router'
import { newId, saveShop, shopPath } from '../lib/store'
import { CATEGORIES, TOWNS, type Category, type Shop, type Town, MAX_PRODUCTS } from '../lib/types'
import { normaliseUaeMobile, toLatinDigits } from '../lib/whatsapp'

interface Draft { nameEn: string; nameAr: string; price: string; image?: string }
const QR_SAFE_LENGTH = 900
const emptyProduct = (): Draft => ({ nameEn: '', nameAr: '', price: '' })

const EXAMPLE = {
  nameEn: 'Bin Hamad Honey & Dates', nameAr: 'عسل وتمور بن حمد', category: 'dates' as Category, town: 'liwa' as Town,
  storyEn: 'Our family farm near Liwa has grown dates for 40 years. Taste them at our stall, then order any time.',
  storyAr: 'مزرعة عائلتنا قرب ليوا تزرع التمور منذ 40 عامًا. تذوقها في بسطتنا، ثم اطلب في أي وقت.',
  whatsapp: '050 123 4567',
  products: [
    { nameEn: 'Fresh rutab dates, 1 kg', nameAr: 'رطب طازج، 1 كغ', price: '40' },
    { nameEn: 'Sidr honey, 250 g', nameAr: 'عسل سدر، 250 غ', price: '110' },
  ],
}

export default function CreateShop() {
  const { t, lang } = useI18n()
  const [nameEn, setNameEn] = useState('')
  const [nameAr, setNameAr] = useState('')
  const [category, setCategory] = useState<Category>('dates')
  const [town, setTown] = useState<Town>('liwa')
  const [storyEn, setStoryEn] = useState('')
  const [storyAr, setStoryAr] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [products, setProducts] = useState<Draft[]>([emptyProduct()])
  const [error, setError] = useState('')
  const [created, setCreated] = useState<Shop | null>(null)
  // An old error should not stay on screen once the seller edits the form.
  useEffect(() => setError(''), [nameEn, nameAr, whatsapp, products])

  const setProduct = (i: number, patch: Partial<Draft>) => setProducts((ps) => ps.map((p, k) => (k === i ? { ...p, ...patch } : p)))

  const fillExample = () => {
    setNameEn(EXAMPLE.nameEn); setNameAr(EXAMPLE.nameAr); setCategory(EXAMPLE.category); setTown(EXAMPLE.town)
    setStoryEn(EXAMPLE.storyEn); setStoryAr(EXAMPLE.storyAr); setWhatsapp(EXAMPLE.whatsapp); setProducts(EXAMPLE.products.map((p) => ({ ...p })))
    setError('')
  }

  const items = products.filter((p) => (p.nameEn.trim() || p.nameAr.trim()) && Number(p.price) > 0)
  const buildShop = (wa: string): Shop => ({
    id: newId(), nameEn: nameEn.trim(), nameAr: nameAr.trim(), category, town, storyEn: storyEn.trim(), storyAr: storyAr.trim(),
    whatsapp: wa, createdAt: Date.now(),
    products: items.map((p, i) => ({ id: `p${i}`, nameEn: p.nameEn.trim(), nameAr: p.nameAr.trim(), price: Math.round(Number(p.price) * 100) / 100, image: p.image })),
  })
  // The whole shop travels inside its QR link; past ~900 characters the code gets too dense to scan reliably.
  const qrTooBig = absoluteUrl(shopPath(buildShop('971500000000'))).length > QR_SAFE_LENGTH

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!(nameEn.trim() || nameAr.trim()) || !whatsapp.trim() || items.length === 0) return setError(t('errRequired'))
    const wa = normaliseUaeMobile(whatsapp)
    if (!wa) return setError(t('errWhatsapp'))
    if (qrTooBig) return setError(t('errQrTooBig'))
    const shop = buildShop(wa)
    saveShop(shop, { mine: true })
    setCreated(shop)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (created) {
    return (
      <Section title={`🎉 ${t('createdTitle')}`} intro={t('createdBody')}>
        <StallCard shop={created} />
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={`#${shopPath(created)}`} className="btn-gold">{t('viewShop')} <span className="inline-block rtl:-scale-x-100" aria-hidden>→</span></a>
          <a href="#/directory" className="btn-ghost">{t('navDirectory')}</a>
        </div>
        <InstallPrompt />
      </Section>
    )
  }

  return (
    <Section title={t('createTitle')} intro={t('createIntro')}>
      <form onSubmit={submit} className="card space-y-5 p-5 sm:p-7" noValidate>
        <div className="flex justify-end">
          <button type="button" onClick={fillExample} className="py-2 text-sm font-semibold text-terracotta underline-offset-4 hover:underline">✨ {t('fillExample')}</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label><span className="label">{t('fNameEn')}</span><input className="input" dir="ltr" value={nameEn} onChange={(e) => setNameEn(e.target.value)} placeholder="Al Jiwa Farm" /></label>
          <label><span className="label">{t('fNameAr')}</span><input className="input" dir="rtl" lang="ar" value={nameAr} onChange={(e) => setNameAr(e.target.value)} placeholder="مزرعة الجواء" /></label>
          <label><span className="label">{t('fCategory')}</span>
            <select className="input" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c].emoji} {CATEGORY_LABEL[c][lang]}</option>)}
            </select>
          </label>
          <label><span className="label">{t('fTown')}</span>
            <select className="input" value={town} onChange={(e) => setTown(e.target.value as Town)}>
              {TOWNS.map((x) => <option key={x} value={x}>{TOWN_LABEL[x][lang]}</option>)}
            </select>
          </label>
          <label className="sm:col-span-2"><span className="label">{t('fStoryEn')}</span>
            <textarea className="input min-h-20" dir="ltr" maxLength={240} value={storyEn} onChange={(e) => setStoryEn(e.target.value)} placeholder={t('fStoryHint')} />
          </label>
          <label className="sm:col-span-2"><span className="label">{t('fStoryAr')}</span>
            <textarea className="input min-h-20" dir="rtl" lang="ar" maxLength={240} value={storyAr} onChange={(e) => setStoryAr(e.target.value)} />
          </label>
          <label className="sm:col-span-2"><span className="label">{t('fWhatsapp')}</span>
            <input className="input" dir="ltr" inputMode="tel" autoComplete="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder={t('fWhatsappHint')} />
          </label>
        </div>

        <fieldset>
          <legend className="label">{t('fProducts')}</legend>
          <div className="space-y-3">
            {products.map((p, i) => (
              <div key={i} className="grid grid-cols-[88px_1fr] gap-3 rounded-2xl bg-sand-50 p-3 ring-1 ring-sand-200">
                <div className="space-y-1">
                  <img src={p.image ?? samplePhoto(category, i, `${p.nameEn} ${p.nameAr}`)} alt="" className="aspect-square w-full rounded-xl object-cover" />
                  <label className="block cursor-pointer text-center text-[11px] font-semibold text-terracotta">
                    {t('fUpload')}
                    <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
                      const f = e.target.files?.[0]
                      if (f) setProduct(i, { image: await resizeImage(f).catch(() => undefined) })
                    }} />
                  </label>
                  {p.image && <button type="button" onClick={() => setProduct(i, { image: undefined })} className="block w-full text-center text-[11px] text-navy/50">{t('fRemovePhoto')}</button>}
                </div>
                <div className="grid content-start gap-2 sm:grid-cols-[1fr_1fr_110px]">
                  <input className="input" dir="ltr" aria-label={t('fProductEn')} placeholder={t('fProductEn')} value={p.nameEn} onChange={(e) => setProduct(i, { nameEn: e.target.value })} />
                  <input className="input" dir="rtl" lang="ar" aria-label={t('fProductAr')} placeholder={t('fProductAr')} value={p.nameAr} onChange={(e) => setProduct(i, { nameAr: e.target.value })} />
                  <input className="input" dir="ltr" inputMode="decimal" aria-label={t('fPrice')} placeholder={t('fPrice')} value={p.price} onChange={(e) => setProduct(i, { price: toLatinDigits(e.target.value).replace(/[^\d.]/g, '') })} />
                  {products.length > 1 && (
                    <button type="button" onClick={() => setProducts((ps) => ps.filter((_, k) => k !== i))} className="justify-self-start py-2 text-xs font-semibold text-navy/50 hover:text-terracotta">✕ {t('removeProduct')}</button>
                  )}
                </div>
              </div>
            ))}
          </div>
          {qrTooBig && <p role="status" className="mt-3 rounded-xl bg-gold/15 p-3 text-sm font-medium text-navy">{t('errQrTooBig')}</p>}
          {products.length < MAX_PRODUCTS && !qrTooBig && (
            <button type="button" onClick={() => setProducts((ps) => [...ps, emptyProduct()])} className="btn-ghost mt-3">+ {t('addProduct')}</button>
          )}
          {products.length < 4 && <p className="mt-2 text-xs text-navy/60">💡 {t('productTip')}</p>}
        </fieldset>

        {error && error !== t('errQrTooBig') && <p role="alert" className="rounded-xl bg-terracotta/10 p-3 text-sm font-semibold text-terracotta-600">{error}</p>}
        <button type="submit" className="btn-primary w-full py-3.5 text-base">{t('createSubmit')}</button>
      </form>
    </Section>
  )
}
