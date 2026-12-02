import Icon from './Icon'
import { personal } from '../data/content'
import CopyEmail from './CopyEmail'
import SnugLink from './SnugLink'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>© 2026 {personal.name} · {personal.location}</p>
        <div className={styles.links}>
          <a className={styles.iconLink} href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <Icon name="brand-linkedin" />
          </a>
          <a className={styles.iconLink} href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <Icon name="brand-github" />
          </a>
          <a className={styles.iconLink} href={`mailto:${personal.email}`} aria-label="Email me" title="Email me">
            <Icon name="mail" />
          </a>
          <CopyEmail className={styles.iconLink} aria-label="Copy email address" title="Copy email address">
            <Icon name="copy" />
          </CopyEmail>
          <span className={styles.divider} aria-hidden="true" />
          <SnugLink placement="footer" />
        </div>
      </div>
    </footer>
  )
}
