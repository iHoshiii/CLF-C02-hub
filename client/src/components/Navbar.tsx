import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Cloud, ShieldCheck, Activity } from 'lucide-react';
import { fetchApiHealth } from '../lib/apiClient';

type ApiState = 'checking' | 'online' | 'offline';

// Persistent top navigation bar switching between the public User Dashboard and Admin Dashboard.
export function Navbar() {
  const [apiState, setApiState] = useState<ApiState>('checking');

  useEffect(() => {
    const controller = new AbortController();
    fetchApiHealth(controller.signal)
      .then(() => setApiState('online'))
      .catch(() => {
        if (!controller.signal.aborted) {
          setApiState('offline');
        }
      });
    return () => controller.abort();
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  const statusBadge =
    apiState === 'online'
      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
      : apiState === 'offline'
        ? 'border-rose-500/30 bg-rose-500/10 text-rose-300'
        : 'border-slate-700 bg-slate-800 text-slate-400';

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
            <Cloud className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">AWS CLF-C02 Hub</p>
            <p className="text-xs text-slate-400">Study Track, Reviewers & Practice Exams</p>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>
            <Cloud className="h-4 w-4" />
            User Hub
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            <ShieldCheck className="h-4 w-4" />
            Admin
          </NavLink>
          <span
            className={`ml-2 hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${statusBadge}`}
          >
            <Activity className="h-3.5 w-3.5" />
            API: {apiState}
          </span>
        </nav>
      </div>
    </header>
  );
}
