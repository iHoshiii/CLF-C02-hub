import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { AwsDomain, PublicSection } from '../types/aws';

interface StudyTrackViewProps {
  selectedDomain: AwsDomain;
  domainEnterClass: string;
  onSelectDomain: (domain: AwsDomain) => void;
  onSelectSection: (section: PublicSection) => void;
}

// Cloudscape side-nav + detail container layout with top-to-bottom / bottom-to-top transitions.
export function StudyTrackView({
  selectedDomain,
  domainEnterClass,
  onSelectDomain,
  onSelectSection,
}: StudyTrackViewProps) {
  const activeDomain = CLF_C02_DOMAINS.find((d) => d.id === selectedDomain) ?? CLF_C02_DOMAINS[0];

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <nav
        aria-label="Study track domains"
        className="flex min-h-0 flex-col justify-between overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-4"
      >
        <div>
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-5 py-3 text-sm font-bold text-[#16191f]">
            Exam domains
          </div>
          <div className="divide-y divide-[#e9ebed]">
            {CLF_C02_DOMAINS.map((domain) => {
              const active = domain.id === activeDomain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => onSelectDomain(domain.id)}
                  className={`flex w-full items-center justify-between px-5 py-3 text-left transition-all duration-150 active:scale-[0.99] 2xl:py-4 ${
                    active
                      ? 'bg-[#f2f8fd] text-[#0972d3]'
                      : 'text-[#414d5c] hover:bg-[#fafafa] hover:pl-6 hover:text-[#16191f]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#5f6b7a]">{domain.code}</p>
                    <p className="text-[15px] font-semibold">{domain.label}</p>
                  </div>
                  <span className="rounded-[4px] bg-[#f2f3f3] px-2.5 py-0.5 text-xs font-semibold text-[#16191f]">
                    {domain.weight}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#e9ebed] bg-[#fafafa] px-5 py-3.5 text-xs font-medium text-[#5f6b7a]">
          Published reviewers: 0
        </div>
      </nav>

      <section
        key={activeDomain.id}
        className={`${domainEnterClass} flex min-h-0 flex-col justify-between overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-8`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e9ebed] bg-[#fafafa] px-6 py-3.5 2xl:px-7 2xl:py-4">
            <div>
              <h1 className="text-xl font-bold text-[#16191f] 2xl:text-2xl">{activeDomain.label}</h1>
              <p className="mt-0.5 text-xs text-[#5f6b7a] 2xl:text-sm">
                {activeDomain.code} ({activeDomain.weight}% of scored exam)
              </p>
            </div>
            <span className="rounded-[4px] border border-[#d5dbdb] bg-white px-3 py-1 text-xs font-semibold text-[#5f6b7a]">
              0 notes
            </span>
          </div>

          <div className="px-6 pt-4 2xl:px-7 2xl:pt-5">
            <p className="text-sm leading-relaxed text-[#414d5c] 2xl:text-base">{activeDomain.summary}</p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {activeDomain.examples.map((topic) => (
                <span
                  key={topic}
                  className="rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] px-2.5 py-1 text-xs font-medium text-[#16191f]"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-[6px] border border-[#e9ebed] bg-[#fafafa] p-5">
              <p className="text-sm font-bold text-[#16191f] 2xl:text-base">
                No reviewers added for {activeDomain.label} yet
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5f6b7a] 2xl:text-sm">
                Once you begin reviewing and add Markdown notes for this domain, they will list here in order
                with Planned, InProgress, and Completed statuses.
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-[#e9ebed] bg-[#fafafa] px-6 py-3.5 text-sm 2xl:px-7 2xl:py-4">
          <span className="text-xs text-[#5f6b7a]">Official track and approved community notes</span>
          <button
            type="button"
            onClick={() => onSelectSection('submit')}
            className="font-semibold text-[#0972d3] hover:underline"
          >
            Contribute a community note
          </button>
        </div>
      </section>
    </div>
  );
}
