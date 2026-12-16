const tabs = [['home', '🏠', 'Home'], ['bookings', '📅', 'Bookings'], ['favorites', '♥', 'Favorites'], ['profile', '👤', 'Profile']]
export default function BottomNav({ active, count, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 mx-auto flex max-w-md border-t border-slate-200 bg-white">
      {tabs.map(([id, icon, label]) => (
        <button key={id} onClick={() => onChange(id)} className={`flex-1 py-3 text-xs ${active === id ? 'font-semibold text-brand' : 'text-slate-500'}`}>
          <span className="block text-lg">{icon}</span>{label}{id === 'bookings' && count > 0 && ` (${count})`}
        </button>
      ))}
    </nav>
  )
}
