import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { useAppState, type Offer, type Order } from '../lib/appState'
import { useAuth } from '../lib/auth'
import type { Listing } from '../data/mock'
import BottomSheet from './BottomSheet'
import './OfferCheckout.css'

const SHIPPING_INR = 49

type OfferCheckoutProps = {
  offer: Offer
  listing: Listing
  open: boolean
  onClose: () => void
}

export default function OfferCheckout({ offer, listing, open, onClose }: OfferCheckoutProps) {
  const navigate = useNavigate()
  const { placeOrder, sendMessage } = useAppState()
  const { profile } = useAuth()
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null)
  const amount = offer.amountInr.toLocaleString('en-IN')
  // Displayed Total is item price + shipping, matching Bag.tsx's checkout sheet
  // convention — only the persisted Order.totalInr (via placeOrder) is item-price-only.
  const displayTotal = (offer.amountInr + SHIPPING_INR).toLocaleString('en-IN')

  function handlePlaceOrder() {
    const order = placeOrder(
      [{ listingId: listing.id, priceInr: offer.amountInr }],
      { [listing.id]: { title: listing.brand, img: listing.img, size: listing.size } }
    )
    if (order) {
      sendMessage(
        offer.peerHandle,
        'Purchased for ₹' + offer.amountInr.toLocaleString('en-IN') + ' for order ' + order.id + '. Demo order, no payment was taken.'
      )
      setPlacedOrder(order)
    }
  }

  function handleKeepBrowsing() {
    onClose()
    navigate('/home')
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Checkout">
      {placedOrder ? (
        <div className="offer-checkout-confirm">
          <CheckCircle size={64} className="offer-checkout-confirm-icon" />
          <h2 className="offer-checkout-confirm-title">Order placed!</h2>
          <p className="offer-checkout-confirm-id">{placedOrder.id}</p>
          <p className="offer-checkout-confirm-copy">This is a demo — no payment was taken.</p>
          <div className="offer-checkout-confirm-actions">
            <button type="button" className="btn btn-primary" onClick={handleKeepBrowsing}>
              Keep browsing
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/profile')}>
              View purchases
            </button>
          </div>
        </div>
      ) : (
        <div className="offer-checkout">
          <div className="offer-checkout-section">
            <p className="offer-checkout-label">Shipping address</p>
            <p className="offer-checkout-address">{profile?.name ?? 'Manasa P'}, 221 MG Road, Bengaluru 560001</p>
          </div>
          <div className="offer-checkout-section">
            <p className="offer-checkout-label">Payment</p>
            <div className="offer-checkout-payment-row">
              <span>Spotted Pay · demo mode</span>
              <span className="offer-checkout-demo-badge">DEMO</span>
            </div>
          </div>
          <div className="offer-checkout-section offer-checkout-summary">
            <div className="offer-checkout-summary-row">
              <span>Item price</span>
              <span>₹{amount}</span>
            </div>
            <div className="offer-checkout-summary-row">
              <span>Shipping</span>
              <span>₹{SHIPPING_INR}</span>
            </div>
            <div className="offer-checkout-summary-row offer-checkout-summary-total">
              <span>Total</span>
              <span>₹{displayTotal}</span>
            </div>
          </div>
          <button type="button" className="btn btn-primary offer-checkout-place-btn" onClick={handlePlaceOrder}>
            Place order (demo)
          </button>
        </div>
      )}
    </BottomSheet>
  )
}
