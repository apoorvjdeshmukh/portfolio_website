import { Link } from 'react-router-dom'
import Icon from './Icon'
import { NAV_LINKS } from '../data/navLinks'
import styles from './Dock.module.css'

// The phone icon bar. It appears twice: floating at the bottom of the screen
// (`floating`, hidden while `hidden`), and once in the footer (`inline`).
// The footer copy is what the floating one hands over to at the bottom of a page.
export default function Dock({ activeId, floating = false, hidden = false, inline = false }) {
  const cls = [
    styles.dock,
    floating ? styles.floating : '',
    floating && hidden ? styles.hidden : '',
    inline ? styles.inline : '',
  ].join(' ')

  const item = (l) => {
    const active = l.id === activeId
    const iconCls = `${styles.icon} ${active ? styles.iconActive : ''}`
    return l.to ? (
      <Link key={l.id} to={l.to} className={iconCls} aria-label={l.label} aria-current={active ? 'true' : undefined}>
        <Icon name={l.icon} />
      </Link>
    ) : (
      <a
        key={l.id}
        href={l.href}
        className={iconCls}
        aria-label={l.label}
        {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <Icon name={l.icon} />
      </a>
    )
  }

  return (
    <nav
      className={cls}
      aria-label="Sections and profiles"
      // The floating copy is hidden when the footer copy is showing; keep one in the tab order.
      aria-hidden={floating && hidden ? 'true' : undefined}
      data-footer-dock={inline ? '' : undefined}
    >
      {NAV_LINKS.filter((l) => l.group === 'site').map(item)}
      <span className={styles.divider} aria-hidden="true" />
      {NAV_LINKS.filter((l) => l.group === 'elsewhere').map(item)}
    </nav>
  )
}
