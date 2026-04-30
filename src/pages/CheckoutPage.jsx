import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { generateOrderId, formatPrice, sendOrderToWhatsApp } from '../utils/helpers'

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, showToast } = useCart()
  const { user, addOrder } = useAuth()
  const [method, setMethod] = useState('cod')
  const [submitting, setSubmitting] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null) // null = form view; object = success view

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: ''
  })

  // Success view (after order placed)
  if (placedOrder) {
    const itemCount = placedOrder.items.reduce((s, i) => s + i.qty, 0)
    return (
      <div className="success-page">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>
          {placedOrder.method === 'wa'
            ? "Your order has been sent on WhatsApp. We'll confirm shortly!"
            : `Thank you! We've saved your order and will call you at ${placedOrder.customer.phone} within a few hours to confirm.`}
        </p>
        <div className="order-id">#{placedOrder.orderId}</div>
        <div className="order-summary-box">
          <div className="row"><span>Items</span><strong>{itemCount}</strong></div>
          <div className="row"><span>Method</span><strong>{placedOrder.method === 'cod' ? 'Cash on Delivery' : 'WhatsApp Order'}</strong></div>
          <div className="row"><span>Total</span><strong>{formatPrice(placedOrder.total)}</strong></div>
          <div className="row"><span>Date</span><strong>{placedOrder.date}</strong></div>
        </div>
        <Link to="/account" className="btn btn-primary btn-block" style={{ marginTop: 16 }}>View My Orders →</Link>
        <Link to="/shop" className="btn btn-secondary btn-block" style={{ marginTop: 8 }}>Continue Shopping</Link>
      </div>
    )
  }

  // Redirect if cart is empty (only if no order was placed)
  if (cart.length === 0) {
    return (
      <section className="page-hero">
        <div className="page-hero-inner">
          <h1>Cart is empty</h1>
          <p>Add items to your cart before checking out.</p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: 20 }}>Browse Products →</Link>
        </div>
      </section>
    )
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)

    const orderId = generateOrderId()
    const date = new Date().toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })

    const order = {
      orderId, date,
      customer: { ...form },
      method,
      items: cart.map(c => ({ id: c.id, name: c.name, size: c.size, qty: c.qty, price: c.price })),
      subtotal,
      total: subtotal,
      status: 'placed'
    }

    // Save to user's orders (in localStorage)
    addOrder(order)

    // Open WhatsApp with prefilled message (works for both methods as a notification to shop)
    sendOrderToWhatsApp(order)

    clearCart()
    showToast('✓ Order placed successfully!', 'success')
    setPlacedOrder(order)
    setSubmitting(false)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / <strong>Checkout</strong></div>
          <h1>Checkout <span className="accent">securely.</span></h1>
          <p>Fill in your details below. We'll confirm your order within a few hours.</p>
        </div>
      </section>

      <div className="checkout-page">
        <div>
          <div className="form-card">
            <h3 style={{ fontFamily: 'Fraunces, serif', marginBottom: 16 }}>Choose how you'd like to order</h3>
            <div className="method-grid">
              <button
                type="button"
                className={`method-card cod ${method === 'cod' ? 'active' : ''}`}
                onClick={() => setMethod('cod')}
              >
                <div className="ic-row">
                  <div className="ic-bg">💵</div>
                  <div className="check">{method === 'cod' ? '✓' : ''}</div>
                </div>
                <h5>Cash on Delivery</h5><p>Pay when you receive</p>
              </button>
              <button
                type="button"
                className={`method-card wa ${method === 'wa' ? 'active' : ''}`}
                onClick={() => setMethod('wa')}
              >
                <div className="ic-row">
                  <div className="ic-bg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
                  </div>
                  <div className="check">{method === 'wa' ? '✓' : ''}</div>
                </div>
                <h5>Quick WhatsApp</h5><p>Order via chat</p>
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <h3 style={{ fontFamily: 'Fraunces, serif', marginBottom: 16, fontSize: '1.2rem' }}>Your Details</h3>
              <div className="field">
                <label>Full Name *</label>
                <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Priya Sharma"/>
              </div>
              <div className="row-2">
                <div className="field">
                  <label>Phone Number *</label>
                  <input type="tel" name="phone" required pattern="[0-9]{10}" value={form.phone} onChange={handleChange} placeholder="98765 43210"/>
                </div>
                <div className="field">
                  <label>Email (optional)</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com"/>
                </div>
              </div>

              {method === 'cod' && (
                <>
                  <h3 style={{ fontFamily: 'Fraunces, serif', marginBottom: 16, fontSize: '1.2rem', marginTop: 16 }}>Delivery Address</h3>
                  <div className="field">
                    <label>Address *</label>
                    <textarea name="address" required value={form.address} onChange={handleChange} placeholder="House/Flat No, Street, Locality"/>
                  </div>
                  <div className="row-2">
                    <div className="field">
                      <label>City *</label>
                      <input type="text" name="city" required value={form.city} onChange={handleChange} placeholder="Bangalore"/>
                    </div>
                    <div className="field">
                      <label>State *</label>
                      <input type="text" name="state" required value={form.state} onChange={handleChange} placeholder="Karnataka"/>
                    </div>
                  </div>
                  <div className="field">
                    <label>PIN Code *</label>
                    <input type="text" name="pincode" required pattern="[0-9]{6}" value={form.pincode} onChange={handleChange} placeholder="560002"/>
                  </div>
                </>
              )}

              <div className="field">
                <label>Order Notes (optional)</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special requests?" style={{ minHeight: 60 }}/>
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                {submitting ? 'Placing your order...' : (method === 'cod' ? 'Place COD Order →' : 'Send to WhatsApp →')}
              </button>
            </form>
          </div>
        </div>

        <div className="cart-summary-card">
          <h3>Order Summary</h3>
          <div style={{ marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid rgba(26,15,10,0.06)' }}>
            {cart.map(item => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '6px 0' }}>
                <span>{item.name} <span style={{ color: 'var(--ink-soft)' }}>× {item.qty}</span></span>
                <strong>{formatPrice(item.price * item.qty)}</strong>
              </div>
            ))}
          </div>
          <div className="totals">
            <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="row"><span>Shipping</span><span style={{ color: 'var(--emerald)', fontWeight: 600 }}>FREE</span></div>
            <div className="row grand"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: 16, textAlign: 'center', lineHeight: 1.5 }}>
            By placing this order, you agree to be contacted on the phone number provided.
          </p>
        </div>
      </div>
    </>
  )
}
