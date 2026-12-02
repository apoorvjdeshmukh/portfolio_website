import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import { track } from '../analytics'
import styles from './SnugLink.module.css'

export const SNUG_URL = 'https://getsnugapp.com'

// Link to the Snug app's website, drawn in Snug's own look (cream, sage, italic serif).
// variant="pill": logo + wordmark + arrow. variant="logo": the app logo alone.
export default function SnugLink({ variant = 'pill', placement, className = '' }) {
  const { pathname } = useLocation()
  const logoOnly = variant === 'logo'

  return (
    <a
      href={SNUG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${logoOnly ? styles.logo : styles.pill} ${className}`}
      aria-label="Snug, a book-lending app (opens getsnugapp.com in a new tab)"
      onClick={() => track('snug_click', { page: pathname, placement })}
    >
      <img src="/snug/icon.png" alt="" width="30" height="30" className={styles.mark} />
      {!logoOnly && (
        <>
          <span className={styles.word}>Snug</span>
          <Icon name="arrow-up-right" className={styles.arrow} />
        </>
      )}
    </a>
  )
}
