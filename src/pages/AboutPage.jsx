import { Link } from 'react-router-dom'
import { REVIEWS } from '../data/products'

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb"><Link to="/">Home</Link> / <strong>Our Story</strong></div>
          <span className="label">Our Story</span>
          <h1>Threads of <span className="accent">tradition,</span><br/>stitched with care.</h1>
        </div>
      </section>

      {/* Brand Story (full version) */}
      <section className="section story">
        <div className="story-grid">
          <div>
            <span className="label" style={{ color: 'var(--saffron)' }}>Since day one</span>
            <h2>15 years of <span className="accent">honest fashion.</span></h2>
            <p>Manoj Fashion began as a small family-run shop on Avenue Road, Bangalore — with a simple belief: every woman deserves clothing that feels as good as it looks.</p>
            <p>Over the years, we've grown from a humble corner store into a trusted name for traditional Indian wear. But our values haven't changed — quality fabric, honest prices, and personal service for every customer.</p>
            <p>We work directly with skilled tailors and trusted fabric mills — bringing you breathable cottons, soft silks, and timeless designs at family-friendly prices.</p>
            <div className="story-numbers">
              <div><strong>15+</strong><span>Years of trust</span></div>
              <div><strong>50+</strong><span>Skilled artisans</span></div>
              <div><strong>10K+</strong><span>Happy customers</span></div>
              <div><strong>500+</strong><span>Unique designs</span></div>
            </div>
          </div>
          <div className="story-visual">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <g fill="none" stroke="#fff8ec" strokeWidth="1.5">
                <circle cx="100" cy="100" r="80"/>
                <circle cx="100" cy="100" r="60"/>
                <circle cx="100" cy="100" r="40"/>
                <path d="M100 20 L100 180 M20 100 L180 100" opacity="0.4"/>
              </g>
              <text x="100" y="108" textAnchor="middle" fill="#fff8ec" fontFamily="Fraunces" fontSize="38" fontWeight="900" fontStyle="italic">M</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="section-head">
          <span className="label">What we stand for</span>
          <h2>Our <span className="accent">values.</span></h2>
        </div>
        <div className="how-grid">
          <div className="how-card">
            <div className="num" style={{ fontSize: '2.8rem' }}>♥</div>
            <h4>Crafted with love</h4>
            <p>Every piece is selected with care, ensuring quality you can feel and trust.</p>
          </div>
          <div className="how-card">
            <div className="num" style={{ fontSize: '2.8rem' }}>✦</div>
            <h4>Honest pricing</h4>
            <p>No middlemen, no markup. Direct from artisans means fair prices for everyone.</p>
          </div>
          <div className="how-card">
            <div className="num" style={{ fontSize: '2.8rem' }}>🇮🇳</div>
            <h4>Made in India</h4>
            <p>Supporting local tailors, mills, and the rich textile heritage of our country.</p>
          </div>
          <div className="how-card">
            <div className="num" style={{ fontSize: '2.8rem' }}>★</div>
            <h4>Built on trust</h4>
            <p>15 years of relationships with customers who keep coming back. That's our success.</p>
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="section reviews-section">
        <div className="section-head">
          <span className="label">Customer Love</span>
          <h2>Real reviews from <span className="accent">real customers.</span></h2>
        </div>
        <div className="reviews-grid">
          {REVIEWS.map(r => (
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

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center', background: 'var(--paper-warm)' }}>
        <h2>Ready to <span className="accent" style={{ fontStyle: 'italic', color: 'var(--rose-deep)' }}>shop with us?</span></h2>
        <p style={{ color: 'var(--ink-soft)', marginTop: 16, marginBottom: 32 }}>Visit us in Bangalore or order online with COD across India.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/shop" className="btn btn-primary">Browse Collection →</Link>
          <Link to="/contact" className="btn btn-secondary">Visit Us</Link>
        </div>
      </section>
    </>
  )
}
