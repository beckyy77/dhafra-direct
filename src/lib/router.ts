import { useEffect, useState } from 'react'

// Hash routing: works on any static host (GitHub Pages etc.) with no server rewrites.
export function useRoute(): string[] {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [parts, setParts] = useState(read)
  useEffect(() => {
    const on = () => { setParts(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return parts
}

export const go = (path: string) => { window.location.hash = path }

/** Absolute URL of a route on the current site (for QR codes and sharing). */
export function absoluteUrl(path: string): string {
  const { origin, pathname } = window.location
  return `${origin}${pathname}#${path}`
}
