import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'

export default function AccountPage() {
  const { user, orders, signIn, signUp, signOut } = useAuth()
  const { showToast } = useCart()
  const [authMode, setAuthMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  // Logged in view
  if (user) {
    return (
      <>
        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="breadcrumb"><Link to="/">Home</Link> / <strong>My Account</strong></div>
            <h1>Hi, <span className="accent">{user.name}!</span></h1>
            <p>Manage your account and view your orders below.</p>
          </div>
        </section>

        <div className="account-grid">
          <aside className="account-side">
            <div className="avatar-big">{user.name.charAt(0).toUpperCase()}</div>
            <h3>{user.name}</h3>
            <div className="email-line">{user.email}</div>
            <button className="btn btn-secondary btn-block" onClick={() => { signOut(); showToast('Signed out', 'success') }}>
              ⎋ Sign Out
            </button>
          </aside>

          <main className="account-main">
            <h2>My Orders</h2>
            <p className="sub">All your orders at a glance.</p>

            {orders.length === 0 ? (
              <div className="cart-empty">
                <div className="icon">📦</div>
                <h4>No orders yet</h4>
                <p style={{ marginBottom: 20 }}>Start shopping and your orders will appear here!</p>
                <Link to="/shop" className="btn btn-primary">Browse Products →</Link>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map(o => {
                  const itemCount = o.items.reduce((s, i) => s + i.qty, 0)
                  const itemNames = o.items.map(i => i.name).join(', ')
                  return (
                    <div key={o.orderId} className="order-card">
                      <div className="o-head">
                        <div>
                          <div className="o-id">#{o.orderId}</div>
                          <div className="o-date">{o.date} · {o.method === 'cod' ? 'Cash on Delivery' : 'WhatsApp'}</div>
                        </div>
                        <span className="o-status">{o.status || 'placed'}</span>
                      </div>
                      <div className="o-items">{itemCount} item{itemCount > 1 ? 's' : ''} — {itemNames}</div>
                      <div className="o-foot">
                        <span style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>{o.customer.name}</span>
                        <span className="o-total">{formatPrice(o.total)}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </main>
        </div>
      </>
    )
  }

  // Login/Signup view
  const handleSubmit = (e) => {
    e.preventDefault()
    if (authMode === 'login') {
      const result = signIn(form.email, form.password)
      if (result.success) showToast('✓ Welcome back!', 'success')
    } else {
      if (!form.name.trim()) {
        showToast('Please enter your name', 'error')
        return
      }
      const result = signUp(form.email, form.password, form.name)
      if (result.success) showToast(`✓ Welcome, ${form.name}!`, 'success')
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb"><Link to="/">Home</Link> / <strong>Account</strong></div>
          <h1>{authMode === 'login' ? 'Welcome' : 'Join us'} <span className="accent">today.</span></h1>
          <p>{authMode === 'login' ? 'Sign in to track orders and check out faster.' : 'Create a free account for faster checkout and order tracking.'}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <div className="form-card">
            <div style={{
              display: 'flex', gap: 4, background: 'var(--paper)', padding: 4,
              borderRadius: 100, marginBottom: 24
            }}>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                style={{
                  flex: 1, padding: 10, borderRadius: 100, fontWeight: 600, fontSize: '0.9rem',
                  background: authMode === 'login' ? 'var(--ink)' : 'transparent',
                  color: authMode === 'login' ? 'var(--cream)' : 'inherit'
                }}
              >Sign In</button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                style={{
                  flex: 1, padding: 10, borderRadius: 100, fontWeight: 600, fontSize: '0.9rem',
                  background: authMode === 'signup' ? 'var(--ink)' : 'transparent',
                  color: authMode === 'signup' ? 'var(--cream)' : 'inherit'
                }}
              >Create Account</button>
            </div>

            <form onSubmit={handleSubmit}>
              {authMode === 'signup' && (
                <div className="field">
                  <label>Full Name</label>
                  <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Priya Sharma"/>
                </div>
              )}
              <div className="field">
                <label>Email</label>
                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com"/>
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" required minLength={6} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters"/>
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                {authMode === 'login' ? 'Sign In →' : 'Create Account →'}
              </button>
            </form>
            <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: 16, textAlign: 'center' }}>
              💡 This is a demo account system — no email is required for now.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
