import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import { generateProductSvg, formatPrice, inquireProductOnWhatsApp } from '../utils/helpers'
import ProductCard from '../components/ProductCard'

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, setIsDrawerOpen } = useCart()
  const [selectedSize, setSelectedSize] = useState('M')

  const product = PRODUCTS.find(p => String(p.id) === String(id))

  if (!product) {
    return (
      <div className="page-hero">
        <div className="page-hero-inner">
          <h1>Product not found</h1>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Shop →</Link>
        </div>
      </div>
    )
  }

  // Recommend related products from same category
  const related = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4)

  const discount = product.original ? Math.round(((product.original - product.price) / product.original) * 100) : 0

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize)
    setIsDrawerOpen(true)
  }

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize)
    navigate('/checkout')
  }

  return (
    <>
      <div className="pd-page">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?cat=${product.cat}`}>{product.cat}s</Link> / <strong>{product.name}</strong>
        </div>

        <div className="pd-grid" style={{ marginTop: 24 }}>
          <div className="pd-img-large">
            <div dangerouslySetInnerHTML={{ __html: generateProductSvg(product) }} />
          </div>

          <div>
            <div className="pd-cat">
              {product.cat}{product.tag && <> · {product.tag}</>}
            </div>
            <h1 className="pd-title">{product.name}</h1>
            <div style={{ color: 'var(--gold)', fontSize: '1rem', marginBottom: 8 }}>
              ★★★★★ <span style={{ color: 'var(--ink-soft)', marginLeft: 6, fontSize: '0.85rem' }}>4.9 (200+ reviews)</span>
            </div>
            <div className="pd-price">
              {product.original && <del>{formatPrice(product.original)}</del>}
              {formatPrice(product.price)}
              {discount > 0 && <span className="pd-discount">{discount}% OFF</span>}
            </div>
            <p className="pd-desc">{product.desc}</p>

            <span className="size-label">Select size</span>
            <div className="size-options">
              {SIZES.map(s => (
                <button
                  key={s}
                  className={selectedSize === s ? 'active' : ''}
                  onClick={() => setSelectedSize(s)}
                >{s}</button>
              ))}
            </div>

            <div className="pd-features">
              <div className="pd-feature">
                <div className="ic">🚚</div>
                <div><strong>Free Shipping</strong><br/><span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Pan-India delivery</span></div>
              </div>
              <div className="pd-feature">
                <div className="ic">💵</div>
                <div><strong>Cash on Delivery</strong><br/><span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Pay at doorstep</span></div>
              </div>
              <div className="pd-feature">
                <div className="ic">↩️</div>
                <div><strong>7-Day Returns</strong><br/><span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Easy exchanges</span></div>
              </div>
              <div className="pd-feature">
                <div className="ic">🇮🇳</div>
                <div><strong>Made in India</strong><br/><span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Hand-crafted</span></div>
              </div>
            </div>

            <div className="pd-actions">
              <button className="btn btn-primary" onClick={handleAddToCart}>
                🛍️ Add to Bag
              </button>
              <button className="btn btn-secondary" onClick={handleBuyNow}>
                Buy Now →
              </button>
              <button className="btn btn-wa" onClick={() => inquireProductOnWhatsApp(product, selectedSize)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="section reviews-section">
          <div className="section-head">
            <span className="label">You may also like</span>
            <h2>More <span className="accent">{product.cat.toLowerCase()}s.</span></h2>
          </div>
          <div className="products">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </>
  )
}
