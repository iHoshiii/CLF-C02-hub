import type { AwsDomain, TrackStatus } from '../types/aws';

interface TrackEntry {
  order: number;
  title: string;
  domain: AwsDomain;
  status: TrackStatus;
  scope: string;
}

interface StudyTrackViewProps {
  selectedDomain: AwsDomain | 'All';
  onOpenReviewers: () => void;
}

const SAMPLE_TRACK: TrackEntry[] = [
  {
    order: 1,
    title: 'Cloud Value Proposition & Six Advantages',
    domain: 'CloudConcepts',
    status: 'Completed',
    scope: 'CapEx vs OpEx, agility, elasticity, global reach',
  },
  {
    order: 2,
    title: 'AWS Well-Architected Framework (6 Pillars)',
    domain: 'CloudConcepts',
    status: 'InProgress',
    scope: 'Operational excellence, security, reliability, cost, sustainability',
  },
  {
    order: 3,
    title: 'Shared Responsibility Model & IAM Fundamentals',
    domain: 'Security',
    status: 'Planned',
    scope: 'Users, roles, policies, MFA, root account hardening',
  },
  {
    order: 4,
    title: 'Core Compute, Storage & Global Infrastructure',
    domain: 'Technology',
    status: 'Planned',
    scope: 'Regions, AZs, Edge Locations, EC2, Lambda, S3 classes',
  },
  {
    order: 5,
    title: 'AWS Pricing Models, Budgets & Support Plans',
    domain: 'Billing',
    status: 'Planned',
    scope: 'On-Demand, Savings Plans, Reserved, Spot, Trusted Advisor',
  },
];

const STATUS_STYLE: Record<TrackStatus, { tag: string; className: string }> = {
  Completed: { tag: 'DONE', className: 'border-[#1f6e43]/30 text-[#1f6e43]' },
  InProgress: { tag: 'ACTIVE', className: 'border-[#c2570b]/40 text-[#c2570b]' },
  Planned: { tag: 'PLANNED', className: 'border-[#d4d4cc] text-[#767670]' },
};

// Editorial ledger table for the Official CLF-C02 Study Track.
export function StudyTrackView({ selectedDomain, onOpenReviewers }: StudyTrackViewProps) {
  const entries =
    selectedDomain === 'All'
      ? SAMPLE_TRACK
      : SAMPLE_TRACK.filter((entry) => entry.domain === selectedDomain);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#181816]">Official Study Track</h2>
          <p className="mt-1 text-sm text-[#5c5c56]">
            Ordered CLF-C02 milestones published from the admin curriculum.
          </p>
        </div>
        <span className="font-mono text-xs text-[#767670]">
          {entries.length} {entries.length === 1 ? 'module' : 'modules'} shown
        </span>
      </div>

      <div className="border border-[#e4e4de] bg-white">
        <div className="grid grid-cols-12 border-b border-[#e4e4de] bg-[#f5f5f0] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#767670]">
          <span className="col-span-2 sm:col-span-1">#</span>
          <span className="col-span-7 sm:col-span-8">Topic</span>
          <span className="col-span-3 text-right">Status</span>
        </div>

        {entries.map((entry) => {
          const style = STATUS_STYLE[entry.status];
          return (
            <button
              key={entry.order}
              type="button"
              onClick={onOpenReviewers}
              className="grid w-full grid-cols-12 items-start border-b border-[#ecece7] px-4 py-4 text-left transition-colors last:border-b-0 hover:bg-[#fafaf7]"
            >
              <span className="col-span-2 pt-0.5 font-mono text-xs text-[#85857d] sm:col-span-1">
                {String(entry.order).padStart(2, '0')}
              </span>
              <div className="col-span-7 pr-3 sm:col-span-8">
                <p className="font-serif text-base font-medium text-[#181816]">{entry.title}</p>
                <p className="mt-0.5 text-xs text-[#696962]">{entry.scope}</p>
              </div>
              <div className="col-span-3 flex justify-end pt-0.5">
                <span className={`border px-2 py-0.5 font-mono text-[10px] tracking-wider ${style.className}`}>
                  {style.tag}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
