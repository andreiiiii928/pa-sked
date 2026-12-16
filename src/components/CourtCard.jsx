export default function CourtCard({ court: { name, sport, area, price, icon }, isFavorite, onFavorite, onOpen }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <button onClick={onOpen} className="flex flex-1 items-center gap-3 text-left">
        <span className="rounded-xl bg-blue-50 p-3 text-3xl">{icon}</span>
        <span>
          <span className="block font-semibold">{name}</span>
          <span className="block text-xs text-slate-500">{sport}, {area}</span>
          <span className="block text-sm font-semibold text-go">₱{price}/hr</span>
        </span>
      </button>
      <button onClick={onFavorite} aria-label="Toggle favorite" className="text-2xl text-red-500">
        {isFavorite ? '♥' : '♡'}
      </button>
    </div>
  )
}
