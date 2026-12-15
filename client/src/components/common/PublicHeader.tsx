import { useSlidingIndicator } from '../../hooks/useSlidingIndicator';
import type { PublicSection } from '../../types/aws';

interface PublicHeaderProps {
  activeSection: PublicSection;
  onSelectSection: (section: PublicSection) => void;
}

const NAV_ITEMS: { id: PublicSection; label: string }[] = [
  { id: 'overview', label: 'Exam Overview' },
  { id: 'track', label: 'Study Track' },
  { id: 'exam', label: 'Practice Exam' },
];

// Official AWS Squid Ink (#232f3e) top bar matching AWS Skill Builder and AWS Docs.
export function PublicHeader({ activeSection, onSelectSection }: PublicHeaderProps) {
  const { containerRef, registerItem, rect } = useSlidingIndicator(activeSection);

  return (
    <header className="h-14 shrink-0 border-b border-[#161e2d] bg-[#232f3e] text-white">
      <div className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6 2xl:px-8">
        <button
          type="button"
          onClick={() => onSelectSection('overview')}
          className="text-left text-base font-bold tracking-tight text-white transition-transform duration-150 active:scale-[0.97] sm:text-lg"
        >
          CLF-C02 Hub
        </button>

        <nav className="flex h-full items-center gap-4 sm:gap-7" aria-label="Primary navigation">
          <div ref={containerRef} className="relative flex h-full items-center gap-4 sm:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  ref={registerItem(item.id)}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`flex h-full items-center text-sm font-semibold transition-colors duration-150 active:scale-[0.97] ${
                    isActive ? 'text-white' : 'text-[#d5dbdb] hover:text-white'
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
              className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-[#ff9900] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
