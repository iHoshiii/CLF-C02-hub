import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator';
import type { ReviewerNote } from '../../types/api';
import type { AwsDomain } from '../../types/aws';

interface DomainTabBarProps {
  activeDomain: AwsDomain;
  notes: ReviewerNote[];
  onSelectDomain: (domain: AwsDomain) => void;
}

// Top AWS underline tab bar switching between the 4 official CLF-C02 domains.
export function DomainTabBar({ activeDomain, notes, onSelectDomain }: DomainTabBarProps) {
  const { containerRef, registerItem, rect } = useSlidingIndicator(activeDomain);

  return (
    <div
      ref={containerRef}
      className="relative flex shrink-0 items-center gap-6 border-b border-[#d5dbdb]"
      role="tablist"
      aria-label="CLF-C02 exam domains"
    >
      {CLF_C02_DOMAINS.map((domain) => {
        const active = domain.id === activeDomain;
        const count = notes.filter((n) => n.awsDomain === domain.id).length;
        return (
          <button
            key={domain.id}
            ref={registerItem(domain.id)}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectDomain(domain.id)}
            className={`pb-2.5 text-sm font-bold transition-colors duration-200 active:scale-[0.98] ${
              active ? 'text-[#16191f]' : 'text-[#545b64] hover:text-[#16191f]'
            }`}
          >
            {domain.label} ({count})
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
  );
}
