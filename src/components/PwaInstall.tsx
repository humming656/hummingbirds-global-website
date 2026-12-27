import { useEffect, useState } from 'react'
import { Check, Download } from 'lucide-react'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PwaInstall() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(() => (
    window.matchMedia('(display-mode: standalone)').matches
      || ('standalone' in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  ))
  const [showInstructions, setShowInstructions] = useState(false)

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as InstallPromptEvent)
    }
    const handleInstalled = () => {
      setInstalled(true)
      setPromptEvent(null)
      setShowInstructions(false)
    }

    window.addEventListener('beforeinstallprompt', handlePrompt)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const install = async () => {
    if (promptEvent) {
      await promptEvent.prompt()
      const choice = await promptEvent.userChoice
      if (choice.outcome === 'accepted') setInstalled(true)
      setPromptEvent(null)
      return
    }
    setShowInstructions((visible) => !visible)
  }

  if (installed) {
    return <span className="pwa-installed"><Check size={18} /> App installed</span>
  }

  return (
    <div className="pwa-install">
      <button type="button" onClick={install}>
        <Download size={18} /> Install app
      </button>
      {showInstructions && (
        <p role="status">
          iPhone: Share → Add to Home Screen.<br />
          Android: browser menu → Install app.
        </p>
      )}
    </div>
  )
}
