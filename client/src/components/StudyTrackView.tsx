import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { AwsDomain, PublicSection } from '../types/aws';

interface StudyTrackViewProps {
  selectedDomain: AwsDomain;
  domainEnterClass: string;
  onSelectDomain: (domain: AwsDomain) => void;
  onSelectSection: (section: PublicSection) => void;
}

// Pure Cloudscape Visual Refresh side-nav and detail container for the 4 CLF-C02 domains.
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
        className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-4"
      >
        <div>
          <div className="aws-card-header px-5 py-3.5 text-sm font-bold text-[#0f141a]">Exam domains</div>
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
                      ? 'bg-[#f0fbff] text-[#006ce0]'
                      : 'text-[#414d5c] hover:bg-[#f8f9fa] hover:pl-6 hover:text-[#0f141a]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-[#5f6b7a]">{domain.code}</p>
                    <p className="text-sm font-bold 2xl:text-[15px]">{domain.label}</p>
                  </div>
                  <span className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-xs font-bold text-[#0f141a]">
                    {domain.weight}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="aws-card-footer px-5 py-3 text-xs font-semibold text-[#5f6b7a]">
          Published reviewers: 0
        </div>
      </nav>

      <section
        key={activeDomain.id}
        className={`${domainEnterClass} aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-8`}
      >
        <div>
          <div className="aws-card-header flex flex-wrap items-center justify-between gap-2 px-6 py-4 2xl:px-7">
            <div>
              <h1 className="text-xl font-bold text-[#0f141a] 2xl:text-2xl">{activeDomain.label}</h1>
              <p className="mt-0.5 text-xs text-[#5f6b7a] 2xl:text-sm">
                {activeDomain.code} ({activeDomain.weight}% of scored exam)
              </p>
            </div>
            <span className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-3 py-1 text-xs font-bold text-[#5f6b7a]">
              0 notes
            </span>
          </div>

          <div className="px-6 pt-4 2xl:px-7 2xl:pt-5">
            <p className="text-sm leading-relaxed text-[#414d5c] 2xl:text-base">{activeDomain.summary}</p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {activeDomain.examples.map((topic) => (
                <span
                  key={topic}
                  className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-1 text-xs font-semibold text-[#414d5c]"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-[12px] border border-[#e9ebed] bg-[#f8f9fa] p-5">
              <p className="text-sm font-bold text-[#0f141a] 2xl:text-base">
                No reviewers added for {activeDomain.label} yet
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5f6b7a] 2xl:text-sm">
                Once you begin reviewing and add Markdown notes for this domain, they will list here in order
                with Planned, InProgress, and Completed statuses.
              </p>
            </div>
          </div>
        </div>

        <div className="aws-card-footer flex shrink-0 items-center justify-between px-6 py-3.5 text-sm 2xl:px-7 2xl:py-4">
          <span className="text-xs text-[#5f6b7a]">Official track and approved community notes</span>
          <button
            type="button"
            onClick={() => onSelectSection('submit')}
            className="text-xs font-bold text-[#006ce0] hover:text-[#0057b7] hover:underline 2xl:text-sm"
          >
            Contribute a community note
          </button>
        </div>
      </section>
    </div>
  );
}
