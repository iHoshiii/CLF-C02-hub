import type { PublicSection } from '../types/aws';

interface PublicHeaderProps {
  activeSection: PublicSection;
  onSelectSection: (section: PublicSection) => void;
}

const NAV_ITEMS: { id: PublicSection; label: string }[] = [
  { id: 'track', label: 'Study Track' },
  { id: 'reviewers', label: 'Reviewers' },
  { id: 'exam', label: 'Practice Exam' },
];

// Minimal public navigation bar with no admin switcher or debug status badges.
export function PublicHeader({ activeSection, onSelectSection }: PublicHeaderProps) {
  return (
    <header className="border-b border-[#e4e4de] bg-[#fafaf7]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => onSelectSection('track')}
          className="flex items-baseline gap-3 text-left"
        >
          <span className="border border-[#181816] px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#181816]">
            CLF-C02
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#181816]">
            Cloud Practitioner Ledger
          </span>
        </button>

        <nav className="flex items-center gap-6" aria-label="Study hub sections">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`border-b-2 pb-1 text-sm transition-colors ${
                  isActive
                    ? 'border-[#c2570b] font-medium text-[#181816]'
                    : 'border-transparent text-[#5c5c56] hover:text-[#181816]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onSelectSection('submit')}
            className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
              activeSection === 'submit'
                ? 'border-[#181816] bg-[#181816] text-[#fafaf7]'
                : 'border-[#cfcfc7] bg-white text-[#181816] hover:border-[#181816]'
            }`}
          >
            + Submit Note
          </button>
        </nav>
      </div>
    </header>
  );
}
