import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import SnugLink from './SnugLink'
import Dock from './Dock'
import { personal } from '../data/content'
import { NAV_LINKS, getActiveId } from '../data/navLinks'
import { useHideOnScroll } from '../hooks/useHideOnScroll'
import { useFooterDockVisible } from '../hooks/useFooterDockVisible'
import styles from './Nav.module.css'

const [shortName, credential] = personal.name.split(', ')

function IconLink({ link, active }) {
  const cls = `${styles.icon} ${active ? styles.iconActive : ''}`
  const body = (
    <>
      <Icon name={link.icon} />
      <span className={styles.tip} aria-hidden="true">{link.label}</span>
    </>
  )
  if (link.to) {
    return (
      <Link to={link.to} className={cls} aria-label={link.label} aria-current={active ? 'true' : undefined}>
        {body}
      </Link>
    )
  }
  return (
    <a
      href={link.href}
      className={cls}
      aria-label={link.label}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {body}
    </a>
  )
}

// activeIndex: the home page's current section (2 = Work, 3 = Experience, 4 = Contact), when known.
export default function Nav({ activeIndex }) {
  const { pathname, key } = useLocation()
  const activeId = getActiveId(pathname, activeIndex)
  const barHidden = useHideOnScroll()
  const footerDockShowing = useFooterDockVisible(key)

  const group = (name) =>
    NAV_LINKS.filter((l) => l.group === name).map((l) => (
      <IconLink key={l.id} link={l} active={l.id === activeId} />
    ))

  const contactCls = `${styles.contact} ${activeId === 'contact' ? styles.contactActive : ''}`
  const contactProps = { to: '/#contact', className: contactCls, 'aria-current': activeId === 'contact' ? 'true' : undefined }

  return (
    <>
      <nav className={`${styles.nav} ${barHidden ? styles.barHidden : ''}`} aria-label="Primary">
        <div className={styles.brand}>
          <Link to="/" className={styles.name}>{shortName}</Link>
          {credential && (
            <>
              <span className={styles.comma}>,&nbsp;</span>
              {/* The letters and the badge are one link to the certificate. */}
              <a
                href={personal.credentialUrl}
                className={styles.cert}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${credential} certification (opens in a new tab)`}
              >
                <span className={styles.credential}>{credential}</span>
                <img className={styles.badge} src="/cspo-badge.png" alt="" width="44" height="44" />
              </a>
            </>
          )}
        </div>

        <div className={styles.rail}>
          {group('site')}
          <span className={styles.divider} aria-hidden="true" />
          {group('elsewhere')}
          <span className={styles.divider} aria-hidden="true" />
          <SnugLink placement="nav" className={styles.snug} />
          <Link {...contactProps}>Contact</Link>
        </div>

        <div className={styles.compact}>
          <SnugLink variant="logo" placement="nav" />
          <Link {...contactProps}>Contact</Link>
        </div>
      </nav>

      {/* Phones: the icon links float at the bottom, and hand over to the footer's copy.
          Outside <nav> because the blurred bar above would trap a fixed child. */}
      <Dock floating hidden={footerDockShowing} activeId={activeId} />
    </>
  )
}
