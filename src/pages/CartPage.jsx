import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { generateProductSvg, formatPrice } from '../utils/helpers'

export default function CartPage() {
  const { cart, subtotal, updateQty, removeItem } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <>
        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="breadcrumb">Home / <strong>Cart</strong></div>
            <h1>Your <span className="accent">cart.</span></h1>
          </div>
        </section>
        <section className="section">
          <div className="cart-empty" style={{ background: 'var(--cream)', borderRadius: 'var(--radius)', maxWidth: 500, margin: '0 auto' }}>
            <div className="icon">🛍️</div>
            <h4>Your cart is empty</h4>
            <p style={{ marginBottom: 24 }}>Looks like you haven't added anything yet!</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping →</Link>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb"><Link to="/">Home</Link> / <strong>Cart</strong></div>
          <h1>Your <span className="accent">cart.</span></h1>
          <p>{cart.reduce((s, c) => s + c.qty, 0)} {cart.reduce((s, c) => s + c.qty, 0) === 1 ? 'item' : 'items'} ready to checkout.</p>
        </div>
      </section>

      <div className="cart-page">
        <div className="cart-items-card">
          {cart.map(item => (
            <div key={item.key} className="cart-item">
              <div className="ci-img">
                <div dangerouslySetInnerHTML={{ __html: generateProductSvg({
                  id: item.id, cat: item.cat, colors: item.colors, name: item.name
                }) }}/>
              </div>
              <div className="ci-info">
                <h5>{item.name}</h5>
                <div className="ci-meta">Size: {item.size} · {formatPrice(item.price)} each</div>
                <div className="ci-bot">
                  <div className="qty">
                    <button onClick={() => updateQty(item.key, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.key, 1)}>+</button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <strong>{formatPrice(item.price * item.qty)}</strong>
                    <button
                      onClick={() => removeItem(item.key)}
                      style={{ color: 'var(--rose-deep)', fontSize: '0.8rem', fontWeight: 600 }}
                    >Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-card">
          <h3>Order Summary</h3>
          <div className="totals">
            <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="row"><span>Shipping</span><span style={{ color: 'var(--emerald)', fontWeight: 600 }}>FREE</span></div>
            <div className="row grand"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <Link to="/shop" className="btn btn-secondary btn-block" style={{ marginTop: 8 }}>
            Continue Shopping
          </Link>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: 16, textAlign: 'center' }}>
            🔒 Free shipping all over India · 7-day easy returns
          </p>
        </div>
      </div>
    </>
  )
}
