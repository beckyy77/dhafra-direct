import type { Category } from './types'

// Built-in illustrated "sample photos", so a seller can publish instantly with
// no camera and the demo needs no image hosting. Variant shifts the palette.
const PALETTES = [
  ['#F6E7C8', '#D9A441', '#C8643B', '#0F224A'],
  ['#F3DDC4', '#C8643B', '#D9A441', '#3F7A5A'],
  ['#EAE4D3', '#3F7A5A', '#D9A441', '#0F224A'],
  ['#F7EBD9', '#B9852A', '#0F224A', '#C8643B'],
]

function scene(cat: Category, [bg, a, b, c]: string[]): string {
  const dunes = `<path d="M0 230 C70 190 130 200 200 225 S330 250 400 210 V300 H0Z" fill="${a}" opacity=".35"/><path d="M0 260 C90 230 170 245 250 262 S360 270 400 250 V300 H0Z" fill="${a}" opacity=".6"/>`
  switch (cat) {
    case 'dates':
      return `${dunes}<rect x="188" y="110" width="14" height="140" rx="6" fill="${c}"/>
        ${[...Array(7)].map((_, i) => `<path d="M195 112 q${-80 + i * 27} ${-40 + Math.abs(3 - i) * 12} ${-110 + i * 37} ${10 + Math.abs(3 - i) * 14}" stroke="${b === '#0F224A' ? '#3F7A5A' : '#3F7A5A'}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
        ${[...Array(9)].map((_, i) => `<circle cx="${180 + (i % 3) * 11}" cy="${128 + Math.floor(i / 3) * 12}" r="7" fill="${b}"/>`).join('')}`
    case 'honey':
      return `${[...Array(6)].map((_, i) => `<path transform="translate(${40 + (i % 3) * 46} ${40 + Math.floor(i / 3) * 40 + (i % 2) * 20})" d="M20 0 L40 11 V34 L20 45 L0 34 V11Z" fill="${a}" opacity="${0.25 + (i % 3) * 0.15}"/>`).join('')}
        <rect x="215" y="95" width="120" height="150" rx="26" fill="${a}"/><rect x="225" y="75" width="100" height="28" rx="8" fill="${c}"/>
        <rect x="235" y="150" width="80" height="44" rx="8" fill="${bg}" opacity=".85"/><path d="M215 150 q60 30 120 0 v20 q-60 30 -120 0z" fill="${b}" opacity=".5"/>`
    case 'kitchen':
      return `<ellipse cx="200" cy="245" rx="150" ry="22" fill="${c}" opacity=".15"/><ellipse cx="200" cy="200" rx="135" ry="42" fill="${a}"/>
        <ellipse cx="200" cy="190" rx="118" ry="30" fill="${bg}"/>
        ${[...Array(14)].map((_, i) => `<circle cx="${110 + (i % 7) * 30}" cy="${178 + Math.floor(i / 7) * 16 + (i % 2) * 4}" r="11" fill="${b}"/>`).join('')}
        <path d="M300 70 q20 -30 0 -50 M320 75 q20 -30 0 -50" stroke="${c}" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>`
    case 'crafts':
      return `${[...Array(6)].map((_, r) => `<rect x="40" y="${50 + r * 34}" width="320" height="28" fill="${[a, b, c][r % 3]}" opacity="${r % 2 ? 0.85 : 0.6}"/>
        ${[...Array(8)].map((_, k) => `<path d="M${55 + k * 40} ${50 + r * 34} l12 14 l-12 14 l-12 -14z" fill="${bg}" opacity=".8"/>`).join('')}`).join('')}`
    case 'guides':
      return `<rect width="400" height="300" fill="${c}"/>${[...Array(28)].map((_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 170}" r="${1 + (i % 3)}" fill="#fff" opacity=".8"/>`).join('')}
        <circle cx="320" cy="60" r="22" fill="${bg}"/><path d="M0 220 C80 150 170 160 230 205 S340 230 400 190 V300 H0Z" fill="${a}"/><path d="M0 255 C100 225 200 240 280 255 S370 262 400 250 V300 H0Z" fill="${b}"/>
        <circle cx="170" cy="185" r="6" fill="${bg}"/><path d="M170 191 v22 M170 198 l-9 8 M170 198 l9 -6 M170 213 l-7 12 M170 213 l7 12" stroke="${bg}" stroke-width="4" stroke-linecap="round"/>`
  }
}

export function sampleArt(cat: Category, variant = 0): string {
  const p = PALETTES[Math.abs(variant) % PALETTES.length]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${p[0]}"/>${scene(cat, p)}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

/** Shrink an uploaded photo so it fits comfortably in localStorage. */
export function resizeImage(file: File, max = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * scale)
      c.height = Math.round(img.height * scale)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.78))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')) }
    img.src = url
  })
}
