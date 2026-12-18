import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { CATEGORY_LABEL, TOWN_LABEL, useI18n } from '../lib/i18n'
import { absoluteUrl } from '../lib/router'
import { shopPath } from '../lib/store'
import type { Shop } from '../lib/types'
import { aed, formatUaeMobile, orderNumber, waLink } from '../lib/whatsapp'

const W = 1080
const H = 1560

/** Draw a centred line, shrinking the font until it fits. */
function fitText(ctx: CanvasRenderingContext2D, text: string, y: number, size: number, weight: number, family: string, color: string, maxW = W - 140, rtl = false) {
  let s = size
  do { ctx.font = `${weight} ${s}px ${family}`; s -= 2 } while (ctx.measureText(text).width > maxW && s > 18)
  ctx.fillStyle = color
  ctx.direction = rtl ? 'rtl' : 'ltr'
  ctx.textAlign = 'center'
  ctx.fillText(text, W / 2, y)
}

async function drawCard(shop: Shop, qrText: string, target: 'shop' | 'wa'): Promise<string> {
  const latin = '"Inter", system-ui, sans-serif'
  const arabic = '"Noto Kufi Arabic", system-ui, sans-serif'
  await Promise.all([document.fonts.load(`800 64px Inter`), document.fonts.load(`700 48px "Noto Kufi Arabic"`, 'ع')]).catch(() => {})

  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#FDFAF4'; ctx.fillRect(0, 0, W, H)

  // header band with dunes
  ctx.fillStyle = '#0F224A'; ctx.fillRect(0, 0, W, 430)
  ctx.fillStyle = 'rgba(217,164,65,.35)'
  ctx.beginPath(); ctx.moveTo(0, 360); ctx.bezierCurveTo(260, 260, 520, 300, 700, 350); ctx.bezierCurveTo(860, 395, 980, 330, W, 300); ctx.lineTo(W, 430); ctx.lineTo(0, 430); ctx.fill()
  ctx.fillStyle = 'rgba(200,100,59,.6)'
  ctx.beginPath(); ctx.moveTo(0, 405); ctx.bezierCurveTo(300, 360, 600, 390, W, 380); ctx.lineTo(W, 430); ctx.lineTo(0, 430); ctx.fill()

  const cat = CATEGORY_LABEL[shop.category]
  const town = TOWN_LABEL[shop.town]
  fitText(ctx, `${cat.en.toUpperCase()}  ·  ${town.en.toUpperCase()}`, 92, 30, 700, latin, '#D9A441')
  fitText(ctx, shop.nameEn || shop.nameAr, 180, 76, 800, latin, '#FFFFFF')
  if (shop.nameAr) fitText(ctx, shop.nameAr, 268, 58, 700, arabic, '#F8F1E4', W - 140, true)

  // QR on a white tile
  const qr = document.createElement('canvas')
  await QRCode.toCanvas(qr, qrText, { width: 560, margin: 1, errorCorrectionLevel: qrText.length > 500 ? 'L' : 'M', color: { dark: '#0F224A', light: '#FFFFFF' } })
  const tile = 640, tx = (W - tile) / 2, ty = 480
  ctx.fillStyle = '#FFFFFF'
  ctx.shadowColor = 'rgba(15,34,74,.18)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12
  ctx.beginPath(); ctx.roundRect(tx, ty, tile, tile, 36); ctx.fill()
  ctx.shadowColor = 'transparent'
  ctx.drawImage(qr, tx + 40, ty + 40, 560, 560)

  // Say what the scan actually opens: the shop page, or a WhatsApp chat with the seller.
  fitText(ctx, target === 'shop' ? 'Scan to see our shop & order on WhatsApp' : 'Scan to reorder on WhatsApp', 1210, 52, 800, latin, '#0F224A')
  fitText(ctx, target === 'shop' ? 'امسح لترى متجرنا وتطلب عبر واتساب' : 'امسح للطلب مجددًا عبر واتساب', 1282, 42, 700, arabic, '#C8643B', W - 140, true)

  // WhatsApp pill
  // Demo sellers have placeholder numbers that may belong to real people: never print them.
  const num = shop.demo ? 'DEMO SHOP' : formatUaeMobile(shop.whatsapp)
  ctx.font = `700 38px ${latin}`
  const pw = ctx.measureText(num).width + 120
  ctx.fillStyle = '#1F9D55'
  ctx.beginPath(); ctx.roundRect((W - pw) / 2, 1320, pw, 76, 38); ctx.fill()
  fitText(ctx, num, 1372, 38, 700, latin, '#FFFFFF')

  // top products
  const top = shop.products.slice(0, 2).map((p) => `${p.nameEn || p.nameAr} · ${aed(p.price)}`).join('     ')
  fitText(ctx, top, 1450, 28, 500, latin, 'rgba(15,34,74,.7)')
  fitText(ctx, 'Dhafra Direct  ·  Al Dhafra, Abu Dhabi', 1520, 26, 700, latin, '#B9852A')
  return c.toDataURL('image/png')
}

export function StallCard({ shop }: { shop: Shop }) {
  const { t } = useI18n()
  const [target, setTarget] = useState<'shop' | 'wa'>('shop')
  const [png, setPng] = useState('')
  const [copied, setCopied] = useState(false)
  const shopUrl = absoluteUrl(shopPath(shop))
  const qrText = target === 'shop' ? shopUrl : waLink(orderNumber(shop), `Hello ${shop.nameEn || shop.nameAr}, I would like to reorder.\nمرحبًا ${shop.nameAr || shop.nameEn}، أود أن أطلب مجددًا.`)

  useEffect(() => {
    let live = true
    drawCard(shop, qrText, target).then((u) => live && setPng(u))
    return () => { live = false }
  }, [shop, qrText])

  const copy = async () => {
    try { await navigator.clipboard.writeText(shopUrl); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.prompt('', shopUrl) }
  }
  const share = () => navigator.share?.({ title: shop.nameEn, url: shopUrl }).catch(() => {})

  return (
    <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,320px)_1fr]">
      <div className="card overflow-hidden p-2">
        {png ? <img src={png} alt={t('scanToReorder')} className="w-full rounded-xl" /> : <div className="aspect-[1080/1560] animate-pulse rounded-xl bg-sand-100" />}
      </div>
      <div className="space-y-4">
        <div>
          <span className="label">{t('qrTarget')}</span>
          <div className="inline-flex rounded-xl bg-sand-100 p-1 ring-1 ring-sand-200">
            {(['shop', 'wa'] as const).map((k) => (
              <button key={k} type="button" onClick={() => setTarget(k)}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${target === k ? 'bg-white shadow' : 'text-navy/60'}`}>
                {k === 'shop' ? t('qrToShop') : t('qrToWa')}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={png || undefined} download={`${(shop.nameEn || 'shop').replace(/[^\w-]+/g, '-').toLowerCase()}-stall-card.png`} className="btn-primary" aria-disabled={!png}>⬇ {t('downloadPng')}</a>
          <button type="button" onClick={copy} className="btn-ghost">{copied ? t('copied') : t('copyLink')}</button>
          {'share' in navigator && <button type="button" onClick={share} className="btn-ghost">{t('shareShop')}</button>}
        </div>
        <p className="line-clamp-2 break-all rounded-xl bg-sand-100 p-3 font-mono text-[11px] text-navy/60" dir="ltr" title={shopUrl}>{shopUrl}</p>
      </div>
    </div>
  )
}
