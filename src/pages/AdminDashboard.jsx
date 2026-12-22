import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [reports, setReports] = useState([]);

  const load = async () => {
    const [p, r] = await Promise.all([
      api.get('/admin/rooms/pending'),
      api.get('/admin/reports'),
    ]);
    setPending(p.data);
    setReports(r.data);
  };

  useEffect(() => { load(); }, []);

  const approve = async (id) => { await api.patch(`/admin/rooms/${id}/approve`); load(); };
  const reject  = async (id) => { await api.patch(`/admin/rooms/${id}/reject`);  load(); };
  const resolve = async (id) => { await api.patch(`/admin/reports/${id}/resolve`); load(); };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <h2 className="font-bold mb-2">Pending Rooms</h2>
      {pending.length === 0 && <p className="text-gray-500 mb-4">No pending rooms.</p>}
      {pending.map((r) => (
        <div key={r.id} className="border p-3 mb-2 flex justify-between">
          <div>
            <b>{r.title}</b> – ${r.price}
            <div className="text-sm">Owner: {r.owner?.name}</div>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>approve(r.id)} className="bg-green-600 text-white px-3 rounded">Approve</button>
            <button onClick={()=>reject(r.id)}  className="bg-red-600 text-white px-3 rounded">Reject</button>
          </div>
        </div>
      ))}

      <h2 className="font-bold mt-6 mb-2">Reports</h2>
      {reports.map((rep) => (
        <div key={rep.id} className="border p-3 mb-2">
          <b>{rep.room?.title}</b> — {rep.reason}
          <div className="text-sm">By: {rep.user?.name} • Status: {rep.status}</div>
          {rep.status === 'pending' && (
            <button onClick={()=>resolve(rep.id)}
              className="mt-2 bg-blue-600 text-white px-3 rounded">Resolve</button>
          )}
        </div>
      ))}
    </div>
  );
}