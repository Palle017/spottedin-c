import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { listings } from '../data/mock'
import { setPageMeta } from '../lib/seo'
import './samples.css'

const GROUPS = [
  {
    title: 'Wedding guest ready',
    copy: 'Complete sets with every included piece and alteration disclosed.',
    ids: ['sample-banarasi-lehenga-navy', 'sample-sharara-marigold', 'sample-prestitched-saree-teal'],
  },
  {
    title: 'Heritage sarees',
    copy: 'Regional style names are useful for discovery, while provenance stays clearly seller-described.',
    ids: ['sample-kanjeevaram-ruby', 'sample-paithani-purple'],
  },
  {
    title: "Men's occasionwear",
    copy: 'Chest, shoulder, sleeve and garment-length measurements replace vague size labels.',
    ids: ['sample-sherwani-forest', 'sample-ajrak-kurta-indigo'],
  },
  {
    title: 'Everyday India',
    copy: 'Repeatable clothing keeps the closet from feeling wedding-only.',
    ids: ['sample-chikankari-kurta-ivory'],
  },
] as const

export default function Samples() {
  const byId = useMemo(() => new Map(listings.map((listing) => [listing.id, listing])), [])

  useEffect(() => {
    setPageMeta({
      title: 'Sample Indian Clothing Catalog | SPOTTED',
      description: 'Review illustrative SPOTTED listing pages for pre-owned Indian clothing.',
      canonicalPath: '/samples',
      noIndex: true,
    })
  }, [])

  return (
    <main className="samples-page">
      <nav className="samples-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/home">Home</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">Sample closet</span>
      </nav>

      <header className="samples-header">
        <p className="samples-kicker">Catalog study</p>
        <h1>Indian clothing sample closet</h1>
        <p>
          Eight fictional listings built to test fit, condition and provenance disclosures before real sellers add inventory.
        </p>
      </header>

      <aside className="samples-note" aria-labelledby="samples-note-title">
        <h2 id="samples-note-title">What these pages test</h2>
        <ul>
          <li>Exact garment measurements instead of S, M or L alone</li>
          <li>Every included piece, alteration and known flaw</li>
          <li>U.S. ship-from location and realistic resale pricing</li>
          <li>Clear separation between verified facts and seller-described textile claims</li>
        </ul>
        <p>Original concept photography; fictional sellers and products. Nothing on this page is for sale.</p>
      </aside>

      {GROUPS.map((group) => {
        const groupListings = group.ids.map((id) => byId.get(id)).filter((listing) => listing !== undefined)

        return (
          <section className="samples-section" key={group.title} aria-labelledby={`samples-${group.ids[0]}`}>
            <div className="samples-section-heading">
              <h2 id={`samples-${group.ids[0]}`}>{group.title}</h2>
              <p>{group.copy}</p>
            </div>
            <div className="samples-grid">
              {groupListings.map((listing) => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
          </section>
        )
      })}
    </main>
  )
}
