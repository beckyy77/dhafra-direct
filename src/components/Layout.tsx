import type { ReactNode } from 'react'
import { useI18n, type TKey } from '../lib/i18n'

const NAV: { path: string; key: TKey; icon: string }[] = [
  { path: '', key: 'navHome', icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
  { path: 'create', key: 'navCreate', icon: 'M4 7h16l-1.5 12a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM9 7a3 3 0 0 1 6 0' },
  { path: 'directory', key: 'navDirectory', icon: 'M4 5h16M4 12h16M4 19h10' },
  { path: 'plan', key: 'navPlan', icon: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { path: 'impact', key: 'navImpact', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
]

export function Layout({ route, children }: { route: string; children: ReactNode }) {
  const { t, lang, setLang } = useI18n()
  const active = (p: string) => (p === '' ? route === '' : route === p || (p === 'directory' && (route === 'shop' || route === 's')))
  return (
    <div className="flex min-h-dvh flex-col pb-20 sm:pb-0">
      <header className="sticky top-0 z-30 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <a href="#/" className="flex items-center gap-2 font-extrabold tracking-tight">
            <img src="./favicon.svg" alt="" className="h-8 w-8" />
            <span>{t('appName')}</span>
          </a>
          <nav className="ms-auto hidden gap-1 sm:flex">
            {NAV.map((n) => (
              <a key={n.path} href={`#/${n.path}`}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${active(n.path) ? 'bg-navy text-white' : 'text-navy/70 hover:bg-sand-100'}`}>
                {t(n.key)}
              </a>
            ))}
          </nav>
          <button type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="btn-ghost ms-auto px-3 py-1.5 sm:ms-0" lang={lang === 'en' ? 'ar' : 'en'}>
            {t('langToggle')}
          </button>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-sand-200 px-4 py-6 text-center text-xs text-navy/50">
        <p>{t('footer')}</p>
        <p className="mt-1">{t('demoNote')}</p>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-sand-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
        {NAV.map((n) => (
          <a key={n.path} href={`#/${n.path}`}
            className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${active(n.path) ? 'text-terracotta' : 'text-navy/60'}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg>
            {t(n.key)}
          </a>
        ))}
      </nav>
    </div>
  )
}
