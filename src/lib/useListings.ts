import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { listings as mockListings, type Listing } from '../data/mock'

const STORAGE_BASE = 'https://masdygvcssrtwseopfmj.supabase.co/storage/v1/object/public/listing-images/'

type ListingRow = {
  id: string
  title: string
  size: string | null
  price_inr: number
  likes: number
  image_path: string | null
  created_at: string
}

function resolveImage(row: ListingRow): string {
  if (row.image_path) {
    if (/^https?:\/\//i.test(row.image_path)) return row.image_path
    return `${STORAGE_BASE}${row.image_path}`
  }
  return `https://picsum.photos/seed/${row.id}/600/600`
}

function mapRow(row: ListingRow): Listing {
  return {
    id: row.id,
    brand: row.title,
    size: row.size ?? '',
    price: row.price_inr,
    likes: row.likes,
    img: resolveImage(row),
  }
}

export function useListings(): { listings: Listing[]; loading: boolean; source: 'live' | 'mock' } {
  const [listings, setListings] = useState<Listing[]>(mockListings)
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<'live' | 'mock'>('mock')

  useEffect(() => {
    let cancelled = false

    async function load() {
      const { data, error } = await supabase
        .from('listings')
        .select('id,title,size,price_inr,likes,image_path,created_at')
        .eq('status', 'live')
        .order('created_at', { ascending: false })
        .limit(40)

      if (cancelled) return

      if (error || !data || data.length === 0) {
        setListings(mockListings)
        setSource('mock')
        setLoading(false)
        return
      }

      setListings((data as ListingRow[]).map(mapRow))
      setSource('live')
      setLoading(false)
    }

    load().catch(() => {
      if (cancelled) return
      setListings(mockListings)
      setSource('mock')
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [])

  return { listings, loading, source }
}
