import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { defaultProfile } from '../data/mockData.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile)
  const [auth, setAuth] = useState({ isLoggedIn: false, identifier: '', remember: false })

  const updateProfile = useCallback((patch) => {
    setProfile((previous) => ({ ...previous, ...patch }))
  }, [])

  const setSignLanguage = useCallback((signLanguage) => {
    setProfile((previous) => ({ ...previous, signLanguage }))
  }, [])

  const login = useCallback((payload = {}) => {
    setAuth({
      isLoggedIn: true,
      identifier: payload.identifier ?? '',
      remember: Boolean(payload.remember),
    })
  }, [])

  const logout = useCallback(() => {
    setAuth({ isLoggedIn: false, identifier: '', remember: false })
  }, [])

  const value = useMemo(
    () => ({ profile, updateProfile, setSignLanguage, auth, login, logout }),
    [profile, updateProfile, setSignLanguage, auth, login, logout],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp harus digunakan di dalam AppProvider')
  }
  return context
}
