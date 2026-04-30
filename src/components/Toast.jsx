import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast } = useCart()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!toast) return
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  if (!toast) return null

  return (
    <div className={`toast ${toast.type} ${visible ? 'show' : ''}`}>
      {toast.message}
    </div>
  )
}
