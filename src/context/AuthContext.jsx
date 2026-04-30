import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)
const USER_KEY = 'mf_user'
const ORDERS_KEY = 'mf_orders'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY)
      return raw ? JSON.parse(raw) : null
    } catch { return null }
  })
  const [orders, setOrders] = useState(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch { return [] }
  })

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  }, [user])

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  }, [orders])

  const signIn = useCallback((email, password) => {
    // Demo auth: accept any email/password (no backend)
    const name = email.split('@')[0]
    setUser({ email, name: name.charAt(0).toUpperCase() + name.slice(1), phone: '' })
    return { success: true }
  }, [])

  const signUp = useCallback((email, password, name) => {
    setUser({ email, name, phone: '' })
    return { success: true }
  }, [])

  const signOut = useCallback(() => setUser(null), [])

  const addOrder = useCallback((order) => {
    setOrders(prev => [order, ...prev])
  }, [])

  return (
    <AuthContext.Provider value={{ user, orders, signIn, signUp, signOut, addOrder }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
