import { useEffect, useState } from 'react'

// State that survives moving between pages in the same browser tab.
export function useSessionState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem(key)
      return saved === null ? initial : JSON.parse(saved)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be blocked; the page still works without it.
    }
  }, [key, value])

  return [value, setValue]
}
