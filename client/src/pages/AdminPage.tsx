import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { loginAdmin } from '../lib/apiClient';

const ADMIN_SECTIONS = [
  { key: '01', name: 'Official Track & Reviewers', note: 'Create, edit, delete, reorder, and update status' },
  { key: '02', name: 'Exam Question Bank', note: 'Manage questions, answers, explanations, and publish flags' },
  { key: '03', name: 'AI Bulk JSON Import', note: 'POST /api/admin/import for reviewer + linked questions' },
  { key: '04', name: 'Community Approval Queue', note: 'Preview, edit, approve, or reject pending submissions' },
];

// Standalone JWT-protected Admin route at "/admin" separated from the public header.
export function AdminPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('admin_token') ?? '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await loginAdmin(email, password);
      sessionStorage.setItem('admin_token', result.accessToken);
      setToken(result.accessToken);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    sessionStorage.removeItem('admin_token');
    setToken('');
  };

  if (!token) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#fafaf7] px-5 py-10 text-[#181816]">
        <div className="mx-auto w-full max-w-sm pt-10">
          <div className="flex items-center justify-between">
            <span className="border border-[#181816] px-1.5 py-0.5 font-mono text-[11px] tracking-wider">
              ADMIN
            </span>
            <Link to="/" className="font-mono text-xs text-[#5c5c56] underline underline-offset-4 hover:text-[#181816]">
              Back to study hub
            </Link>
          </div>

          <h1 className="mt-6 font-serif text-2xl font-semibold tracking-tight">Editorial Console Sign In</h1>
          <p className="mt-1 text-xs text-[#5c5c56]">Authenticate via POST /api/admin/login to manage content.</p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4 border border-[#e4e4de] bg-white p-6">
            <label className="block text-xs font-medium text-[#363632]">
              Admin Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#d4d4cc] px-3 py-2 text-sm focus:border-[#181816] focus:outline-none"
              />
            </label>

            <label className="block text-xs font-medium text-[#363632]">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full border border-[#d4d4cc] px-3 py-2 text-sm focus:border-[#181816] focus:outline-none"
              />
            </label>

            {error && <p className="border border-[#c2570b]/40 bg-[#fdf6f0] px-3 py-2 text-xs text-[#9a3f06]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#181816] px-4 py-2.5 text-sm font-medium text-[#fafaf7] transition-colors hover:bg-[#363632] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf7] text-[#181816]">
      <header className="border-b border-[#e4e4de] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-baseline gap-3">
            <span className="border border-[#181816] px-1.5 py-0.5 font-mono text-[11px] tracking-wider">ADMIN</span>
            <span className="font-serif text-lg font-semibold">Content Management Console</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/" className="text-[#5c5c56] hover:text-[#181816]">
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="border border-[#d4d4cc] px-3 py-1 font-mono hover:border-[#181816]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        <div className="divide-y divide-[#ecece7] border border-[#e4e4de] bg-white">
          {ADMIN_SECTIONS.map((section) => (
            <div key={section.key} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-serif text-base font-medium">
                  <span className="mr-2 font-mono text-xs text-[#85857d]">{section.key}</span>
                  {section.name}
                </p>
                <p className="mt-0.5 text-xs text-[#5c5c56]">{section.note}</p>
              </div>
              <span className="font-mono text-[11px] text-[#85857d]">STEP 2</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
