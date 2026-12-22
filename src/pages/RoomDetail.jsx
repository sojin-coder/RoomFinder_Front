import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import MapView from '../components/MapView';
import { useAuth } from '../context/AuthContext';

export default function RoomDetail() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [favorited, setFavorited] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/rooms/${id}`).then(({ data }) => setRoom(data));

    if (user) {
      api.get('/favorites').then(({ data }) => {
        setFavorited(data.some((r) => r.id === Number(id)));
      }).catch(() => {});
    }
  }, [id, user]);

  const toggleFav = async () => {
    if (!user) return alert('Login first');
    try {
      const { data } = await api.post(`/rooms/${id}/favorite`);
      setFavorited(data.favorited);
    } catch {
      alert('Failed to toggle favorite');
    }
  };

  if (!room) {
    return (
      <div className="min-h-screen bg-black text-white grid place-items-center">
        <p className="text-gray-400 animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">{room.title}</h1>
            <p className="text-gray-400 mt-1">📍 {room.address}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold text-yellow-400">
              ${room.price}
              <span className="text-sm text-gray-500 font-normal">/month</span>
            </p>
          </div>
        </div>

        {/* Images */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
          {room.images?.length > 0 ? (
            room.images.map((img) => (
              <img
                key={img.id}
                src={img.url}
                alt={room.title}
                className="h-40 w-full object-cover rounded-xl border border-zinc-800"
              />
            ))
          ) : (
            <div className="col-span-full h-40 rounded-xl bg-zinc-900 border border-zinc-800 grid place-items-center text-zinc-700 text-4xl">
              🏚️
            </div>
          )}
        </div>

        {/* Info grid */}
        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
            <p className="text-xs text-gray-500">Room Size</p>
            <p className="text-white font-semibold">{room.size || '—'}</p>
          </div>
          <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
            <p className="text-xs text-gray-500">💧 Water Price</p>
            <p className="text-yellow-400 font-semibold">
              {room.water_price ? `$${room.water_price}` : '—'}
            </p>
          </div>
          <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
            <p className="text-xs text-gray-500">⚡ Electric Price</p>
            <p className="text-yellow-400 font-semibold">
              {room.electric_price || '—'}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 p-5">
          <h3 className="font-bold text-yellow-400 mb-2">Description</h3>
          <p className="text-gray-300 whitespace-pre-line">{room.description}</p>
        </div>

        {/* Favorite */}
        <button
          onClick={toggleFav}
          className={`mt-6 px-5 py-2.5 rounded-xl font-semibold transition ${
            favorited
              ? 'bg-red-500 text-white hover:bg-red-400'
              : 'bg-yellow-400 text-black hover:bg-yellow-300'
          }`}
        >
          {favorited ? '♥ Unfavorite' : '♡ Favorite'}
        </button>

        {/* Owner contact */}
        <div className="mt-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 p-5">
          <h3 className="font-bold text-yellow-400 mb-3">Owner Contact</h3>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <p><span className="text-gray-500">Name:</span> {room.owner?.name}</p>
            <p><span className="text-gray-500">Phone:</span> {room.owner?.phone || 'N/A'}</p>
            <p><span className="text-gray-500">Telegram:</span> {room.owner?.telegram || 'N/A'}</p>
          </div>
        </div>

        {/* Map */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-zinc-800">
          <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800">
            <span className="text-sm text-gray-300">Map View</span>
          </div>
          <MapView
            rooms={[room]}
            center={[+room.latitude, +room.longitude]}
            zoom={15}
          />
        </div>
      </div>
    </div>
  );
}