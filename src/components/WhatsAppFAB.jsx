import { SHOP } from '../data/products'

export default function WhatsAppFAB() {
  const url = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("Hi Manoj Fashion! I'd like to place an order.")}`
  return (
    <a className="wa-fab" href={url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
      </svg>
    </a>
  )
}
