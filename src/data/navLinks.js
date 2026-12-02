import { personal } from './content'

// Icon-only links. `group` splits them: on this site, then elsewhere.
export const NAV_LINKS = [
  { id: 'work', label: 'Work', icon: 'layout-grid', to: '/#work', group: 'site' },
  { id: 'experience', label: 'Experience', icon: 'briefcase', to: '/#experience', group: 'site' },
  { id: 'blog', label: 'Blog', icon: 'notes', to: '/blog', group: 'site' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'brand-linkedin', href: personal.linkedin, external: true, group: 'elsewhere' },
  { id: 'github', label: 'GitHub', icon: 'brand-github', href: personal.github, external: true, group: 'elsewhere' },
  { id: 'email', label: 'Email', icon: 'mail', href: `mailto:${personal.email}`, group: 'elsewhere' },
]

// Which nav item marks "you are here". activeIndex is the home page's current
// section (2 = Work, 3 = Experience, 4 = Contact); other pages pass nothing.
// Returns an item id, 'contact' (the Contact pill), or null.
export function getActiveId(pathname, activeIndex) {
  if (pathname.startsWith('/blog')) return 'blog'
  if (pathname.startsWith('/projects/')) return 'work'
  if (pathname === '/') {
    if (activeIndex === 2) return 'work'
    if (activeIndex === 3) return 'experience'
    if (activeIndex === 4) return 'contact'
  }
  return null
}
