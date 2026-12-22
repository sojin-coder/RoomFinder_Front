import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'student',
    phone: '',
    telegram: '',
  });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const { data } = await api.post('/register', form);
      login(data);
      nav(data.user.role === 'owner' ? '/owner' : '/');
    } catch (e) {
      const errors = e.response?.data?.errors;
      if (errors) {
        setErr(Object.values(errors).flat().join(' • '));
      } else {
        setErr(e.response?.data?.message || 'Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />

      <div className="relative min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-yellow-400 text-black grid place-items-center font-black text-2xl shadow-lg shadow-yellow-400/30">
              R
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              Room<span className="text-yellow-400">Finder</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Create your account to get started.
            </p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur p-6 shadow-2xl shadow-yellow-500/5">
            <h2 className="text-2xl font-bold mb-1">Create Account</h2>
            <p className="text-sm text-gray-400 mb-6">
              Fill in your details below.
            </p>

            {err && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                ⚠️ {err}
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="text-sm text-gray-400">Full Name</label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    👤
                  </span>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-400">Email</label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    ✉
                  </span>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                </div>
              </div>

              {/* Role selector */}
              <div>
                <label className="text-sm text-gray-400">I am a</label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  {['student', 'owner'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm({ ...form, role: r })}
                      className={`py-2.5 rounded-xl font-semibold capitalize transition border ${
                        form.role === r
                          ? 'bg-yellow-400 text-black border-yellow-400'
                          : 'bg-black text-gray-300 border-zinc-800 hover:border-yellow-400/50'
                      }`}
                    >
                      {r === 'student' ? '🎓 Student' : '🏠 Owner'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-400">Password</label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    🔒
                  </span>
                  <input
                    required
                    minLength={6}
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full pl-11 pr-12 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition text-sm"
                  >
                    {showPass ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-sm text-gray-400">Confirm Password</label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    🔒
                  </span>
                  <input
                    required
                    minLength={6}
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password_confirmation}
                    onChange={(e) =>
                      setForm({ ...form, password_confirmation: e.target.value })
                    }
                    className="w-full pl-11 pr-12 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition text-sm"
                  >
                    {showConfirm ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm text-gray-400">
                  Phone <span className="text-gray-600">(optional)</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    📞
                  </span>
                  <input
                    type="text"
                    placeholder="012 345 678"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                </div>
              </div>

              {/* Telegram */}
              <div>
                <label className="text-sm text-gray-400">
                  Telegram <span className="text-gray-600">(optional)</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
                    ✈
                  </span>
                  <input
                    type="text"
                    placeholder="@username"
                    value={form.telegram}
                    onChange={(e) => setForm({ ...form, telegram: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 outline-none transition"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 active:scale-[0.98] transition shadow-lg shadow-yellow-400/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Have an account?{' '}
              <Link to="/login" className="text-yellow-400 hover:underline font-semibold">
                Login
              </Link>
            </p>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} RoomFinder. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}