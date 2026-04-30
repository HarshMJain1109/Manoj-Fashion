import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, CATEGORIES, PRICE_BUCKETS, SORT_OPTIONS } from '../data/products'
import { applySort } from '../utils/helpers'

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Read URL params for category (so footer/category links can deep-link)
  const initialCat = searchParams.get('cat') || 'All'

  const [activeCategory, setActiveCategory] = useState(initialCat)
  const [activePriceBucket, setActivePriceBucket] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [sortBy, setSortBy] = useState('recommended')

  // Sync URL param when category changes (so the URL reflects state)
  useEffect(() => {
    if (activeCategory === 'All') {
      searchParams.delete('cat')
      setSearchParams(searchParams, { replace: true })
    } else {
      searchParams.set('cat', activeCategory)
      setSearchParams(searchParams, { replace: true })
    }
  }, [activeCategory]) // eslint-disable-line

  // Listen to URL category changes (when user clicks a category link)
  useEffect(() => {
    const cat = searchParams.get('cat') || 'All'
    if (cat !== activeCategory) setActiveCategory(cat)
  }, [searchParams]) // eslint-disable-line

  // Debounced search (typing should not trigger every keystroke)
  useEffect(() => {
    const t = setTimeout(() => setSearchQuery(searchInput), 150)
    return () => clearTimeout(t)
  }, [searchInput])

  // Filter & sort using useMemo (so we don't recalc unless deps change)
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.slice()

    // Category filter
    if (activeCategory !== 'All') list = list.filter(p => p.cat === activeCategory)

    // Price filter
    const bucket = PRICE_BUCKETS.find(b => b.id === activePriceBucket)
    if (bucket && bucket.id !== 'All') {
      list = list.filter(p => p.price >= bucket.min && p.price <= bucket.max)
    }

    // Search filter (matches name, category, description, and tag)
    const q = searchQuery.trim().toLowerCase()
    if (q) {
      const words = q.split(/\s+/).filter(Boolean)
      list = list.filter(p => {
        const haystack = `${p.name} ${p.cat} ${p.desc || ''} ${p.tag || ''}`.toLowerCase()
        return words.every(w => haystack.includes(w))
      })
    }

    // Sort
    return applySort(list, sortBy)
  }, [activeCategory, activePriceBucket, searchQuery, sortBy])

  // Count products that would match in each price bucket (for the live counts on chips)
  const bucketCounts = useMemo(() => {
    const counts = {}
    let base = PRODUCTS.slice()
    if (activeCategory !== 'All') base = base.filter(p => p.cat === activeCategory)
    const q = searchQuery.trim().toLowerCase()
    if (q) {
      const words = q.split(/\s+/).filter(Boolean)
      base = base.filter(p => {
        const haystack = `${p.name} ${p.cat} ${p.desc || ''} ${p.tag || ''}`.toLowerCase()
        return words.every(w => haystack.includes(w))
      })
    }
    for (const b of PRICE_BUCKETS) {
      counts[b.id] = b.id === 'All' ? base.length : base.filter(p => p.price >= b.min && p.price <= b.max).length
    }
    return counts
  }, [activeCategory, searchQuery])

  const filtersActive = activeCategory !== 'All' || activePriceBucket !== 'All' || searchQuery
  const activeBucket = PRICE_BUCKETS.find(b => b.id === activePriceBucket)

  const resetAll = () => {
    setActiveCategory('All')
    setActivePriceBucket('All')
    setSearchInput('')
    setSearchQuery('')
    setSortBy('recommended')
  }

  const clearSearch = () => {
    setSearchInput('')
    setSearchQuery('')
  }

  return (
    <>
      {/* Page header */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">Home / <strong>Shop</strong></div>
          <span className="label">Shop the collection</span>
          <h1>All <span className="accent">products.</span></h1>
          <p>Loved by 10,000+ women across India. New designs added every week.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        {/* Search bar */}
        <div className="search-wrap">
          <div className={`search-box ${searchInput ? 'has-text' : ''}`}>
            <div className="search-ic">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <input
              type="text"
              placeholder="Search churidars, nighties, colors, occasions..."
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              autoComplete="off"
            />
            <button className="clear-btn" onClick={clearSearch} aria-label="Clear search">✕</button>
            <button className="search-submit" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
          </div>
        </div>

        {/* Active filters info */}
        {filtersActive && (
          <div className="search-result-info">
            Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'result' : 'results'} for{' '}
            {searchQuery && <span className="highlight">"{searchQuery}"</span>}
            {activeCategory !== 'All' && <> · <strong>{activeCategory}s</strong></>}
            {activePriceBucket !== 'All' && <> · <strong>{activeBucket.label}</strong></>}
          </div>
        )}

        {/* Filter rows */}
        <div className="filter-rows">
          <div className="filter-row">
            <span className="filter-label">Category</span>
            <div className="filter-chips">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  className={`chip ${activeCategory === c ? 'active' : ''}`}
                  onClick={() => setActiveCategory(c)}
                >{c === 'All' ? 'All Products' : c + 's'}</button>
              ))}
            </div>
          </div>
          <div className="filter-row">
            <span className="filter-label">Price</span>
            <div className="filter-chips">
              {PRICE_BUCKETS.map(b => {
                const count = bucketCounts[b.id]
                const disabled = count === 0 && b.id !== 'All' && activePriceBucket !== b.id
                return (
                  <button
                    key={b.id}
                    className={`chip ${activePriceBucket === b.id ? 'active' : ''}`}
                    onClick={() => setActivePriceBucket(b.id)}
                    style={disabled ? { opacity: 0.4 } : {}}
                  >
                    {b.label}{b.id !== 'All' && <span style={{ opacity: 0.6, fontWeight: 400, marginLeft: 4 }}>({count})</span>}
                  </button>
                )
              })}
            </div>
            {filtersActive && (
              <button className="reset-filters-btn" onClick={resetAll}>✕ Clear all filters</button>
            )}
          </div>
        </div>

        {/* Sort row */}
        <div className="sort-row">
          <div className="product-count">
            {filteredProducts.length > 0 && (
              <>Showing <strong>{filteredProducts.length}</strong> of <strong>{PRODUCTS.length}</strong> products</>
            )}
          </div>
          <div className="sort-control">
            <label htmlFor="sortSelect">Sort by</label>
            <div className="sort-select-wrap">
              <select id="sortSelect" className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Products grid or empty state */}
        {filteredProducts.length === 0 ? (
          <div className="no-results">
            <div className="nr-icon">🔍</div>
            <h4>No products match your filters</h4>
            <p>Try adjusting the category, price range, or search terms.</p>
            <button className="btn btn-primary" onClick={resetAll}>Clear All Filters</button>
          </div>
        ) : (
          <div className="products">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} searchQuery={searchQuery} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
