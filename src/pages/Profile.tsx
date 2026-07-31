import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Menu, Star, BarChart2, SlidersHorizontal, X } from 'lucide-react'
import { user, myListings, mySold, type Listing } from '../data/mock'
import { useListings } from '../lib/useListings'
import { useAppState } from '../lib/appState'
import { applyFilters, emptyFilters, type Sort } from '../lib/filters'
import ProductCard from '../components/ProductCard'
import BottomSheet from '../components/BottomSheet'
import './profile.css'

const TABS = ['Shop', 'Sold', 'Purchases', 'Likes'] as const
type Tab = (typeof TABS)[number]

const SORT_OPTIONS: { value: Sort; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'priceAsc', label: 'Price: low to high' },
  { value: 'priceDesc', label: 'Price: high to low' },
  { value: 'mostLiked', label: 'Most liked' },
]

function formatInr(value: number) {
  return `₹${value.toLocaleString('en-IN')}`
}

function formatOrderDate(placedAt: number) {
  return new Date(placedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState<Tab>('Shop')
  const [showPromo, setShowPromo] = useState(true)
  const [sortOpen, setSortOpen] = useState(false)
  const [sort, setSort] = useState<Sort>('newest')

  const { follows, orders, likedIds } = useAppState()
  const { listings: liveListings } = useListings()

  const knownListings = useMemo(() => {
    const byId = new Map<string, Listing>()
    for (const l of [...liveListings, ...myListings, ...mySold]) byId.set(l.id, l)
    return byId
  }, [liveListings])

  const sortedMyListings = useMemo(
    () => applyFilters(myListings, emptyFilters, sort),
    [sort]
  )

  const likedListings = useMemo(
    () => likedIds.map((id) => knownListings.get(id)).filter((l): l is Listing => !!l),
    [likedIds, knownListings]
  )

  const sortedOrders = useMemo(() => [...orders].sort((a, b) => b.placedAt - a.placedAt), [orders])

  function thumbFor(listingId: string): string {
    return knownListings.get(listingId)?.img ?? `https://picsum.photos/seed/${listingId}/200/200`
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-header-spacer" />
        <h1 className="profile-title">{user.handle}</h1>
        <div className="profile-header-actions pill">
          <button type="button" className="icon-btn" aria-label="Add listing">
            <Plus size={20} />
          </button>
          <button type="button" className="icon-btn" aria-label="Menu">
            <Menu size={20} />
          </button>
        </div>
      </header>

      <nav className="profile-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={'profile-tab' + (activeTab === tab ? ' active' : '')}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="profile-body">
        <div className="profile-summary">
          <div className="profile-avatar">{user.initials}</div>
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-value">0</span>
              <span className="profile-stat-label">followers</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-value">{follows.length}</span>
              <span className="profile-stat-label">following</span>
            </div>
            <div className="profile-stat">
              <Star size={20} />
              <span className="profile-stat-label">no reviews</span>
            </div>
          </div>
        </div>

        <button type="button" className="profile-earnings pill">
          <BarChart2 size={18} />
          <span>Earnings</span>
        </button>

        {showPromo && (
          <div className="profile-promo">
            <button
              type="button"
              className="profile-promo-close"
              aria-label="Dismiss"
              onClick={() => setShowPromo(false)}
            >
              <X size={16} />
            </button>
            <div className="profile-promo-image">
              <img src="https://picsum.photos/seed/spotted-flatlay/400/500" alt="" />
            </div>
            <div className="profile-promo-text">
              <p className="profile-promo-bold">Represent Spotted on Campus</p>
              <p>Become a Spotted Campus Manager</p>
              <p className="profile-promo-bold">Apply today</p>
            </div>
          </div>
        )}

        {activeTab === 'Shop' && (
          <>
            <div className="profile-active-row">
              <div className="profile-active-heading">
                <span className="profile-active-title">Active</span>
                <span className="profile-active-count">({myListings.length} listings)</span>
              </div>
              <button
                type="button"
                className="profile-filter-btn"
                aria-label="Sort listings"
                onClick={() => setSortOpen(true)}
              >
                <SlidersHorizontal size={18} />
              </button>
            </div>

            {myListings.length === 0 ? (
              <div className="profile-empty">
                <ClothesRack />
                <h3 className="profile-empty-title">No active listings</h3>
                <p className="profile-empty-copy">List an item so buyers can discover your shop.</p>
                <Link to="/sell" className="btn btn-primary profile-empty-btn">
                  Start selling
                </Link>
              </div>
            ) : (
              <div className="profile-grid">
                {sortedMyListings.map((listing) => (
                  <ProductCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'Sold' && (
          <div className="profile-grid">
            {mySold.map((listing) => (
              <div className="profile-sold-item" key={listing.id}>
                <ProductCard listing={listing} />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Purchases' &&
          (sortedOrders.length === 0 ? (
            <div className="profile-empty-simple">
              <p className="profile-empty-simple-copy">No purchases yet</p>
              <Link to="/" className="btn btn-primary profile-empty-btn">
                Browse
              </Link>
            </div>
          ) : (
            <div className="profile-orders">
              {sortedOrders.map((order) => (
                <div className="profile-order-row" key={order.id}>
                  <div className="profile-order-thumbs">
                    {order.items.map((item, i) => (
                      <img
                        key={item.listingId + i}
                        className="profile-order-thumb"
                        src={thumbFor(item.listingId)}
                        alt=""
                      />
                    ))}
                  </div>
                  <div className="profile-order-details">
                    <p className="profile-order-date">{formatOrderDate(order.placedAt)}</p>
                    <p className="profile-order-count">
                      {order.items.length} item{order.items.length === 1 ? '' : 's'}
                    </p>
                  </div>
                  <p className="profile-order-total">{formatInr(order.totalInr)}</p>
                </div>
              ))}
            </div>
          ))}

        {activeTab === 'Likes' &&
          (likedListings.length === 0 ? (
            <div className="profile-empty-simple">
              <p className="profile-empty-simple-title">Nothing liked yet</p>
              <p className="profile-empty-simple-copy">Tap the heart on any item to save it here</p>
            </div>
          ) : (
            <div className="profile-grid">
              {likedListings.map((listing) => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
          ))}
      </div>

      <BottomSheet open={sortOpen} onClose={() => setSortOpen(false)} title="Sort by">
        <div className="profile-sort-list">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className="profile-sort-option"
              onClick={() => {
                setSort(opt.value)
                setSortOpen(false)
              }}
            >
              {opt.label}
              {sort === opt.value && <span className="profile-sort-check">✓</span>}
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  )
}

function ClothesRack() {
  return (
    <svg
      className="profile-rack"
      viewBox="0 0 200 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* top rail */}
      <line x1="20" y1="34" x2="180" y2="34" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      {/* legs */}
      <line x1="24" y1="34" x2="24" y2="166" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      <line x1="176" y1="34" x2="176" y2="166" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      {/* feet */}
      <line x1="6" y1="166" x2="42" y2="166" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      <line x1="158" y1="166" x2="194" y2="166" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      {/* corner braces */}
      <line x1="24" y1="52" x2="52" y2="34" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      <line x1="176" y1="52" x2="148" y2="34" stroke="#b6b6ba" strokeWidth="3" strokeLinecap="round" />
      {/* red clip at rail center */}
      <rect x="93" y="29" width="14" height="10" rx="2" fill="var(--accent)" />
      {/* wooden hanger hook */}
      <path
        d="M100 39 L90 50 L100 55"
        stroke="#b8875a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* wooden hanger body */}
      <path
        d="M100 55 L64 94 L136 94 Z"
        stroke="#b8875a"
        strokeWidth="3"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  )
}
