import { useState } from 'react'
import { courts, sports } from '../data'

export default function Home({ renderCard }) {
  const [search, setSearch] = useState('')
  const [sport, setSport] = useState('All')
  const shown = courts.filter((c) =>
    (sport === 'All' || c.sport === sport) &&
    `${c.name} ${c.area}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="space-y-4">
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search court or city"
        className="w-full rounded-xl border border-slate-200 bg-white p-3" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {sports.map((s) => (
          <button key={s} onClick={() => setSport(s)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm ${s === sport ? 'bg-brand text-white' : 'bg-white'}`}>{s}</button>
        ))}
      </div>
      {shown.map(renderCard)}
      {shown.length === 0 && <p className="text-center text-slate-500">No courts found. Try another search or sport.</p>}
    </div>
  )
}
