import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// ─── Default admin credentials ────────────────────────────────────────────────
const ADMIN_ACCOUNTS = {
  'admin@resqai.app': { password: 'admin123', name: 'Super Admin', role: 'admin' },
}

const USER_STORAGE_KEY  = 'resqai_accounts'
const SESSION_STORAGE_KEY = 'resqai_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(SESSION_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch { return null }
  })

  const loginUser = (email, name) => {
    const userData = { email, name: name || email.split('@')[0], role: 'user' }
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(userData))
    setUser(userData)
    return true
  }

  const loginAdmin = (email, name) => {
    const userData = { email, name: name || 'Admin', role: 'admin' }
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(userData))
    setUser(userData)
    return true
  }

  const logout = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY)
    setUser(null)
  }

  const isAdmin = user?.role === 'admin'
  const isUser  = user?.role === 'user'

  return (
    <AuthContext.Provider value={{ user, loginUser, loginAdmin, logout, isAdmin, isUser, ADMIN_ACCOUNTS, USER_STORAGE_KEY }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
