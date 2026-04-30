import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SHOP } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ContactPage() {
  const { showToast } = useCart()
  const [form, setForm] = useState({ name: '', contact: '', topic: 'General enquiry', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    let msg = `*📩 New Enquiry from website*%0A%0A*Name:* ${form.name}%0A*Contact:* ${form.contact}%0A*Topic:* ${form.topic}%0A%0A*Message:*%0A${form.message}`
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${msg}`, '_blank')
    showToast('✓ Opening WhatsApp...', 'success')
    setForm({ name: '', contact: '', topic: 'General enquiry', message: '' })
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb"><Link to="/">Home</Link> / <strong>Contact</strong></div>
          <span className="label">Get in Touch</span>
          <h1>We'd love to <span className="accent">hear from you.</span></h1>
          <p>Visit us, call us, WhatsApp us, or send a message — we're here to help.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <div className="ic">📍</div>
              <div>
                <h4>Visit our store</h4>
                <p>{SHOP.name}<br/>{SHOP.address.line1}<br/>{SHOP.address.line2}<br/>{SHOP.address.city}</p>
              </div>
            </div>
            <div className="contact-block">
              <div className="ic">📞</div>
              <div>
                <h4>Call us</h4>
                <p><a href={SHOP.phone}>{SHOP.whatsappDisplay}</a><br/>{SHOP.hours}</p>
              </div>
            </div>
            <div className="contact-block">
              <div className="ic">✉️</div>
              <div>
                <h4>Email</h4>
                <p><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p>
              </div>
            </div>
            <div className="contact-block wa">
              <div className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
              </div>
              <div>
                <h4>WhatsApp</h4>
                <p><a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">{SHOP.whatsappDisplay} →</a><br/>Quick orders & queries</p>
              </div>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit}>
            <div className="field">
              <label>Your name</label>
              <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Priya Sharma"/>
            </div>
            <div className="field">
              <label>Email or phone</label>
              <input type="text" required value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="you@email.com or +91..."/>
            </div>
            <div className="field">
              <label>What's this about?</label>
              <select value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })}>
                <option>General enquiry</option>
                <option>Order help</option>
                <option>Bulk / wholesale</option>
                <option>Custom stitching</option>
                <option>Returns & exchange</option>
              </select>
            </div>
            <div className="field">
              <label>Your message</label>
              <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us how we can help..."/>
            </div>
            <button type="submit" className="btn btn-primary btn-block">Send via WhatsApp →</button>
          </form>
        </div>
      </section>
    </>
  )
}
