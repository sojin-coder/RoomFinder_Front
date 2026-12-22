import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../components/images/eebc5bb027d06c6ad74cf0b3325668b9.jpg';
export default function Welcome() {
  const nav = useNavigate();
  const [seconds, setSeconds] = useState(60); // 1 នាទី

  useEffect(() => {
    // បើអ្នកបានឃើញរួចហើយ មិនបង្ហាញម្តងទៀតទេ
    const seen = localStorage.getItem('welcome_seen');
    if (seen === '1') {
      nav('/', { replace: true });
      return;
    }

    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timer);
          localStorage.setItem('welcome_seen', '1');
          nav('/', { replace: true });
          return 0;
        }
        return s - 1;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [nav]);

  const skip = () => {
    localStorage.setItem('welcome_seen', '1');
    nav('/', { replace: true });
  };

  const progress = ((60 - seconds) / 60) * 100;

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-900 z-50">
        <div
          className="h-full bg-yellow-400 transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="relative min-h-screen flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-3xl">
          {/* Logo */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-yellow-400 text-black grid place-items-center font-black text-3xl shadow-lg shadow-yellow-400/30">
              R
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight">
              Room<span className="text-yellow-400">Finder</span>
            </h1>
            <p className="text-gray-400 mt-2">
              Find a Room. Start Your Journey.
            </p>
          </div>

          {/* About */}
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur p-6 md:p-8">
            <h2 className="text-2xl font-bold text-yellow-400 mb-3">
              អំពីគេហទំព័រនេះ
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <b className="text-white">RoomFinder</b> គឺជាប្រព័ន្ធស្វែងរកបន្ទប់ជួល
              សម្រាប់និស្សិត និងអ្នកដែលកំពុងស្វែងរកបន្ទប់នៅជិតសាលារៀន
              ឬតាមតំបន់ដែលអ្នកចង់បាន។ អ្នកអាចស្វែងរកតាមឈ្មោះ តម្លៃ
              ទីតាំង និងមើលលើផែនទីបានយ៉ាងងាយស្រួល។
            </p>
            <p className="text-gray-400 text-sm mt-3">
              គេហទំព័រនេះត្រូវបានបង្កើតឡើងដើម្បីជួយសម្រួលដល់ការស្វែងរក
              និងការផ្សាយបន្ទប់ជួលឱ្យកាន់តែមានប្រសិទ្ធភាព។
            </p>
          </div>

          {/* Developer */}
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
  <div className="flex justify-center mb-4">
    <img
      src={logo}
      alt="RoomFinder Logo"
      className="w-20 h-20 object-cover rounded-xl"
    />
  </div>

  <h3 className="font-bold text-yellow-400 mb-2">
    👨‍💻 អ្នកបង្កើត / Developer
  </h3>

  <p className="text-gray-300">
    <b>Sojn Prak (Ren)</b>
  </p>

  <p className="text-gray-500 text-sm">
    Full-stack Developer (Laravel + React)
  </p>

  <p className="text-gray-500 text-sm mt-1">
    ETEC — Computer Science
  </p>
</div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="font-bold text-yellow-400 mb-2">
                📬 ព័ត៌មានទាក់ទង
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  📞 Phone:{' '}
                  <a
                    href="tel:+85512345678"
                    className="text-yellow-400 hover:underline"
                  >
                    +855 12 345 678
                  </a>
                </li>
                <li>
                  ✈ Telegram:{' '}
                  <a
                    href="https://t.me/yourusername"
                    target="_blank"
                    rel="noreferrer"
                    className="text-yellow-400 hover:underline"
                  >
                    @yourusername
                  </a>
                </li>
                <li>
                  ✉ Email:{' '}
                  <a
                    href="mailto:admin@roomfinder.com"
                    className="text-yellow-400 hover:underline"
                  >
                    admin@roomfinder.com
                  </a>
                </li>
                <li>
                  🌐 Facebook:{' '}
                  <a
                    href="https://facebook.com/yourpage"
                    target="_blank"
                    rel="noreferrer"
                    className="text-yellow-400 hover:underline"
                  >
                    RoomFinder KH
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              នឹងបន្តទៅទំព័រដើមក្នុងរយៈពេល{' '}
              <span className="text-yellow-400 font-bold">{seconds}s</span>...
            </p>
            <button
              onClick={skip}
              className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 active:scale-95 transition shadow-lg shadow-yellow-400/20"
            >
              បន្តទៅទំព័រដើម →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}