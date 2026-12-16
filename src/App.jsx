import { useEffect, useState } from 'react'
import AuthScreen from './components/AuthScreen'
import BottomNav from './components/BottomNav'
import Booking from './components/Booking'
import CourtCard from './components/CourtCard'
import Home from './components/Home'
import Button from './components/Button'
import { courts } from './data'

export default function App() {
  const [splash, setSplash] = useState(true)
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('home')
  const [selected, setSelected] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => setSplash(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const toggle = (id) => setFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id])
  const renderCard = (court) => (
    <CourtCard key={court.id} court={court} isFavorite={favorites.includes(court.id)}
      onFavorite={() => toggle(court.id)} onOpen={() => setSelected(court)} />
  )
  const go = (id) => { setSelected(null); setTab(id) }

  if (splash) return <div className="grid min-h-screen place-items-center bg-brand text-5xl font-bold text-white">Pa-sked</div>

  return (
    <div className="mx-auto min-h-screen max-w-md bg-page text-slate-900">
      {!user ? <AuthScreen onLogin={setUser} /> : <>
        <main className="space-y-4 p-5 pb-28">
          {selected ? <>
            <button onClick={() => setSelected(null)} className="text-brand">‹ Back</button>
            <Booking court={selected} bookings={bookings} onConfirm={(b) => setBookings((list) => [...list, b])} />
          </> : <>
            <h1 className="text-2xl font-bold">{{ home: 'Find a court', bookings: 'My bookings', favorites: 'Favorites', profile: 'Profile' }[tab]}</h1>
            {tab === 'home' && <Home renderCard={renderCard} />}
            {tab === 'favorites' && (favorites.length ? courts.filter((c) => favorites.includes(c.id)).map(renderCard) : <p>Tap ♡ on a court to save it here.</p>)}
            {tab === 'bookings' && (bookings.length ? bookings.map((b) => (
              <div key={b.id} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="font-semibold">{b.court.name}</p>
                <p className="text-sm text-slate-500">{b.date} at {b.time}, {b.method}</p>
                <button onClick={() => setBookings((list) => list.filter((x) => x.id !== b.id))} className="text-sm text-red-600">Cancel booking</button>
              </div>
            )) : <p>No bookings yet. Pick a court on Home.</p>)}
            {tab === 'profile' && <>
              <p className="font-semibold">{user.name}</p>
              <p className="text-slate-500">{user.email}</p>
              <Button onClick={() => { setUser(null); setTab('home'); setFavorites([]); setBookings([]) }}>Log out</Button>
            </>}
          </>}
        </main>
        <BottomNav active={tab} count={bookings.length} onChange={go} />
      </>}
    </div>
  )
}
