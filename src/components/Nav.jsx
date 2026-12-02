import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import SnugLink from './SnugLink'
import { personal } from '../data/content'
import styles from './Nav.module.css'

const [shortName, credential] = personal.name.split(', ')

// Icon-only links. `group` splits them: on this site, then elsewhere.
const LINKS = [
  { id: 'work', label: 'Work', icon: 'layout-grid', to: '/#work', group: 'site' },
  { id: 'experience', label: 'Experience', icon: 'briefcase', to: '/#experience', group: 'site' },
  { id: 'blog', label: 'Blog', icon: 'notes', to: '/blog', group: 'site' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'brand-linkedin', href: personal.linkedin, external: true, group: 'elsewhere' },
  { id: 'github', label: 'GitHub', icon: 'brand-github', href: personal.github, external: true, group: 'elsewhere' },
  { id: 'email', label: 'Email', icon: 'mail', href: `mailto:${personal.email}`, group: 'elsewhere' },
]

function IconLink({ link, active, className, activeClassName }) {
  const cls = `${className} ${active ? activeClassName : ''}`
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

// activeIndex: the home page's current section (2 = Work, 3 = Experience), when known.
export default function Nav({ activeIndex }) {
  const { pathname } = useLocation()
  const activeId = pathname.startsWith('/blog')
    ? 'blog'
    : pathname === '/' && activeIndex === 2 ? 'work'
    : pathname === '/' && activeIndex === 3 ? 'experience'
    : null

  const renderGroup = (group, cls, activeCls) =>
    LINKS.filter((l) => l.group === group).map((l) => (
      <IconLink key={l.id} link={l} active={l.id === activeId} className={cls} activeClassName={activeCls} />
    ))

  return (
    <>
      <nav className={styles.nav} aria-label="Primary">
        <Link to="/" className={styles.name}>
          {shortName}
          {credential && <span className={styles.credential}>, {credential}</span>}
        </Link>

        <div className={styles.rail}>
          {renderGroup('site', styles.icon, styles.iconActive)}
          <span className={styles.divider} aria-hidden="true" />
          {renderGroup('elsewhere', styles.icon, styles.iconActive)}
          <span className={styles.divider} aria-hidden="true" />
          <SnugLink placement="nav" className={styles.snug} />
          <Link to="/#contact" className={styles.contact}>Contact</Link>
        </div>

        <div className={styles.compact}>
          <SnugLink variant="logo" placement="nav" />
          <Link to="/#contact" className={styles.contact}>Contact</Link>
        </div>
      </nav>

      {/* Phones: the icon links move to a floating dock. It sits outside <nav>
          because the blurred bar above would otherwise trap a fixed child. */}
      <nav className={styles.dock} aria-label="Sections and profiles">
        {renderGroup('site', styles.dockIcon, styles.dockIconActive)}
        <span className={styles.dockDivider} aria-hidden="true" />
        {renderGroup('elsewhere', styles.dockIcon, styles.dockIconActive)}
      </nav>
    </>
  )
}
