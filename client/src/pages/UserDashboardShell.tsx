import { BookOpen, ClipboardCheck, Compass, Upload } from 'lucide-react';
import { CLF_C02_DOMAINS } from '../types/aws';
import { MarkdownPreview } from '../components/MarkdownPreview';

const SAMPLE_NOTE = `### CLF-C02 Readiness Shell
- **Official Study Track**: Ordered milestones (\`Planned\`, \`InProgress\`, \`Completed\`).
- **Reviewer Library**: Browse official and approved community Markdown notes.
- **Practice Exam Generator**: Randomized domain quizzes with instant explanations.`;

const FEATURE_MODULES = [
  {
    title: 'Official Study Track',
    description: 'Follow the curated CLF-C02 study roadmap and current progress statuses.',
    icon: Compass,
  },
  {
    title: 'Reviewer Library',
    description: 'Search and filter approved official and community Markdown study notes.',
    icon: BookOpen,
  },
  {
    title: 'Practice Exam Generator',
    description: 'Select domains and question count for timed drills with explanations.',
    icon: ClipboardCheck,
  },
  {
    title: 'Community Upload',
    description: 'Submit new Markdown reviewers into the moderated approval queue.',
    icon: Upload,
  },
];

// Public User Dashboard base shell rendered at "/".
export function UserDashboardShell() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">
          AWS Certified Cloud Practitioner (CLF-C02)
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Study Hub & Practice Exam Portal
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Public dashboard shell initialized. Interactive Study Track, Reviewer Library, Practice Exam Generator, and
          Community Submission workflows will connect to the ASP.NET Core 11 API in the next phase.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURE_MODULES.map(({ title, description, icon: Icon }) => (
          <div key={title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
            <Icon className="h-5 w-5 text-amber-400" />
            <h2 className="mt-3 text-base font-semibold text-white">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{description}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">CLF-C02 Exam Domains</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {CLF_C02_DOMAINS.map((domain) => (
              <div key={domain.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">{domain.label}</h3>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-medium text-amber-300">
                    {domain.weight}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{domain.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Markdown Renderer Check</p>
          <div className="mt-2">
            <MarkdownPreview content={SAMPLE_NOTE} />
          </div>
        </aside>
      </section>
    </main>
  );
}
