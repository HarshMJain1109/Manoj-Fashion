import { Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, REVIEWS, SHOP } from '../data/products'
import { openWhatsApp } from '../utils/helpers'

export default function HomePage() {
  const navigate = useNavigate()
  // Featured: first 8 products (mix of all categories)
  const featuredProducts = PRODUCTS.slice(0, 8)

  const goToCategory = (cat) => {
    navigate(`/shop?cat=${cat}`)
  }

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">✦ Established with love · Bangalore</span>
            <h1>Drape yourself in <span className="accent">comfort & couture.</span></h1>
            <p className="lead">From breezy nighties for restful nights to elegant churidars for special days — Manoj Fashion brings you handpicked pieces designed for the modern Indian woman. Cash on Delivery available all over India.</p>
            <div className="hero-cta">
              <Link to="/shop" className="btn btn-primary">Shop Collection →</Link>
              <button className="btn btn-wa" onClick={() => openWhatsApp("Hi Manoj Fashion! I'd like to see your latest designs.")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
                Order on WhatsApp
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat"><strong>500+</strong><span>Designs</span></div>
              <div className="stat"><strong>10K+</strong><span>Happy Customers</span></div>
              <div className="stat"><strong>4.9★</strong><span>Customer Rating</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card c1">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d63384"/><stop offset="1" stopColor="#a8195e"/></linearGradient>
                  <pattern id="p1" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.5" fill="#fff8ec" opacity="0.3"/></pattern>
                </defs>
                <rect width="400" height="500" fill="url(#g1)"/>
                <rect width="400" height="500" fill="url(#p1)"/>
                <path d="M200 80 Q170 90 170 110 L160 180 Q140 200 140 240 L150 380 Q150 440 200 460 Q250 440 250 380 L260 240 Q260 200 240 180 L230 110 Q230 90 200 80 Z" fill="#fff8ec" opacity="0.95"/>
                <circle cx="200" cy="120" r="6" fill="#d4a017"/>
              </svg>
            </div>
            <div className="hero-card c2">
              <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7a1a"/><stop offset="1" stopColor="#d4a017"/></linearGradient></defs>
                <rect width="400" height="400" fill="url(#g2)"/>
                <path d="M200 60 Q175 70 165 95 L130 130 L120 380 L280 380 L270 130 L235 95 Q225 70 200 60 Z" fill="#fff8ec" opacity="0.95"/>
              </svg>
            </div>
            <div className="hero-card c3">Crafted<br/>in India 🇮🇳</div>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="strip">
        <div className="strip-track">
          <span>Premium Fabrics</span><span>Handpicked Designs</span><span>Pan India Delivery</span><span>Cash on Delivery</span><span>Easy Returns</span>
          <span>Premium Fabrics</span><span>Handpicked Designs</span><span>Pan India Delivery</span><span>Cash on Delivery</span><span>Easy Returns</span>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section">
        <div className="section-head">
          <span className="label">Shop by Category</span>
          <h2>Find your <span className="accent">perfect fit.</span></h2>
          <p>Whether you're getting ready for a wedding or winding down for the night, we've got you covered.</p>
        </div>
        <div className="cats">
          <button className="cat-card" onClick={() => goToCategory('Churidar')}>
            <div className="cat-bg" style={{ background: 'linear-gradient(135deg, #d63384, #5b1f4d)' }}></div>
            <div className="cat-overlay"></div>
            <div className="cat-text"><h3>Churidars</h3><span>Festive · Daily · Designer →</span></div>
          </button>
          <button className="cat-card" onClick={() => goToCategory('Nighty')}>
            <div className="cat-bg" style={{ background: 'linear-gradient(135deg, #ff7a1a, #d4a017)' }}></div>
            <div className="cat-overlay"></div>
            <div className="cat-text"><h3>Nighties</h3><span>Cotton · Silk · Maxi →</span></div>
          </button>
          <button className="cat-card" onClick={() => goToCategory('Combo')}>
            <div className="cat-bg" style={{ background: 'linear-gradient(135deg, #0d6e5c, #1a0f0a)' }}></div>
            <div className="cat-overlay"></div>
            <div className="cat-text"><h3>Combos & Sets</h3><span>Save more on bundles →</span></div>
          </button>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-head">
          <span className="label">Bestsellers</span>
          <h2>Shop our <span className="accent">favourites.</span></h2>
          <p>Handpicked pieces that customers love most. Loved by 10,000+ women across India.</p>
        </div>
        <div className="products">
          {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 50 }}>
          <Link to="/shop" className="btn btn-primary">View All Products →</Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-it-works">
        <div className="section-head">
          <span className="label">How it works</span>
          <h2>Ordering is <span className="accent">simple.</span></h2>
        </div>
        <div className="how-grid">
          <div className="how-card"><div className="num">01</div><h4>Browse & Add</h4><p>Pick your favourite churidars or nighties.</p></div>
          <div className="how-card"><div className="num">02</div><h4>Choose Method</h4><p>Cash on Delivery or quick WhatsApp order.</p></div>
          <div className="how-card"><div className="num">03</div><h4>We Confirm</h4><p>We'll call you within a few hours.</p></div>
          <div className="how-card"><div className="num">04</div><h4>Doorstep Delivery</h4><p>Pay cash on delivery. 7-day returns.</p></div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section reviews-section">
        <div className="section-head">
          <span className="label">Customer Love</span>
          <h2>What our <span className="accent">customers say.</span></h2>
        </div>
        <div className="reviews-grid">
          {REVIEWS.slice(0, 3).map(r => (
            <div key={r.id} className="review">
              <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
              <p className="quote">"{r.review}"</p>
              <div className="author">
                <div className="avatar">{r.name.charAt(0)}</div>
                <div>
                  <div className="name">{r.name}</div>
                  <div className="where">{r.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
