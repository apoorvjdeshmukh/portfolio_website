import { forwardRef, useContext } from 'react'
import { ToastContext } from '../context/ToastContext'
import { personal } from '../data/content'
import { track } from '../analytics'

function legacyCopy(text) {
  const el = document.createElement('textarea')
  el.value = text
  el.style.cssText = 'position:fixed;opacity:0'
  document.body.appendChild(el)
  el.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(el)
  return ok
}

const CopyEmail = forwardRef(function CopyEmail({ className, children, ...rest }, ref) {
  const showToast = useContext(ToastContext)

  const handleClick = () => {
    const text = personal.email
    const copied = () => {
      showToast('Email address copied to clipboard')
      track('email_copy', { page: window.location.pathname })
    }
    const fallback = () => {
      if (legacyCopy(text)) copied()
      else showToast(`Couldn't copy. My email is ${text}`)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(copied).catch(fallback)
    } else {
      fallback()
    }
  }

  return (
    <button ref={ref} type="button" onClick={handleClick} className={className} {...rest}>
      {children}
    </button>
  )
})

export default CopyEmail
