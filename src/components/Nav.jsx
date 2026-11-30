import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { personal } from '../data/content'
import CopyEmail from './CopyEmail'
import styles from './Nav.module.css'

const [shortName, credential] = personal.name.split(', ')

export default function Nav() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => { setOpen(false) }, [location.key])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className={styles.nav} aria-label="Primary">
      <Link to="/" className={styles.name}>
        {shortName}
        {credential && <span className={styles.credential}>, {credential}</span>}
      </Link>

      <div className={styles.actions}>
        <Link to="/#contact" className={styles.contactSmall}>
          Contact
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="site-menu" className={open ? styles.linksOpen : styles.links} onClick={() => setOpen(false)}>
        <Link to="/#work">Work</Link>
        <Link to="/#experience">Experience</Link>
        <Link to="/blog">
          <Icon name="notes" /> Blog
        </Link>
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
          <Icon name="brand-linkedin" /> LinkedIn
        </a>
        <a href={personal.github} target="_blank" rel="noopener noreferrer">
          <Icon name="brand-github" /> GitHub
        </a>
        <a href={`mailto:${personal.email}`}>
          <Icon name="mail" /> Email
        </a>
        <CopyEmail className={styles.menuOnly}>Copy email address</CopyEmail>
        <Link to="/#contact" className={styles.contact}>
          Contact
        </Link>
      </div>
    </nav>
  )
}
