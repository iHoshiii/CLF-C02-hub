import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import type { PublicSection } from '../types/aws';

interface PublicHeaderProps {
  activeSection: PublicSection;
  onSelectSection: (section: PublicSection) => void;
}

const NAV_ITEMS: { id: PublicSection; label: string }[] = [
  { id: 'overview', label: 'Exam Overview' },
  { id: 'track', label: 'Study Track' },
  { id: 'exam', label: 'Practice Exam' },
];

// Pure AWS Console Visual Refresh top navigation bar (#0f1b2a) with gliding orange underline.
export function PublicHeader({ activeSection, onSelectSection }: PublicHeaderProps) {
  const { containerRef, registerItem, rect } = useSlidingIndicator(activeSection);

  return (
    <header className="h-14 shrink-0 border-b border-[#414d5c] bg-[#0f1b2a] text-[#fbfbfb]">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onSelectSection('overview')}
          className="text-left text-base font-bold tracking-tight text-[#fbfbfb] transition-transform duration-150 active:scale-[0.97] sm:text-lg"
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
                    isActive ? 'text-white' : 'text-[#d1d5db] hover:text-white'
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

          <button
            type="button"
            onClick={() => onSelectSection('submit')}
            className={`rounded-[20px] border-2 px-4 py-1 text-xs font-bold transition-all duration-150 active:scale-[0.96] sm:text-sm ${
              activeSection === 'submit'
                ? 'border-[#ff9900] bg-[#ff9900] text-[#0f141a]'
                : 'border-[#7d8998] bg-transparent text-[#fbfbfb] hover:border-white'
            }`}
          >
            Submit note
          </button>
        </nav>
      </div>
    </header>
  );
}
