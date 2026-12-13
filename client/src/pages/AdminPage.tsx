import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminSignInView } from '../components/admin/AdminSignInView';

const ADMIN_SECTIONS = [
  { name: 'Official track & reviewers', note: 'Create, edit, delete, reorder, and update status' },
  { name: 'Exam question bank', note: 'Manage questions, answers, explanations, and publish flags' },
  { name: 'AI bulk JSON import', note: 'POST /api/admin/import for reviewer and linked questions' },
  { name: 'Community approval queue', note: 'Preview, edit, approve, or reject pending submissions' },
];

// Pure Cloudscape Visual Refresh Admin console at "/admin" separated from the public header.
export function AdminPage() {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('admin_token') ?? '');

  const handleAuthenticated = (accessToken: string) => {
    sessionStorage.setItem('admin_token', accessToken);
    setToken(accessToken);
  };

  const handleSignOut = () => {
    sessionStorage.removeItem('admin_token');
    setToken('');
  };

  if (!token) {
    return <AdminSignInView onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f6f6f7] text-[#0f141a]">
      <header className="h-14 shrink-0 border-b border-[#414d5c] bg-[#0f1b2a] text-[#fbfbfb]">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-8">
          <span className="text-base font-bold tracking-tight sm:text-lg">CLF-C02 Hub Admin</span>
          <div className="flex items-center gap-5 text-sm">
            <Link to="/" className="font-semibold text-[#d1d5db] hover:text-white">
              Public site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-[20px] border-2 border-[#7d8998] px-4 py-1 text-xs font-bold hover:border-white"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto min-h-0 w-full max-w-5xl flex-1 overflow-hidden px-6 py-6 sm:px-8">
        <div className="aws-card aws-panel-enter overflow-hidden">
          <div className="aws-card-header px-6 py-4 text-sm font-bold text-[#0f141a]">Management modules</div>
          <div className="divide-y divide-[#e9ebed]">
            {ADMIN_SECTIONS.map((section) => (
              <div key={section.name} className="flex items-baseline justify-between gap-4 px-6 py-4">
                <div>
                  <p className="text-sm font-bold text-[#0f141a]">{section.name}</p>
                  <p className="mt-0.5 text-xs text-[#5f6b7a]">{section.note}</p>
                </div>
                <span className="text-xs font-semibold text-[#5f6b7a]">Pending Step 2</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
