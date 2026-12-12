import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PARAGRAPHS,
  EXAM_DAY_NOTES,
  EXAM_FACTS,
  OFFICIAL_RESOURCES,
} from '../../data/clfC02Overview';
import type { OverviewTab, PublicSection } from '../../types/aws';

interface OverviewAboutTabProps {
  onSelectOverviewTab: (tab: OverviewTab) => void;
  onSelectSection: (section: PublicSection) => void;
}

// Responsive Cloudscape About CLF-C02 layout sized cleanly for 100%-zoom viewports with zero overlap.
export function OverviewAboutTab({ onSelectOverviewTab, onSelectSection }: OverviewAboutTabProps) {
  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-12 2xl:gap-5">
      <div className="flex min-h-0 flex-col overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-7">
        <div className="shrink-0 border-b border-[#e9ebed] bg-[#fafafa] px-6 py-3.5 2xl:px-7 2xl:py-4">
          <h1 className="text-xl font-bold tracking-tight text-[#16191f] 2xl:text-2xl">
            AWS Certified Cloud Practitioner (CLF-C02)
          </h1>
          <p className="mt-0.5 text-xs text-[#5f6b7a] 2xl:text-sm">
            Foundational certification guide, scope, and exam format
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-hidden px-6 py-5 2xl:px-7 2xl:py-6">
          <div className="space-y-3.5 2xl:space-y-4">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-sm leading-relaxed text-[#16191f] 2xl:text-[15px]'
                    : 'text-[13px] leading-relaxed text-[#414d5c] 2xl:text-sm'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid shrink-0 gap-4 border-t border-[#e9ebed] pt-4 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.title}>
                <p className="text-xs font-bold text-[#16191f] 2xl:text-sm">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5f6b7a]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-[#e9ebed] bg-[#fafafa] px-6 py-3.5 2xl:px-7 2xl:py-4">
          <button
            type="button"
            onClick={() => onSelectOverviewTab('domains')}
            className="rounded-[20px] bg-[#ec7211] px-5 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#d9610b] active:scale-[0.97] 2xl:text-sm"
          >
            Inspect 4 exam domains
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('track')}
            className="rounded-[20px] border border-[#0972d3] bg-white px-5 py-2 text-xs font-semibold text-[#0972d3] transition-all duration-150 hover:bg-[#f2f8fd] active:scale-[0.97] 2xl:text-sm"
          >
            Open study track
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-3 lg:col-span-5 2xl:gap-4">
        <div className="shrink-0 overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)]">
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-5 py-2.5 2xl:py-3">
            <h2 className="text-xs font-bold text-[#16191f] 2xl:text-sm">Exam details</h2>
          </div>
          <dl className="aws-stagger grid grid-cols-3 px-5 py-2.5 2xl:py-3">
            {EXAM_FACTS.map((fact) => (
              <div key={fact.label} className="py-1 pr-2 2xl:py-1.5">
                <dt className="text-[11px] font-medium text-[#5f6b7a] 2xl:text-xs">{fact.label}</dt>
                <dd className="mt-0.5 text-xs font-bold text-[#16191f] 2xl:text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="shrink-0 rounded-[8px] border-2 border-[#0972d3] bg-[#f2f8fd] px-5 py-3 2xl:py-4">
          <p className="text-xs font-bold text-[#16191f] 2xl:text-sm">Study priority</p>
          <p className="mt-1 text-xs leading-snug text-[#414d5c] 2xl:text-sm 2xl:leading-relaxed">
            Domains 2 (30%) and 3 (34%) account for <strong>64% of the scored exam</strong>. Spend most of
            your review time on Shared Responsibility, IAM, and core AWS services.
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)]">
          <div className="shrink-0 border-b border-[#e9ebed] bg-[#fafafa] px-5 py-2.5 2xl:py-3">
            <h2 className="text-xs font-bold text-[#16191f] 2xl:text-sm">Delivery &amp; official resources</h2>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 px-5 py-3 2xl:py-3.5">
            <ul className="list-disc space-y-1 pl-4 text-xs leading-snug text-[#414d5c]">
              {EXAM_DAY_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[#e9ebed] pt-2 text-xs">
              {OFFICIAL_RESOURCES.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0972d3] hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
