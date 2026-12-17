import { WELL_ARCHITECTED_PILLARS } from '../../../../data/domain1/wellArchitectedPillars';

// Pure-learning 2x3 visual reference mapping each pillar to its core question and real AWS tools.
export function WellArchitectedGuideCards() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">How Each Pillar Shows Up in AWS</h2>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {WELL_ARCHITECTED_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white"
          >
            <div style={{ backgroundColor: pillar.color }} className="h-[3px] w-full" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-bold text-[#16191f]">{pillar.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#414d5c]">{pillar.coreQuestion}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#eaeded] pt-3">
                {pillar.awsTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] px-2 py-0.5 text-[11px] font-semibold text-[#545b64]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
