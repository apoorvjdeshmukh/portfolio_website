import { useEffect, useState } from 'react'

// True while the visitor is scrolling down past `minY`; false when they scroll
// up or are near the top. Used to tuck the phone top bar away.
export function useHideOnScroll({ threshold = 8, minY = 80 } = {}) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let raf = null

    const update = () => {
      raf = null
      const y = window.scrollY
      if (y < minY) {
        setHidden(false)
        last = y
        return
      }
      const delta = y - last
      if (delta > threshold) { setHidden(true); last = y }
      else if (delta < -threshold) { setHidden(false); last = y }
    }

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [threshold, minY])

  return hidden
}
