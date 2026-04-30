import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { generateProductSvg, formatPrice } from '../utils/helpers'

export default function CartDrawer() {
  const { cart, subtotal, isDrawerOpen, setIsDrawerOpen, updateQty } = useCart()
  const navigate = useNavigate()

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isDrawerOpen])

  // Close on Escape
  useEffect(() => {
    if (!isDrawerOpen) return
    const handler = (e) => { if (e.key === 'Escape') setIsDrawerOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isDrawerOpen, setIsDrawerOpen])

  const handleCheckout = () => {
    setIsDrawerOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <div className={`overlay ${isDrawerOpen ? 'open' : ''}`} onClick={() => setIsDrawerOpen(false)} />
      <aside className={`drawer ${isDrawerOpen ? 'open' : ''}`} aria-hidden={!isDrawerOpen}>
        <div className="drawer-head">
          <h3>Your Bag</h3>
          <button className="icon-btn" onClick={() => setIsDrawerOpen(false)} aria-label="Close">✕</button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="icon">🛍️</div>
              <h4>Your bag is empty</h4>
              <p>Browse our collection and add your favourites!</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.key} className="cart-item">
                <div className="ci-img">
                  <div dangerouslySetInnerHTML={{ __html: generateProductSvg({
                    id: item.id, cat: item.cat, colors: item.colors, name: item.name
                  }) }}/>
                </div>
                <div className="ci-info">
                  <h5>{item.name}</h5>
                  <div className="ci-meta">Size: {item.size} · {formatPrice(item.price)}</div>
                  <div className="ci-bot">
                    <div className="qty">
                      <button onClick={() => updateQty(item.key, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.key, 1)}>+</button>
                    </div>
                    <strong>{formatPrice(item.price * item.qty)}</strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="totals">
              <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="row"><span>Shipping</span><span style={{ color: 'var(--emerald)', fontWeight: 600 }}>FREE</span></div>
              <div className="row grand"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
            </div>
            <button className="btn btn-primary btn-block" onClick={handleCheckout}>
              Proceed to Checkout →
            </button>
            <Link to="/cart" className="btn btn-secondary btn-block" onClick={() => setIsDrawerOpen(false)} style={{ marginTop: 8 }}>
              View Cart
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}
