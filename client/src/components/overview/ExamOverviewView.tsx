import { useDirectionalState } from '../../hooks/useDirectionalState';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator';
import type { AwsDomain, OverviewTab, PublicSection } from '../../types/aws';
import { OverviewAboutTab } from './OverviewAboutTab';
import { OverviewDomainsTab } from './OverviewDomainsTab';
import { OverviewSampleTab } from './OverviewSampleTab';
import { OverviewTrapsTab } from './OverviewTrapsTab';

interface ExamOverviewViewProps {
  onOpenDomainTrack: (domain: AwsDomain) => void;
  onSelectSection: (section: PublicSection) => void;
}

const SUB_TABS: { id: OverviewTab; label: string }[] = [
  { id: 'about', label: 'About CLF-C02' },
  { id: 'domains', label: 'Exam domains' },
  { id: 'sample', label: 'Sample question' },
  { id: 'traps', label: 'Common traps' },
];

const TAB_ORDER: readonly OverviewTab[] = ['about', 'domains', 'sample', 'traps'];

// Pure Cloudscape underline tab bar (#006ce0 active bar) with directional left/right motion.
export function ExamOverviewView({ onOpenDomainTrack, onSelectSection }: ExamOverviewViewProps) {
  const tab = useDirectionalState(TAB_ORDER, 'about', 'horizontal');
  const { containerRef, registerItem, rect } = useSlidingIndicator(tab.value);

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-hidden 2xl:gap-4">
      <div
        ref={containerRef}
        className="relative flex shrink-0 items-center gap-6 border-b border-[#d5dbdb]"
        role="tablist"
        aria-label="Exam overview sections"
      >
        {SUB_TABS.map((item) => {
          const active = tab.value === item.id;
          return (
            <button
              key={item.id}
              ref={registerItem(item.id)}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => tab.setValue(item.id)}
              className={`pb-2.5 text-sm font-bold transition-colors duration-200 active:scale-[0.98] ${
                active ? 'text-[#006ce0]' : 'text-[#5f6b7a] hover:text-[#0f141a]'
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
          className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-[#006ce0] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </div>

      <div key={tab.value} className={`${tab.enterClass} min-h-0 flex-1 overflow-hidden`}>
        {tab.value === 'about' && (
          <OverviewAboutTab onSelectOverviewTab={tab.setValue} onSelectSection={onSelectSection} />
        )}
        {tab.value === 'domains' && <OverviewDomainsTab onOpenDomainTrack={onOpenDomainTrack} />}
        {tab.value === 'sample' && <OverviewSampleTab />}
        {tab.value === 'traps' && <OverviewTrapsTab />}
      </div>
    </div>
  );
}
