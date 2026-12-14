import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { loginAdmin } from '../../lib/apiClient';

interface AdminSignInViewProps {
  onAuthenticated: (token: string) => void;
}

// Pure Cloudscape Visual Refresh sign-in gate wired to POST /api/admin/login.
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
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f6f6f7] text-[#0f141a]">
      <header className="h-14 shrink-0 border-b border-[#414d5c] bg-[#0f1b2a] text-[#fbfbfb]">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-8">
          <span className="text-base font-bold tracking-tight sm:text-lg">CLF-C02 Hub Admin</span>
          <Link to="/" className="text-sm font-semibold text-[#d1d5db] hover:text-white hover:underline">
            Back to CLF-C02 Hub
          </Link>
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-5">
        <div className="aws-card aws-panel-enter w-full max-w-sm overflow-hidden">
          <div className="aws-card-header px-6 py-4">
            <h1 className="text-xl font-bold text-[#0f141a]">Sign in</h1>
            <p className="mt-0.5 text-xs text-[#5f6b7a]">Authenticate via POST /api/admin/login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6">
            <label className="block text-xs font-bold text-[#0f141a]">
              Admin email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="aws-input mt-1 w-full px-3 py-2 text-sm font-normal"
              />
            </label>

            <label className="block text-xs font-bold text-[#0f141a]">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="aws-input mt-1 w-full px-3 py-2 text-sm font-normal"
              />
            </label>

            {error && (
              <p className="rounded-[12px] border-2 border-[#db0000] bg-[#fff5f5] px-3 py-2 text-xs text-[#0f141a]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="aws-btn-primary w-full px-4 py-2 text-sm disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
