import { SHOP } from '../data/products'

// Generate a stylized SVG illustration for a product (used until real photos added)
export function generateProductSvg(product) {
  const [c1, c2] = product.colors || ['#d63384', '#fff8ec']
  const isNighty = product.cat === 'Nighty'
  const isCombo = product.cat === 'Combo'

  if (isCombo) {
    return `
      <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="cg${product.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
        <rect width="400" height="500" fill="url(#cg${product.id})"/>
        <g opacity="0.95">
          <path d="M120 100 Q105 110 100 130 L80 170 L75 380 L165 380 L160 170 L140 130 Q135 110 120 100 Z" fill="#fff8ec"/>
          <path d="M280 100 Q265 110 260 130 L240 170 L235 380 L325 380 L320 170 L300 130 Q295 110 280 100 Z" fill="#fff8ec"/>
        </g>
      </svg>`
  }

  if (isNighty) {
    return `
      <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="ng${product.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
        <rect width="400" height="500" fill="url(#ng${product.id})"/>
        <path d="M200 70 Q175 80 165 105 L130 140 L115 460 L285 460 L270 140 L235 105 Q225 80 200 70 Z" fill="#fff8ec" opacity="0.95"/>
        <g fill="${c1}" opacity="0.55"><circle cx="160" cy="190" r="7"/><circle cx="245" cy="210" r="7"/><circle cx="180" cy="270" r="7"/></g>
      </svg>`
  }

  // Default: Churidar
  return `
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="cg${product.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
      <rect width="400" height="500" fill="url(#cg${product.id})"/>
      <path d="M200 80 Q170 90 170 110 L160 180 Q140 200 140 240 L150 380 Q150 440 200 460 Q250 440 250 380 L260 240 Q260 200 240 180 L230 110 Q230 90 200 80 Z" fill="#fff8ec" opacity="0.95"/>
      <circle cx="200" cy="120" r="6" fill="${c2}"/>
    </svg>`
}

// Generate a unique order ID
export function generateOrderId() {
  return 'MF' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 10)
}

// Format currency in Indian format
export function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN')
}

// Open WhatsApp with prefilled order message
export function sendOrderToWhatsApp(order) {
  const c = order.customer
  const lines = order.items.map(i => `• ${i.name} (Size: ${i.size}) × ${i.qty} = ₹${i.price * i.qty}`).join('%0A')
  let msg = `*🛍️ NEW ORDER — ${order.orderId}*%0A%0A`
  msg += `*Items:*%0A${lines}%0A%0A*Total: ₹${order.total}* (Free shipping)%0A%0A`
  msg += `*Customer Details:*%0A`
  msg += `Name: ${c.name}%0APhone: ${c.phone}%0A`
  if (c.email) msg += `Email: ${c.email}%0A`
  if (c.address) msg += `%0A*Delivery Address:*%0A${c.address}%0A${c.city}, ${c.state} - ${c.pincode}%0A`
  if (c.notes) msg += `%0A*Notes:* ${c.notes}%0A`
  msg += `%0APlease confirm this order. Thank you!`
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${msg}`, '_blank')
}

// Open WhatsApp for a single product enquiry
export function inquireProductOnWhatsApp(product, size) {
  const msg = `Hi *${SHOP.name}*! I'd like to order:%0A%0A*${product.name}*%0APrice: ₹${product.price}%0ASize: ${size}%0A%0APlease let me know how to proceed.`
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${msg}`, '_blank')
}

// Open WhatsApp with general message
export function openWhatsApp(text = "Hi Manoj Fashion! I'd like to place an order.") {
  const encoded = encodeURIComponent(text)
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encoded}`, '_blank')
}

// Sort products by mode
export function applySort(list, mode) {
  const arr = [...list]
  switch (mode) {
    case 'price-asc':  arr.sort((a, b) => a.price - b.price); break
    case 'price-desc': arr.sort((a, b) => b.price - a.price); break
    case 'discount':
      arr.sort((a, b) => {
        const da = a.original ? (a.original - a.price) : -1
        const db = b.original ? (b.original - b.price) : -1
        return db - da
      })
      break
    case 'name-asc':   arr.sort((a, b) => a.name.localeCompare(b.name)); break
    default: break
  }
  return arr
}
