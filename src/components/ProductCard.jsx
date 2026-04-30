import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { generateProductSvg, formatPrice } from '../utils/helpers'

function highlightMatch(text, query) {
  if (!query) return text
  const words = query.split(/\s+/).filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (words.length === 0) return text
  const re = new RegExp(`(${words.join('|')})`, 'gi')
  const parts = text.split(re)
  return parts.map((part, i) =>
    re.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
  )
}

export default function ProductCard({ product, searchQuery = '' }) {
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product.id)
  }

  return (
    <Link to={`/product/${product.id}`} className="product">
      <div className="thumb">
        {product.tag && (
          <span className={`tag ${product.tag === 'NEW' ? 'new' : (product.tag === 'SALE' ? 'sale' : '')}`}>
            {product.tag}
          </span>
        )}
        <div dangerouslySetInnerHTML={{ __html: generateProductSvg(product) }} />
      </div>
      <div className="info">
        <h4>{highlightMatch(product.name, searchQuery)}</h4>
        <div className="meta">{product.cat} · 100% authentic</div>
        <div className="price-row">
          <div className="price">
            {product.original && <del>{formatPrice(product.original)}</del>}
            {formatPrice(product.price)}
          </div>
          <button className="add" onClick={handleAdd} aria-label="Add to cart">+</button>
        </div>
      </div>
    </Link>
  )
}
