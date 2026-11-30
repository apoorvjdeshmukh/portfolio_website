import { useState, useCallback, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import NotFound from './pages/NotFound'
import Toast from './components/Toast'
import { ToastContext } from './context/ToastContext'
import { personal } from './data/content'
import { track, trackPageview } from './analytics'

function PageTracker() {
  const location = useLocation()
  useEffect(() => {
    trackPageview(location.pathname)
  }, [location.pathname])
  return null
}

// New pages start at the top, links such as /#work jump to their section,
// and Back keeps the browser's own saved scroll position.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const isFirstLoad = key === 'default'
    if (navigationType === 'POP' && !(isFirstLoad && hash)) return
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigationType])

  return null
}

// One listener for contact links, wherever they appear on the site.
function LinkTracker() {
  const { pathname } = useLocation()
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href')
      const params = { page: pathname }
      if (href.startsWith('mailto:')) {
        track(href.includes('subject=Resume') ? 'resume_request' : 'email_app_click', params)
      }
      else if (href === personal.linkedin) track('linkedin_click', params)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [pathname])
  return null
}

export default function App() {
  const [toast, setToast] = useState(null)
  const showToast = useCallback((msg) => setToast(msg), [])
  const clearToast = useCallback(() => setToast(null), [])

  return (
    <ToastContext.Provider value={showToast}>
      <PageTracker />
      <ScrollManager />
      <LinkTracker />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<CaseStudy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        {/* The resume is no longer downloadable; old links go to the contact section. */}
        <Route path="/resume.pdf" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toast message={toast} onDone={clearToast} />
    </ToastContext.Provider>
  )
}
