import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const emptyForm = {
    title: '',
    description: '',
    price: '',
    size: '',
    water_price: '',
    electric_price: '',
    address: '',
    latitude: '11.5564',
    longitude: '104.9282',
    category_id: '',
  };
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/owner/rooms');
      setRooms(Array.isArray(data) ? data : data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const createRoom = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rooms', form);
      alert('✅ Room created — pending approval');
      setForm(emptyForm);
      setShowForm(false);
      load();
    } catch (e) {
      alert(JSON.stringify(e.response?.data?.errors || e.response?.data?.message));
    }
  };

  const uploadImages = async (roomId, files) => {
    const fd = new FormData();
    Array.from(files).forEach((f) => fd.append('image[]', f));
    try {
      await api.post(`/rooms/${roomId}/images`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('✅ Images uploaded');
      load();
    } catch (e) {
      alert(JSON.stringify(e.response?.data?.errors || e.response?.data?.message));
    }
  };

  const deleteImage = async (roomId, imageId) => {
    if (!confirm('Delete this image?')) return;
    try {
      await api.delete(`/rooms/${roomId}/images/${imageId}`);
      load();
    } catch (e) {
      alert('Failed to delete image');
    }
  };

  const toggleStatus = async (room) => {
    const next = room.status === 'available' ? 'rented' : 'available';
    try {
      await api.put(`/rooms/${room.id}`, { status: next });
      load();
    } catch (e) {
      alert('Failed to update status');
    }
  };

  const deleteRoom = async (id) => {
    if (!confirm('Delete this room permanently?')) return;
    try {
      await api.delete(`/rooms/${id}`);
      load();
    } catch (e) {
      alert('Failed to delete room');
    }
  };

  const approvalBadge = (s) => {
    const map = {
      approved: 'bg-green-500/20 text-green-400 border-green-500/40',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
      rejected: 'bg-red-500/20 text-red-400 border-red-500/40',
    };
    return map[s] || 'bg-zinc-700 text-gray-300 border-zinc-600';
  };

  const statusBadge = (s) =>
    s === 'available'
      ? 'bg-yellow-400 text-black'
      : 'bg-zinc-700 text-gray-300';

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">
              Owner <span className="text-yellow-400">Dashboard</span>
            </h1>
            <p className="text-gray-400 mt-1">
              Welcome back, {user?.name || 'Owner'} 👋
            </p>
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="px-5 py-2.5 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 active:scale-95 transition shadow-lg shadow-yellow-400/20"
          >
            {showForm ? '✕ Close' : '+ New Room'}
          </button>
        </div>

        {/* Create Form */}
        {showForm && (
          <form
            onSubmit={createRoom}
            className="mb-10 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur p-6 grid gap-4"
          >
            <h2 className="text-lg font-bold text-yellow-400">Create New Room</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm text-gray-400">Title</label>
                <input
                  required
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="e.g. Cozy room near RUPP"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-gray-400">Description</label>
                <textarea
                  required
                  rows={3}
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="Describe the room..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Price ($/month)</label>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="120"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Room Size</label>
                <input
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="e.g. 4m x 5m / 20m²"
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">💧 Water Price ($/month)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="e.g. 1.50"
                  value={form.water_price}
                  onChange={(e) => setForm({ ...form, water_price: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">⚡ Electric Price</label>
                <input
                  type="text"
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="e.g. $0.25/kWh or តាមតម្លៃរដ្ឋ"
                  value={form.electric_price}
                  onChange={(e) => setForm({ ...form, electric_price: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Address</label>
                <input
                  required
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  placeholder="Street, District, City"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Latitude</label>
                <input
                  required
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  value={form.latitude}
                  onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Longitude</label>
                <input
                  required
                  className="mt-1 w-full bg-black border border-zinc-800 rounded-xl px-4 py-2.5 focus:border-yellow-400 outline-none"
                  value={form.longitude}
                  onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                />
              </div>
            </div>

            <button className="mt-2 px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 active:scale-95 transition">
              Create Room
            </button>
          </form>
        )}

        {/* Rooms List */}
        <h2 className="text-xl font-bold mb-4">
          My Rooms <span className="text-yellow-400">({rooms.length})</span>
        </h2>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-48 rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-gray-400">
            <p className="text-5xl mb-3">🏠</p>
            <p>You haven't created any room yet.</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-5 py-2 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
            >
              + Create your first room
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {rooms.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden hover:border-yellow-400/50 transition"
              >
                {/* Images */}
                <div className="relative h-44 bg-black">
                  {r.images?.[0] ? (
                    <img
                      src={r.images[0].url}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-zinc-700 text-4xl">
                      🏚️
                    </div>
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold border ${approvalBadge(
                        r.approval_status
                      )}`}
                    >
                      {r.approval_status}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge(
                        r.status
                      )}`}
                    >
                      {r.status}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-lg text-white line-clamp-1">
                      {r.title}
                    </h3>
                    <span className="text-yellow-400 font-bold whitespace-nowrap">
                      ${r.price}
                      <span className="text-xs text-gray-500 font-normal">/mo</span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">📍 {r.address}</p>

                  {/* Extra info */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-lg bg-black border border-zinc-800 px-3 py-1.5">
                      <span className="text-gray-500">Size: </span>
                      <span className="text-gray-200">{r.size || '—'}</span>
                    </div>
                    <div className="rounded-lg bg-black border border-zinc-800 px-3 py-1.5">
                      <span className="text-gray-500">💧 Water: </span>
                      <span className="text-gray-200">
                        {r.water_price ? `$${r.water_price}` : '—'}
                      </span>
                    </div>
                    <div className="rounded-lg bg-black border border-zinc-800 px-3 py-1.5 col-span-2">
                      <span className="text-gray-500">⚡ Electric: </span>
                      <span className="text-gray-200">{r.electric_price || '—'}</span>
                    </div>
                  </div>

                  {/* Images thumbnails */}
                  {r.images?.length > 0 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto">
                      {r.images.map((img) => (
                        <div key={img.id} className="relative group">
                          <img
                            src={img.url}
                            className="h-14 w-14 object-cover rounded-lg border border-zinc-800"
                          />
                          <button
                            onClick={() => deleteImage(r.id, img.id)}
                            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs opacity-0 group-hover:opacity-100 transition"
                            title="Delete image"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-yellow-400 text-black text-sm font-semibold hover:bg-yellow-300 transition">
                      Upload Images
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) =>
                          e.target.files.length > 0 &&
                          uploadImages(r.id, e.target.files)
                        }
                      />
                    </label>

                    <button
                      onClick={() => toggleStatus(r)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 text-gray-200 text-sm hover:bg-zinc-700 transition"
                    >
                      {r.status === 'available' ? 'Mark Rented' : 'Mark Available'}
                    </button>

                    <button
                      onClick={() => deleteRoom(r.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 border border-red-500/40 text-sm hover:bg-red-500/30 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}