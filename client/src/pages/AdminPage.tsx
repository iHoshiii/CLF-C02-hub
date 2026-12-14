import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminApprovalTab } from '../components/admin/AdminApprovalTab';
import { AdminImportTab } from '../components/admin/AdminImportTab';
import { AdminQuestionsTab } from '../components/admin/AdminQuestionsTab';
import { AdminReviewersTab } from '../components/admin/AdminReviewersTab';
import { AdminSignInView } from '../components/admin/AdminSignInView';
import { useDirectionalState } from '../hooks/useDirectionalState';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';

type AdminTab = 'reviewers' | 'questions' | 'import' | 'queue';

const ADMIN_TABS: { id: AdminTab; label: string }[] = [
  { id: 'reviewers', label: 'Reviewers & track' },
  { id: 'questions', label: 'Question bank' },
  { id: 'import', label: 'AI bulk import' },
  { id: 'queue', label: 'Approval queue' },
];

const TAB_ORDER: readonly AdminTab[] = ['reviewers', 'questions', 'import', 'queue'];

// Calm AWS Admin console at "/admin" with full JWT-protected CRUD tabs.
export function AdminPage() {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('admin_token') ?? '');
  const tab = useDirectionalState(TAB_ORDER, 'reviewers', 'horizontal');
  const { containerRef, registerItem, rect } = useSlidingIndicator(tab.value);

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
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f2f3f3] text-[#16191f]">
      <header className="h-14 shrink-0 border-b border-[#37475a] bg-[#232f3e] text-white">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <span className="text-base font-bold tracking-tight sm:text-lg">CLF-C02 Hub Admin</span>
          <div className="flex items-center gap-5 text-sm">
            <Link to="/" className="font-semibold text-[#d5dbdb] hover:text-white">
              Public site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-[2px] border border-[#879596] px-4 py-1 text-xs font-bold hover:border-white"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col gap-3 overflow-hidden px-4 py-3 sm:px-8 2xl:gap-4 2xl:py-5">
        <div
          ref={containerRef}
          className="relative flex shrink-0 items-center gap-6 border-b border-[#d5dbdb]"
          role="tablist"
        >
          {ADMIN_TABS.map((item) => {
            const active = tab.value === item.id;
            return (
              <button
                key={item.id}
                ref={registerItem(item.id)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => tab.setValue(item.id)}
                className={`pb-2.5 text-sm font-bold transition-colors ${
                  active ? 'text-[#16191f]' : 'text-[#545b64] hover:text-[#16191f]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${rect.left}px)`,
              width: `${rect.width}px`,
              opacity: rect.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-[#ec7211] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>

        <div key={tab.value} className={`${tab.enterClass} min-h-0 flex-1 overflow-hidden`}>
          {tab.value === 'reviewers' && <AdminReviewersTab token={token} />}
          {tab.value === 'questions' && <AdminQuestionsTab token={token} />}
          {tab.value === 'import' && <AdminImportTab token={token} />}
          {tab.value === 'queue' && <AdminApprovalTab token={token} />}
        </div>
      </main>
    </div>
  );
}
