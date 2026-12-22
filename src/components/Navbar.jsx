import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch {}
    logout();
    nav('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-yellow-400 text-black grid place-items-center font-black">
            R
          </span>
          <span className="font-extrabold text-lg tracking-tight">
            Room<span className="text-yellow-400">Finder</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          {user?.role === 'owner' && (
            <Link to="/owner" className="hover:text-yellow-400 transition">My Rooms</Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-yellow-400 transition">Admin</Link>
          )}
          {user ? (
            <>
              <span className="text-gray-400 hidden md:inline">{user.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-yellow-400 transition">Login</Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}