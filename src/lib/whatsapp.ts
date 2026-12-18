/** Turn Arabic-Indic (٠-٩) and Persian (۰-۹) digits into 0-9: many Arabic phone keyboards type these. */
export const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0)).replace(/٫/g, '.')

/** Normalise a UAE mobile to wa.me format (9715XXXXXXXX). Returns null if invalid. */
export function normaliseUaeMobile(input: string): string | null {
  let d = toLatinDigits(input).replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('971')) d = d.slice(3)
  if (d.startsWith('0')) d = d.slice(1)
  return /^5\d{8}$/.test(d) ? `971${d}` : null
}

export function formatUaeMobile(wa: string): string {
  const d = wa.replace(/^971/, '')
  return `+971 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`
}

export function waLink(number: string, text?: string): string {
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

/** Demo sellers have placeholder numbers that may belong to real people, so their orders open WhatsApp's
 *  own "send to..." picker instead (wa.me with no number): visitors can try the order on themselves. */
export const orderNumber = (s: { demo?: boolean; whatsapp: string }) => (s.demo ? '' : s.whatsapp)

export const aed = (n: number) => `AED ${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
