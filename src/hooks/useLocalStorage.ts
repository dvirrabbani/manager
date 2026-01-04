import { useEffect, useState } from 'react'

// simple use of local storage
export function useLocalStorage<T>(key: string, initialValue: T) {

  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initialValue
    } catch (err) {
      console.warn('useLocalStorage parse error', err)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch (err) {
      console.warn('useLocalStorage setItem error', err)
    }
  }, [key, state])

  return [state, setState] as const
}
