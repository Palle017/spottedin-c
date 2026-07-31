import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Star } from 'lucide-react'
import { sellers, sellerForListing } from '../data/sellers'
import { myListings } from '../data/mock'
import { useAppState } from '../lib/appState'
import { useListings } from '../lib/useListings'
import { applyFilters, emptyFilters, type Filters, type Sort } from '../lib/filters'
import FilterBar from '../components/FilterBar'
import ProductCard from '../components/ProductCard'
import './shop.css'

const TABS = ['Shop', 'Likes'] as const
type Tab = (typeof TABS)[number]

export default function Shop() {
  const { handle = '' } = useParams<{ handle: string }>()
  const { follow, unfollow, isFollowing } = useAppState()
  const { listings: liveListings } = useListings()
  const [activeTab, setActiveTab] = useState<Tab>('Shop')
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [sort, setSort] = useState<Sort>('newest')

  const seller = sellers.find((s) => s.handle === handle)

  if (!seller) {
    return (
      <div className="shop-not-found">
        <p className="shop-not-found-title">Shop not found</p>
        <Link to="/" className="btn btn-primary">
          Back
        </Link>
      </div>
    )
  }

  const following = isFollowing(handle)
  const followerCount = seller.followers + (following ? 1 : 0)

  const sellerListings =
    handle === 'manasa' ? myListings : liveListings.filter((l) => sellerForListing(l.id).handle === handle)

  const filteredListings = applyFilters(sellerListings, filters, sort)

  return (
    <div className="shop-page">
      <header className="shop-header">
        <img className="shop-avatar" src={seller.avatar} alt={seller.name} />
        <h1 className="shop-handle">@{seller.handle}</h1>

        <div className="shop-rating-row">
          <div className="shop-stars">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={14}
                fill={i <= Math.round(seller.rating) ? 'var(--text)' : 'none'}
                color="var(--text)"
              />
            ))}
          </div>
          <span className="shop-review-count">{seller.reviewCount} reviews</span>
        </div>

        <p className="shop-sold">{seller.sold} sold · Active today</p>

        <div className="shop-follow-row">
          <span className="shop-follow-stat">{followerCount} followers</span>
          <span className="shop-follow-stat">{seller.following} following</span>
          <button
            type="button"
            className={'shop-follow-btn' + (following ? ' shop-follow-btn-outline' : ' shop-follow-btn-solid')}
            onClick={() => (following ? unfollow(handle) : follow(handle))}
          >
            {following ? 'Following' : 'Follow'}
          </button>
        </div>

        <p className="shop-name">{seller.name}</p>
        <p className="shop-bio">{seller.bio}</p>

        <Link to={`/inbox/t/${handle}`} className="shop-message-btn">
          New message
        </Link>
      </header>

      <nav className="shop-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={'shop-tab' + (activeTab === tab ? ' active' : '')}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === 'Shop' ? (
        <div className="shop-body">
          <FilterBar
            listings={sellerListings}
            filters={filters}
            onChange={setFilters}
            sort={sort}
            onSort={setSort}
          />
          <div className="shop-grid">
            {filteredListings.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      ) : (
        <div className="shop-likes-empty">
          <p>Nothing to see here yet</p>
        </div>
      )}
    </div>
  )
}
