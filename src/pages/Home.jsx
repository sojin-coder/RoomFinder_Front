import { useEffect, useState } from 'react';
import api from '../api/axios';
import RoomCard from '../components/RoomCard';
import MapView from '../components/MapView';

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    q: '',
    min_price: '',
    max_price: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/rooms', { params: filters });
      setRooms(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero / Search Section */}
      <div className="relative border-b border-yellow-500/20 bg-gradient-to-b from-yellow-500/10 to-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Find Your <span className="text-yellow-400">Perfect Room</span>
          </h1>
          <p className="mt-2 text-gray-400">
            Search, filter, and explore rooms around your university.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search by title or address..."
                value={filters.q}
                onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && load()}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
              />
            </div>

            <input
              type="number"
              placeholder="Min $"
              value={filters.min_price}
              onChange={(e) => setFilters({ ...filters, min_price: e.target.value })}
              className="w-full md:w-32 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-yellow-400 outline-none transition"
            />
            <input
              type="number"
              placeholder="Max $"
              value={filters.max_price}
              onChange={(e) => setFilters({ ...filters, max_price: e.target.value })}
              className="w-full md:w-32 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-yellow-400 outline-none transition"
            />
            <button
              onClick={load}
              className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 active:scale-95 transition shadow-lg shadow-yellow-400/20"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-12 gap-6">
        {/* Rooms List */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">
              Available Rooms{' '}
              <span className="text-yellow-400">({rooms.length})</span>
            </h2>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-zinc-900 animate-pulse border border-zinc-800"
                />
              ))}
            </div>
          ) : rooms.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-gray-400">
              <p className="text-5xl mb-3">🏚️</p>
              <p className="font-medium">No rooms found.</p>
              <p className="text-sm">Try changing your filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {rooms.map((r) => (
                <RoomCard key={r.id} room={r} />
              ))}
            </div>
          )}
        </div>

        {/* Map */}
        <div className="lg:col-span-5">
          <div className="sticky top-6">
            <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-yellow-500/5">
              <div className="bg-zinc-900 px-4 py-2 flex items-center gap-2 border-b border-zinc-800">
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span className="text-sm font-medium text-gray-300">
                  Map View
                </span>
              </div>
              <div className="h-[520px]">
                <MapView rooms={rooms} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}