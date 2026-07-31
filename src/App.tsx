import { useEffect } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { supabase } from './lib/supabase'
import { AppStateProvider } from './lib/appState'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Sell from './pages/Sell'
import Inbox from './pages/Inbox'
import Profile from './pages/Profile'
import Product from './pages/Product'
import Shop from './pages/Shop'
import Search from './pages/Search'
import Likes from './pages/Likes'
import Bag from './pages/Bag'
import Thread from './pages/Thread'
import Sizes from './pages/onboarding/Sizes'
import Brands from './pages/onboarding/Brands'

const ONBOARDED_KEY = 'spotted_onboarded'

function HomeGate() {
  const onboarded = localStorage.getItem(ONBOARDED_KEY)
  if (!onboarded) {
    return <Navigate to="/onboarding/sizes" replace />
  }
  return <Home />
}

function AppShell() {
  const location = useLocation()
  const hideNav = location.pathname === '/sell' || location.pathname.startsWith('/onboarding')

  useEffect(() => {
    // one screen-ping per route change; anon insert-only, never blocks the UI
    let sid = sessionStorage.getItem('spotted_sid')
    if (!sid) {
      sid = Math.random().toString(36).slice(2, 12)
      sessionStorage.setItem('spotted_sid', sid)
    }
    supabase
      .from('app_opens')
      .insert({
        ua: navigator.userAgent.slice(0, 300),
        path: location.pathname,
        session_id: sid,
      })
      .then(() => undefined, () => undefined)
  }, [location.pathname])

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomeGate />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/p/:id" element={<Product />} />
        <Route path="/shop/:handle" element={<Shop />} />
        <Route path="/search" element={<Search />} />
        <Route path="/likes" element={<Likes />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/inbox/t/:handle" element={<Thread />} />
        <Route path="/onboarding/sizes" element={<Sizes />} />
        <Route path="/onboarding/brands" element={<Brands />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AppStateProvider>
        <AppShell />
      </AppStateProvider>
    </HashRouter>
  )
}
