import type { WellArchitectedPillar } from '../data/wellArchitectedPillars';

interface WellArchitectedDetailCardProps {
  pillar: WellArchitectedPillar;
  onClose: () => void;
}

// Pop-in left card showing Simple Focus and Exam Keywords for the chosen pillar.
export function WellArchitectedDetailCard({ pillar, onClose }: WellArchitectedDetailCardProps) {
  return (
    <div
      key={pillar.id}
      className="aws-card-pop flex w-full flex-col justify-between overflow-hidden rounded-[8px] border border-[#d5dbdb] bg-white shadow-sm"
    >
      <div
        style={{ backgroundColor: pillar.color }}
        className="flex items-start justify-between gap-3 px-5 py-3.5 text-white"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide opacity-90">Selected pillar</p>
          <h3 className="mt-0.5 text-lg font-bold">{pillar.name}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pillar details"
          className="rounded-[4px] px-2 py-0.5 text-sm font-bold text-white/90 transition-colors hover:bg-black/15 hover:text-white"
        >
          ×
        </button>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#545b64]">Focus</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#16191f]">{pillar.simpleFocus}</p>
        </div>

        <div className="border-t border-[#eaeded] pt-4">
          <p className="text-xs font-bold uppercase tracking-wide text-[#545b64]">Keywords</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#414d5c]">
            {pillar.examKeywords.map((keyword) => (
              <li key={keyword}>{keyword}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
