import { Link } from 'react-router-dom';

export default function RoomCard({ room }) {
  const img =
    room.images?.[0]?.url ||
    `https://picsum.photos/seed/room${room.id}/600/400`;

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="group relative block rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-yellow-400/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-400/10"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={img}
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-yellow-400 text-black text-sm font-bold shadow">
          ${room.price}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-white group-hover:text-yellow-400 transition line-clamp-1">
          {room.title}
        </h3>
        <p className="text-sm text-gray-400 mt-1 line-clamp-1">📍 {room.address}</p>

        <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs">
          <span className="rounded bg-black border border-zinc-800 px-2 py-1 text-gray-300">
            📐 {room.size || '—'}
          </span>
          <span className="rounded bg-black border border-zinc-800 px-2 py-1 text-gray-300">
            💧 {room.water_price ? `$${room.water_price}` : '—'}
          </span>
          <span className="rounded bg-black border border-zinc-800 px-2 py-1 text-gray-300 col-span-2">
            ⚡ {room.electric_price || '—'}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-yellow-400 font-semibold">
            ${room.price}
            <span className="text-gray-500 text-xs font-normal">/mo</span>
          </span>
          <span className="text-xs text-gray-500 group-hover:text-yellow-400 transition">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}