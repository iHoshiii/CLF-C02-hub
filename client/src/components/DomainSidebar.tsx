import { CLF_C02_DOMAINS, type AwsDomain, type PublicSection } from '../types/aws';

interface DomainSidebarProps {
  selectedDomain: AwsDomain | 'All';
  onSelectDomain: (domain: AwsDomain | 'All') => void;
  onSelectSection: (section: PublicSection) => void;
}

// Editorial right-hand reference index for CLF-C02 domains and quick exam jump.
export function DomainSidebar({ selectedDomain, onSelectDomain, onSelectSection }: DomainSidebarProps) {
  return (
    <aside className="space-y-6">
      <div className="border border-[#e4e4de] bg-white p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#767670]">Domain Reference</p>
        <div className="mt-4 divide-y divide-[#ecece7]">
          {CLF_C02_DOMAINS.map((domain) => {
            const active = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => onSelectDomain(active ? 'All' : domain.id)}
                className={`block w-full py-3 text-left transition-colors first:pt-0 last:pb-0 ${
                  active ? 'text-[#c2570b]' : 'text-[#181816] hover:text-[#c2570b]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium">
                    <span className="mr-1.5 font-mono text-xs text-[#85857d]">{domain.code}</span>
                    {domain.label}
                  </span>
                  <span className="font-mono text-xs text-[#767670]">{domain.weight}%</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#696962]">{domain.summary}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border border-[#e4e4de] bg-[#f5f5f0] p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#767670]">Quick Drill</p>
        <p className="mt-2 font-serif text-lg font-medium text-[#181816]">Test recall before moving on.</p>
        <p className="mt-1 text-xs leading-relaxed text-[#5c5c56]">
          Mix domains or isolate weak areas with randomized multiple-choice questions and explanations.
        </p>
        <button
          type="button"
          onClick={() => onSelectSection('exam')}
          className="mt-4 w-full border border-[#181816] bg-[#181816] px-4 py-2 text-xs font-medium text-[#fafaf7] transition-colors hover:bg-[#363632]"
        >
          Open Exam Generator
        </button>
      </div>
    </aside>
  );
}
