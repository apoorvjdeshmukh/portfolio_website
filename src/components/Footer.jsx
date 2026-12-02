import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import Dock from './Dock'
import SnugLink from './SnugLink'
import { personal } from '../data/content'
import { getActiveId } from '../data/navLinks'
import styles from './Footer.module.css'

export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>© 2026 {personal.name} · {personal.location}</p>

        {/* Desktop: just the two profiles and Snug. */}
        <div className={styles.links}>
          <a className={styles.iconLink} href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <Icon name="brand-linkedin" />
          </a>
          <a className={styles.iconLink} href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <Icon name="brand-github" />
          </a>
          <span className={styles.divider} aria-hidden="true" />
          <SnugLink placement="footer" />
        </div>

        {/* Phones: the same dock as the floating one; it takes over at the bottom of the page. */}
        <Dock inline activeId={getActiveId(pathname)} />
      </div>
    </footer>
  )
}
