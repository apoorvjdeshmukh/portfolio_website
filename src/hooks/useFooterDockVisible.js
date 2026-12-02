import { useEffect, useState } from 'react'

// True while the footer's own dock is (nearly) on screen, so the floating dock
// can fade out and the footer one takes over. `key` re-runs this on page change.
export function useFooterDockVisible(key) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = document.querySelector('[data-footer-dock]')
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(false)
      return undefined
    }
    // Start the handover a little before the footer dock reaches the screen edge.
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '0px 0px 90px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [key])

  return visible
}
