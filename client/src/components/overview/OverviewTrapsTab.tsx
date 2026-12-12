import { EXAM_TRAPS } from '../../data/clfC02Overview';

// Cloudscape data table and info alert for commonly confused AWS services.
export function OverviewTrapsTab() {
  return (
    <div className="flex h-full min-h-0 flex-col justify-between gap-3 2xl:gap-4">
      <div className="overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)]">
        <div className="grid grid-cols-12 border-b border-[#d5dbdb] bg-[#fafafa] px-5 py-2.5 text-xs font-bold text-[#414d5c] 2xl:px-6 2xl:py-3.5">
          <span className="col-span-4">Common service pair</span>
          <span className="col-span-8">Key exam distinction</span>
        </div>

        <div className="aws-stagger divide-y divide-[#e9ebed]">
          {EXAM_TRAPS.map((trap) => (
            <div
              key={trap.pair}
              className="grid grid-cols-12 items-baseline px-5 py-3.5 transition-colors duration-150 hover:bg-[#fafafa] 2xl:px-6 2xl:py-5"
            >
              <p className="col-span-4 pr-4 text-sm font-bold text-[#16191f] 2xl:text-base">{trap.pair}</p>
              <p className="col-span-8 text-xs leading-relaxed text-[#414d5c] 2xl:text-[15px]">
                {trap.distinction}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="shrink-0 rounded-[8px] border-2 border-[#0972d3] bg-[#f2f8fd] px-5 py-3 text-xs text-[#16191f] 2xl:px-6 2xl:py-4 2xl:text-sm">
        <strong>Exam tip:</strong> Eliminate options tied to the wrong responsibility layer or storage model
        first before deciding between two similar AWS services.
      </div>
    </div>
  );
}
