import { useMemo } from 'react'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import type { Listing } from '../data/mock'
import { useListings } from '../lib/useListings'
import { useAuth } from '../lib/auth'
import './home.css'

const PREFS_KEY = 'spotted_prefs_v1'

type Prefs = { sizes: string[]; brands: string[] }

function readPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return { sizes: [], brands: [] }
    const parsed = JSON.parse(raw)
    const sizes = Array.isArray(parsed?.sizes) ? parsed.sizes.filter((s: unknown) => typeof s === 'string') : []
    const brands = Array.isArray(parsed?.brands) ? parsed.brands.filter((b: unknown) => typeof b === 'string') : []
    return { sizes, brands }
  } catch {
    return { sizes: [], brands: [] }
  }
}

function stripUsPrefix(size: string): string {
  return size.replace(/^US\s+/i, '').trim().toLowerCase()
}

function computePicks(listings: Listing[], prefs: Prefs): Listing[] {
  if (prefs.brands.length === 0) return []

  const prefBrands = prefs.brands.map((b) => b.toLowerCase())
  const prefSizes = prefs.sizes.map(stripUsPrefix)

  const matches = listings.filter((listing) => {
    const brand = listing.brand.toLowerCase()
    return prefBrands.some((pb) => brand.includes(pb))
  })

  const sizeMatches = matches.filter((l) => prefSizes.includes(l.size.toLowerCase()))
  const rest = matches.filter((l) => !prefSizes.includes(l.size.toLowerCase()))

  return [...sizeMatches, ...rest].slice(0, 10)
}

export default function Home() {
  const { listings, loading } = useListings()
  const { isAuthed, profile } = useAuth()

  const prefs = useMemo(() => readPrefs(), [])
  const picks = useMemo(() => computePicks(listings, prefs), [listings, prefs])

  const greetingTitle = isAuthed && profile ? `Hey ${profile.name.split(' ')[0]}!` : 'Fresh finds, zero fees'

  return (
    <div className="home">
      <div className="home-search">
        <SearchBar />
      </div>

      <div className="home-promo">
        <div className="home-promo-polaroid">
          <img
            className="home-promo-photo"
            src="https://picsum.photos/seed/spotted-promo-polaroid/600/450"
            alt=""
          />
          <p className="home-promo-title">Free shipping on your first order</p>
          <p className="home-promo-sub">No minimum spend. Ends Aug 5. T&amp;Cs apply</p>
        </div>
      </div>

      <div className="home-greeting">
        <h2 className="home-greeting-title">{greetingTitle}</h2>
        <p className="home-greeting-sub">Tap into a few items to unlock better picks</p>
      </div>

      {picks.length >= 1 && (
        <div className="home-picks">
          <div className="home-picks-header">
            <h2 className="home-picks-title">Picks for you</h2>
            <p className="home-picks-sub">Based on the brands you love</p>
          </div>
          <div className="home-picks-row">
            {picks.map((listing) => (
              <div className="home-picks-item" key={listing.id}>
                <ProductCard listing={listing} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`home-grid${loading ? '' : ' fade-in'}`}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div className="home-skeleton" key={i} />
            ))
          : listings.map((listing) => <ProductCard key={listing.id} listing={listing} />)}
      </div>
    </div>
  )
}
