import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'godaba-cart-v1'

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved.filter(item => item && item.id && item.restaurantId && Number(item.quantity) > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { /* Le panier reste utilisable en mémoire si le stockage est indisponible. */ }
  }, [items])

  const addItem = product => {
    if (items.length && items[0].restaurantId !== product.restaurantId) {
      return { ok: false, error: 'Votre panier contient déjà des plats d’un autre restaurant. Videz-le avant de choisir cet établissement.' }
    }
    setItems(current => {
      const existing = current.find(item => item.id === product.id)
      if (existing) return current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...current, { ...product, quantity: 1 }]
    })
    return { ok: true }
  }

  const updateQuantity = (id, quantity) => {
    const next = Math.floor(Number(quantity))
    if (!Number.isFinite(next) || next < 1) return
    setItems(current => current.map(item => item.id === id ? { ...item, quantity: next } : item))
  }
  const removeItem = id => setItems(current => current.filter(item => item.id !== id))
  const clearCart = () => setItems([])
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.priceValue * item.quantity, 0)
  const restaurantName = items[0]?.restaurantName || ''
  const value = useMemo(() => ({ items, addItem, updateQuantity, removeItem, clearCart, itemCount, subtotal, restaurantName }), [items, itemCount, subtotal, restaurantName])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart doit être utilisé à l’intérieur de CartProvider.')
  return context
}
