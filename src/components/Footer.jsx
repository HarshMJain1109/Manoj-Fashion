import { Link } from 'react-router-dom'
import { SHOP } from '../data/products'

export default function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div className="foot brand-block">
          <div className="brand"><span className="dot"></span> Manoj Fashion</div>
          <p>Comfort meets couture. Crafted with love in India. Premium churidars and nighties at honest, family-friendly prices.</p>
          <div className="socials">
            <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
            </a>
          </div>
        </div>
        <div className="foot">
          <h4>Shop</h4>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?cat=Churidar">Churidars</Link>
          <Link to="/shop?cat=Nighty">Nighties</Link>
          <Link to="/shop?cat=Combo">Combos</Link>
        </div>
        <div className="foot">
          <h4>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          <a href={SHOP.phone}>Call Us</a>
        </div>
        <div className="foot">
          <h4>Company</h4>
          <Link to="/about">Our Story</Link>
          <Link to="/account">My Account</Link>
        </div>
      </div>
      <div className="foot-bot">
        <span>© 2026 Manoj Fashion. All rights reserved.</span>
        <span>Made with ♥ in Bangalore</span>
      </div>
    </footer>
  )
}
