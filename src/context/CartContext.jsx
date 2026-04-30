import { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react'
import { PRODUCTS } from '../data/products'

const CartContext = createContext(null)

const STORAGE_KEY = 'mf_cart'

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { id, size = 'M' } = action
      const product = PRODUCTS.find(p => p.id === id)
      if (!product) return state
      const key = `${id}-${size}`
      const existing = state.find(c => c.key === key)
      if (existing) {
        return state.map(c => c.key === key ? { ...c, qty: c.qty + 1 } : c)
      }
      return [...state, {
        key, id, size, qty: 1,
        name: product.name, price: product.price, cat: product.cat, colors: product.colors
      }]
    }
    case 'UPDATE_QTY': {
      const { key, delta } = action
      return state
        .map(c => c.key === key ? { ...c, qty: c.qty + delta } : c)
        .filter(c => c.qty > 0)
    }
    case 'REMOVE': {
      return state.filter(c => c.key !== action.key)
    }
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadInitialCart)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)

  // Persist cart on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // Toast helpers
  const showToast = useCallback((message, type = '') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  const addToCart = useCallback((id, size = 'M') => {
    dispatch({ type: 'ADD', id, size })
    const product = PRODUCTS.find(p => p.id === id)
    if (product) showToast(`Added "${product.name}" to your bag`, 'success')
  }, [showToast])

  const updateQty = useCallback((key, delta) => dispatch({ type: 'UPDATE_QTY', key, delta }), [])
  const removeItem = useCallback((key) => dispatch({ type: 'REMOVE', key }), [])
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])

  const itemCount = cart.reduce((sum, c) => sum + c.qty, 0)
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0)

  return (
    <CartContext.Provider value={{
      cart, itemCount, subtotal,
      addToCart, updateQty, removeItem, clearCart,
      isDrawerOpen, setIsDrawerOpen,
      toast, showToast
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
