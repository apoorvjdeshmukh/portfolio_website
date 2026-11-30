import ReactGA from 'react-ga4'

const GA_ID = 'G-QTLZJJNF9Z'
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]']

// Local development and local previews never send data to Google Analytics.
export const analyticsEnabled =
  import.meta.env.PROD && !LOCAL_HOSTS.includes(window.location.hostname)

export function initAnalytics() {
  if (analyticsEnabled) ReactGA.initialize(GA_ID)
}

export function trackPageview(page) {
  if (analyticsEnabled) ReactGA.send({ hitType: 'pageview', page })
}

export function track(name, params = {}) {
  if (analyticsEnabled) ReactGA.event(name, params)
  else if (import.meta.env.DEV) console.debug('[analytics, not sent]', name, JSON.stringify(params))
}
