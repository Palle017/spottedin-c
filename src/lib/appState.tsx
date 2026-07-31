import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { listings as mockListings, myListings, mySold, type Listing } from '../data/mock'
import { sellerForListing } from '../data/sellers'

const STORAGE_KEY = 'spotted_state_v1'

export type BagItem = { listingId: string; addedAt: number }
export type OrderItem = { listingId: string; priceInr: number }
export type Order = { id: string; items: OrderItem[]; totalInr: number; placedAt: number }
export type ThreadMessage = { from: 'me' | 'them'; text: string; at: number }
export type Offer = { listingId: string; amountInr: number; at: number }

export type AppState = {
  likedIds: string[]
  bag: BagItem[]
  follows: string[]
  orders: Order[]
  threads: Record<string, ThreadMessage[]>
  offers: Offer[]
}

export type AppStateContextValue = AppState & {
  bagCount: number
  toggleLike: (id: string) => void
  isLiked: (id: string) => boolean
  likeCountFor: (listing: Listing) => number
  addToBag: (id: string) => void
  removeFromBag: (id: string) => void
  follow: (handle: string) => void
  unfollow: (handle: string) => void
  isFollowing: (handle: string) => boolean
  placeOrder: (items: OrderItem[]) => Order
  sendMessage: (handle: string, text: string) => void
  makeOffer: (listingId: string, amountInr: number) => void
}

const EMPTY_STATE: AppState = {
  likedIds: [],
  bag: [],
  follows: [],
  orders: [],
  threads: {},
  offers: [],
}

// Cycle: 1st them-reply in a thread, 2nd, then 3rd+ repeats the last entry.
const CANNED_REPLIES = [
  "Hi! Yes, it's still available 😊",
  'Ships in 2–3 days anywhere in India.',
  'Sounds good — feel free to make an offer!',
]

const LOCAL_LISTINGS: Listing[] = [...mockListings, ...myListings, ...mySold]

function titleForListing(listingId: string): string {
  return LOCAL_LISTINGS.find((l) => l.id === listingId)?.brand ?? 'this item'
}

function randomAlphaNum(len: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let out = ''
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      likedIds: parsed.likedIds ?? [],
      bag: parsed.bag ?? [],
      follows: parsed.follows ?? [],
      orders: parsed.orders ?? [],
      threads: parsed.threads ?? {},
      offers: parsed.offers ?? [],
    }
  } catch {
    return { ...EMPTY_STATE }
  }
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadInitialState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function toggleLike(id: string) {
    setState((prev) => ({
      ...prev,
      likedIds: prev.likedIds.includes(id)
        ? prev.likedIds.filter((x) => x !== id)
        : [...prev.likedIds, id],
    }))
  }

  function isLiked(id: string) {
    return state.likedIds.includes(id)
  }

  function likeCountFor(listing: Listing) {
    return listing.likes + (isLiked(listing.id) ? 1 : 0)
  }

  function addToBag(id: string) {
    setState((prev) =>
      prev.bag.some((b) => b.listingId === id)
        ? prev
        : { ...prev, bag: [...prev.bag, { listingId: id, addedAt: Date.now() }] }
    )
  }

  function removeFromBag(id: string) {
    setState((prev) => ({ ...prev, bag: prev.bag.filter((b) => b.listingId !== id) }))
  }

  function follow(handle: string) {
    setState((prev) => (prev.follows.includes(handle) ? prev : { ...prev, follows: [...prev.follows, handle] }))
  }

  function unfollow(handle: string) {
    setState((prev) => ({ ...prev, follows: prev.follows.filter((h) => h !== handle) }))
  }

  function isFollowing(handle: string) {
    return state.follows.includes(handle)
  }

  function placeOrder(items: OrderItem[]): Order {
    const order: Order = {
      id: 'SP-' + randomAlphaNum(6),
      items,
      totalInr: items.reduce((sum, i) => sum + i.priceInr, 0),
      placedAt: Date.now(),
    }
    setState((prev) => ({ ...prev, orders: [...prev.orders, order], bag: [] }))
    return order
  }

  function sendMessage(handle: string, text: string) {
    setState((prev) => ({
      ...prev,
      threads: {
        ...prev.threads,
        [handle]: [...(prev.threads[handle] ?? []), { from: 'me', text, at: Date.now() }],
      },
    }))

    setTimeout(() => {
      setState((prev) => {
        const thread = prev.threads[handle] ?? []
        const themCount = thread.filter((m) => m.from === 'them').length
        const reply = CANNED_REPLIES[Math.min(themCount, CANNED_REPLIES.length - 1)]
        return {
          ...prev,
          threads: {
            ...prev.threads,
            [handle]: [...thread, { from: 'them', text: reply, at: Date.now() }],
          },
        }
      })
    }, 1200)
  }

  function makeOffer(listingId: string, amountInr: number) {
    setState((prev) => ({
      ...prev,
      offers: [...prev.offers, { listingId, amountInr, at: Date.now() }],
    }))
    const handle = sellerForListing(listingId).handle
    const title = titleForListing(listingId)
    sendMessage(handle, `Offered ₹${amountInr.toLocaleString('en-IN')} for ${title}`)
  }

  const value: AppStateContextValue = {
    ...state,
    bagCount: state.bag.length,
    toggleLike,
    isLiked,
    likeCountFor,
    addToBag,
    removeFromBag,
    follow,
    unfollow,
    isFollowing,
    placeOrder,
    sendMessage,
    makeOffer,
  }

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}
