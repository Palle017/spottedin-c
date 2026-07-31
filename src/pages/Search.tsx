import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import Chip from '../components/Chip'
import FilterBar from '../components/FilterBar'
import ProductCard from '../components/ProductCard'
import { useListings, searchListings } from '../lib/useListings'
import { applyFilters, emptyFilters, type Filters, type Sort } from '../lib/filters'
import './search.css'

const POPULAR_BRANDS = ['Nike', 'Adidas', "Levi's", 'Zara', 'Carhartt', 'H&M']

export default function Search() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const q = searchParams.get('q') ?? ''

  const { listings, loading } = useListings()
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [sort, setSort] = useState<Sort>('newest')

  const searched = useMemo(
    () => (q.trim() ? searchListings(listings, q) : listings),
    [listings, q]
  )
  const results = useMemo(() => applyFilters(searched, filters, sort), [searched, filters, sort])

  function goToBrand(brand: string) {
    navigate(`/search?q=${encodeURIComponent(brand)}`)
  }

  return (
    <div className="search-page">
      <div className="search-page-bar">
        <SearchBar key={q} initialQuery={q} />
      </div>

      <div className="search-page-brands">
        <p className="search-page-brands-label">Popular brands</p>
        <div className="search-page-brands-row">
          {POPULAR_BRANDS.map((brand) => (
            <Chip
              key={brand}
              label={brand}
              selected={q.trim().toLowerCase() === brand.toLowerCase()}
              onClick={() => goToBrand(brand)}
            />
          ))}
        </div>
      </div>

      <div className="search-page-heading">
        {q.trim() ? (
          <p className="search-page-count">
            <strong>{results.length}</strong> results for '{q}'
          </p>
        ) : (
          <h2 className="search-page-browse">Browse all</h2>
        )}
      </div>

      <div className="search-page-filters">
        <FilterBar listings={searched} filters={filters} onChange={setFilters} sort={sort} onSort={setSort} />
      </div>

      {!loading && results.length === 0 ? (
        <div className="search-page-empty">
          <p className="search-page-empty-text">No results for '{q}'</p>
          <button
            type="button"
            className="btn btn-primary search-page-clear-btn"
            onClick={() => navigate('/search')}
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="search-page-grid">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <div className="search-page-skeleton" key={i} />)
            : results.map((listing) => <ProductCard key={listing.id} listing={listing} />)}
        </div>
      )}
    </div>
  )
}
