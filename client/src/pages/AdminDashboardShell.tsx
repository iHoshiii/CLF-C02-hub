import { CheckSquare, FileJson, Lock, SlidersHorizontal } from 'lucide-react';

const ADMIN_PANELS = [
  {
    title: 'Official Track & Reviewers',
    description: 'Create, edit, delete, reorder official notes, and update track statuses.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Exam Question Bank',
    description: 'Manage multiple-choice questions, explanations, and publish flags.',
    icon: Lock,
  },
  {
    title: 'AI Bulk JSON Import',
    description: 'Import a reviewer note together with linked exam questions in one request.',
    icon: FileJson,
  },
  {
    title: 'Community Approval Queue',
    description: 'Preview, edit, approve, or reject pending community reviewer submissions.',
    icon: CheckSquare,
  },
];

// JWT-protected Admin Dashboard base shell rendered at "/admin".
export function AdminDashboardShell() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-300">
          JWT Protected Area
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">Admin Control Center</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Admin dashboard shell initialized. Authentication via POST /api/admin/login and full content management
          workflows will be wired here next.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ADMIN_PANELS.map(({ title, description, icon: Icon }) => (
          <div key={title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
            <Icon className="h-5 w-5 text-sky-400" />
            <h2 className="mt-3 text-base font-semibold text-white">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
