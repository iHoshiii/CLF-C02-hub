import { EXAM_TRAPS } from '../../data/clfC02Overview';

// Pure Cloudscape Visual Refresh data table and info alert for confused AWS service pairs.
export function OverviewTrapsTab() {
  return (
    <div className="flex h-full min-h-0 flex-col justify-between gap-3 2xl:gap-4">
      <div className="aws-card overflow-hidden">
        <div className="grid grid-cols-12 border-b border-[#d5dbdb] bg-[#f8f9fa] px-5 py-3 text-xs font-bold text-[#414d5c] 2xl:px-6 2xl:py-3.5">
          <span className="col-span-4">Common service pair</span>
          <span className="col-span-8">Key exam distinction</span>
        </div>

        <div className="aws-stagger divide-y divide-[#e9ebed]">
          {EXAM_TRAPS.map((trap) => (
            <div
              key={trap.pair}
              className="grid grid-cols-12 items-baseline px-5 py-3.5 transition-colors duration-150 hover:bg-[#f8f9fa] 2xl:px-6 2xl:py-5"
            >
              <p className="col-span-4 pr-4 text-sm font-bold text-[#0f141a] 2xl:text-base">{trap.pair}</p>
              <p className="col-span-8 text-xs leading-relaxed text-[#414d5c] 2xl:text-[15px]">
                {trap.distinction}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="aws-alert-info flex shrink-0 items-start gap-2.5 px-5 py-3.5 text-xs text-[#0f141a] 2xl:px-6 2xl:text-sm">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#006ce0] text-[10px] font-bold text-white">
          i
        </span>
        <p>
          <strong>Exam tip:</strong> Eliminate options tied to the wrong responsibility layer or storage model
          first before deciding between two similar AWS services.
        </p>
      </div>
    </div>
  );
}
