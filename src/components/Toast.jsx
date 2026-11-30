import Icon from './Icon'
import { useEffect, useState } from 'react'
import styles from './Toast.module.css'

export default function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!message) return
    setVisible(true)
    const hide = setTimeout(() => setVisible(false), 3500)
    const clear = setTimeout(onDone, 4000)
    return () => { clearTimeout(hide); clearTimeout(clear) }
  }, [message, onDone])

  // The status region stays on the page so screen readers announce each new message.
  return (
    <div role="status" aria-live="polite">
      {message && (
        <div className={`${styles.toast} ${visible ? styles.show : styles.hide}`}>
          <span className={styles.icon}><Icon name="circle-check-filled" /></span>
          {message}
        </div>
      )}
    </div>
  )
}
