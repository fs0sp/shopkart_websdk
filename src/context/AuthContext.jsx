import { createContext, useContext, useState } from 'react'
import users from '../data/users.json'
import { pushLoginEvent } from '../lib/aep.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // In-memory auth state only. This is a static demo — no real session tokens
  // are issued and nothing sensitive is persisted to localStorage.
  const [user, setUser] = useState(null)

  function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase()
    const match = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    )
    if (match) {
      // Never keep the password around in app state.
      const { password: _pw, ...rest } = match
      const safeUser = { ...rest, name: `${rest.firstName} ${rest.lastName}` }
      setUser(safeUser)
      // Push the login event so the ACDL Rule fires and sends it to AEP.
      pushLoginEvent(safeUser.email)
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password.' }
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
