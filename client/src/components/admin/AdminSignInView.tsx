import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { loginAdmin } from '../../lib/apiClient';

interface AdminSignInViewProps {
  onAuthenticated: (token: string) => void;
}

// Viewport-locked AWS Cloudscape sign-in gate wired to POST /api/admin/login.
export function AdminSignInView({ onAuthenticated }: AdminSignInViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await loginAdmin(email, password);
      onAuthenticated(result.accessToken);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f2f3f3] text-[#16191f]">
      <header className="h-16 shrink-0 border-b border-[#161e2d] bg-[#232f3e] text-white">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-8">
          <span className="text-lg font-bold tracking-tight">CLF-C02 Hub Admin</span>
          <Link to="/" className="text-sm text-[#d1d5db] hover:text-white hover:underline">
            Back to CLF-C02 Hub
          </Link>
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-5">
        <div className="aws-panel-enter w-full max-w-sm overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)]">
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-6 py-4">
            <h1 className="text-xl font-bold text-[#16191f]">Sign in</h1>
            <p className="mt-0.5 text-xs text-[#5f6b7a]">Authenticate via POST /api/admin/login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6">
            <label className="block text-xs font-semibold text-[#16191f]">
              Admin email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] px-3 py-2 text-sm font-normal focus:border-[#0972d3] focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-[#16191f]">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] px-3 py-2 text-sm font-normal focus:border-[#0972d3] focus:outline-none"
              />
            </label>

            {error && (
              <p className="rounded-[6px] border-2 border-[#d91515] bg-[#fdf3f2] px-3 py-2 text-xs text-[#16191f]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[20px] bg-[#ec7211] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#d9610b] active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
