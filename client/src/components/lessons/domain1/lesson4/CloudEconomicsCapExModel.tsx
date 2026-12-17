import { useState } from 'react';

const TRAFFIC_MODES = [
  { id: 'low', label: 'Low Traffic', awsPercent: 25, awsBill: '$250 / mo', wastedNote: '75% of hardware sitting idle, still paying full fixed cost' },
  { id: 'normal', label: 'Normal', awsPercent: 55, awsBill: '$550 / mo', wastedNote: '45% extra headroom sitting idle on fixed servers' },
  { id: 'peak', label: 'Peak Traffic', awsPercent: 95, awsBill: '$950 / mo', wastedNote: 'Near capacity limit (risk of crashes if traffic spikes higher)' },
] as const;

const TCO_PARTS = [
  { label: 'Capital expenses (CapEx)', detail: 'Big upfront purchases for servers, storage, and data centers.' },
  { label: 'Operational expenses (OpEx)', detail: 'Ongoing bills like electricity, cooling, internet, and rent.' },
  { label: 'Labor costs', detail: 'Paying IT staff to set up, patch, monitor, and repair hardware.' },
  { label: 'Software licensing', detail: 'Paying for operating systems, databases, and software rights.' },
];

// Interactive side-by-side comparison of On-Premises TCO/CapEx vs AWS pay-as-you-go OpEx.
export function CloudEconomicsCapExModel() {
  const [modeIdx, setModeIdx] = useState(0);
  const mode = TRAFFIC_MODES[modeIdx];

  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-[#16191f]">TCO &amp; CapEx vs. OpEx</h2>
        <div className="flex items-center gap-1.5" role="group" aria-label="Traffic load level">
          {TRAFFIC_MODES.map((item, idx) => {
            const active = idx === modeIdx;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setModeIdx(idx)}
                className={`rounded-[4px] border px-3 py-1 text-xs font-bold transition-colors ${
                  active
                    ? 'border-[#232f3e] bg-[#232f3e] text-white'
                    : 'border-[#d5dbdb] bg-white text-[#545b64] hover:border-[#879596] hover:text-[#16191f]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
          <div className="h-[3px] w-full bg-[#d13212]" />
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#16191f]">On-Premises Data Center (CapEx)</h3>
              <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[11px] font-bold text-[#d13212]">
                Fixed · $1,000 / mo
              </span>
            </div>

            <div className="mt-3 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-3.5">
              <div className="flex justify-between text-[11px] font-semibold text-[#545b64]">
                <span>Monthly spend (fixed upfront hardware)</span>
                <span className="font-bold text-[#16191f]">100%</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-[2px] bg-[#eaeded]">
                <div className="h-full w-full bg-[#d13212]" />
              </div>
              <p className="mt-2 text-[11px] font-semibold text-[#545b64]">{mode.wastedNote}</p>
            </div>

            <div className="mt-4 border-t border-[#eaeded] pt-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#545b64]">
                Total Cost of Ownership (TCO) includes
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-snug text-[#414d5c]">
                {TCO_PARTS.map((part) => (
                  <li key={part.label}>
                    <strong className="text-[#16191f]">{part.label}</strong> ({part.detail})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
          <div className="h-[3px] w-full bg-[#1d8102]" />
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#16191f]">AWS Cloud (OpEx)</h3>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[11px] font-bold text-[#1d8102]">
                  Variable · {mode.awsBill}
                </span>
              </div>

              <div className="mt-3 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-3.5">
                <div className="flex justify-between text-[11px] font-semibold text-[#545b64]">
                  <span>Monthly spend (pay-as-you-go usage)</span>
                  <span className="font-bold text-[#1d8102]">{mode.awsPercent}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-[2px] bg-[#eaeded]">
                  <div
                    style={{ width: `${mode.awsPercent}%` }}
                    className="h-full bg-[#1d8102] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <p className="mt-2 text-[11px] font-semibold text-[#1d8102]">
                  Bill rises and drops automatically with real usage (like an electricity bill)
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-[#eaeded] pt-3 text-xs leading-relaxed text-[#414d5c]">
              <p>
                <strong className="text-[#16191f]">No upfront hardware buy.</strong> Trade big fixed Capital Expenses
                (CapEx) for flexible Operational Expenses (OpEx).
              </p>
              <p>
                <strong className="text-[#16191f]">Hidden physical overhead absorbed.</strong> Power, cooling, rent, and
                hardware repairs are rolled into one simple pay-as-you-go bill.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
