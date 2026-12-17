import { useEffect, useState } from 'react'
import { useI18n } from '../lib/i18n'

// Chrome/Android fires this event when the site can be installed; it is not in the standard DOM types.
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferred: InstallEvent | null = null
// Listen from page load: the event can fire before the seller reaches the success screen.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallEvent
  })
}

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent)

/** Invites a seller to add the app to their home screen, so their shop is one tap away. */
export function InstallPrompt() {
  const { t } = useI18n()
  const [canPrompt, setCanPrompt] = useState(deferred !== null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const onPrompt = () => setCanPrompt(true)
    const onInstalled = () => setDone(true)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (isStandalone()) return null
  if (!done && !canPrompt && !isIos()) return null

  const install = async () => {
    if (!deferred) return
    await deferred.prompt()
    const { outcome } = await deferred.userChoice
    deferred = null
    setCanPrompt(false)
    if (outcome === 'accepted') setDone(true)
  }

  return (
    <div className="mt-6 rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
      <p className="font-bold">📲 {t('installTitle')}</p>
      {done ? (
        <p className="mt-1 text-sm text-palm">{t('installDone')}</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-navy/70">{t('installBody')}</p>
          {canPrompt ? (
            <button type="button" onClick={install} className="btn-gold mt-3">{t('installBtn')}</button>
          ) : (
            <p className="mt-2 text-sm font-medium">{t('installIos')}</p>
          )}
        </>
      )}
    </div>
  )
}
