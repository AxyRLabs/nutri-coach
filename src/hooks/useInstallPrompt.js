import { useState, useEffect } from 'react'
import { get, set } from 'idb-keyval'

const SNOOZE_KEY = 'install_banner_snoozed_until'
const SNOOZE_HOURS = 24

function detectPlatform() {
  const ua = navigator.userAgent
  const isIos = /iphone|ipad|ipod/i.test(ua)
  const isAndroid = /android/i.test(ua) && /chrome/i.test(ua)
  return { isIos, isAndroid }
}

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    navigator.standalone === true
  )
}

export default function useInstallPrompt() {
  const [platform, setPlatform] = useState({ isIos: false, isAndroid: false })
  const [installed, setInstalled] = useState(true)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [snoozed, setSnoozed] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const p = detectPlatform()
    setPlatform(p)
    setInstalled(isStandalone())

    // Check snooze timestamp
    get(SNOOZE_KEY).then((until) => {
      const now = Date.now()
      setSnoozed(until && until > now)
      setReady(true)
    })

    // Capture Android install prompt
    const handler = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)

    // Detect if user installs
    window.addEventListener('appinstalled', () => setInstalled(true))

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  async function promptInstall() {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') setInstalled(true)
    setDeferredPrompt(null)
  }

  async function snooze() {
    const until = Date.now() + SNOOZE_HOURS * 60 * 60 * 1000
    await set(SNOOZE_KEY, until)
    setSnoozed(true)
  }

  const shouldShowAndroid = ready && platform.isAndroid && !installed && !snoozed && !!deferredPrompt
  const shouldShowIos = ready && platform.isIos && !installed && !snoozed

  return {
    isIos: platform.isIos,
    isAndroid: platform.isAndroid,
    isInstalled: installed,
    shouldShowAndroid,
    shouldShowIos,
    promptInstall,
    snooze,
  }
}
