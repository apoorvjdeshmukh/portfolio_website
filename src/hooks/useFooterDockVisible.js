import { useEffect, useState } from 'react'

// True while the footer's own dock is on screen, so the floating dock
// can fade out and the footer one takes over. `key` re-runs this on page change.
export function useFooterDockVisible(key) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = document.querySelector('[data-footer-dock]')
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(false)
      return undefined
    }
    // Hand over the moment the footer dock appears: it ends the page in the same
    // spot, so starting any earlier would leave a stretch with no dock at all.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [key])

  return visible
}
