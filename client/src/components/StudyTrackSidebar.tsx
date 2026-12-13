import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { ReviewerNote } from '../types/api';
import type { AwsDomain } from '../types/aws';

interface StudyTrackSidebarProps {
  activeDomainId: AwsDomain;
  notes: ReviewerNote[];
  onSelectDomain: (domain: AwsDomain) => void;
}

// Left-hand domain selector listing live approved reviewer counts per CLF-C02 domain.
export function StudyTrackSidebar({ activeDomainId, notes, onSelectDomain }: StudyTrackSidebarProps) {
  return (
    <nav
      aria-label="Study track domains"
      className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-4"
    >
      <div>
        <div className="aws-card-header px-5 py-3.5 text-sm font-bold text-[#0f141a]">Exam domains</div>
        <div className="divide-y divide-[#e9ebed]">
          {CLF_C02_DOMAINS.map((domain) => {
            const active = domain.id === activeDomainId;
            const count = notes.filter((n) => n.awsDomain === domain.id).length;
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
                  <p className="text-xs font-semibold text-[#5f6b7a]">
                    {domain.code} ({domain.weight}%)
                  </p>
                  <p className="text-sm font-bold 2xl:text-[15px]">{domain.label}</p>
                </div>
                <span className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-xs font-bold text-[#0f141a]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="aws-card-footer px-5 py-3 text-xs font-semibold text-[#5f6b7a]">
        Published reviewers: {notes.length}
      </div>
    </nav>
  );
}
