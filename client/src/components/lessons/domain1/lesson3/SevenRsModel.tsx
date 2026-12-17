import { useState } from 'react';
import { SEVEN_RS } from '../../../../data/domain1/sevenRsData';
import '../../../../styles/well-architected.css';
import { SevenRsStageVisual } from './SevenRsStageVisual';

function MeterBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-semibold text-[#545b64]">
        <span>{label}</span>
        <span className="text-[#16191f]">{value === 0 ? 'None' : `${value} / 4`}</span>
      </div>
      <div className="mt-1 flex gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            style={step <= value ? { backgroundColor: color } : undefined}
            className={`h-1.5 flex-1 rounded-[2px] transition-colors duration-300 ${
              step <= value ? '' : 'bg-[#eaeded]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// Interactive 7Rs of Cloud Migration visualizer comparing all seven AWS strategies side by side.
export function SevenRsModel() {
  const [selectedId, setSelectedId] = useState(SEVEN_RS[2].id);
  const active = SEVEN_RS.find((s) => s.id === selectedId) ?? SEVEN_RS[2];

  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">7Rs of Cloud Migration</h2>

      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {SEVEN_RS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(item.id)}
              style={isSelected ? { borderColor: item.color } : undefined}
              className={`flex flex-col items-center rounded-[6px] border px-2 py-2.5 text-center transition-all duration-200 ${
                isSelected
                  ? 'bg-[#232f3e] text-white shadow-sm'
                  : 'border-[#d5dbdb] bg-white text-[#16191f] hover:border-[#879596]'
              }`}
            >
              <span style={{ backgroundColor: item.color }} className="mb-1.5 h-2 w-2 rounded-full" />
              <span className="text-xs font-bold">{item.name}</span>
              <span className={`mt-0.5 text-[10px] ${isSelected ? 'text-[#d5dbdb]' : 'text-[#545b64]'}`}>
                {item.nickname}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-[6px] border border-[#d5dbdb] bg-white p-5">
        <SevenRsStageVisual strategy={active} />

        <div
          key={active.id}
          className="aws-panel-enter mt-4 grid gap-4 border-t border-[#eaeded] pt-4 lg:grid-cols-12"
        >
          <div className="space-y-2 lg:col-span-8">
            <p className="text-sm leading-relaxed text-[#16191f]">
              <strong>{active.name} ({active.nickname}):</strong> {active.meaning}
            </p>
            <p className="text-xs leading-relaxed text-[#545b64]">
              <strong>Example:</strong> {active.example}
            </p>
          </div>
          <div className="space-y-2.5 lg:col-span-4 lg:border-l lg:border-[#eaeded] lg:pl-4">
            <MeterBar label="Migration effort" value={active.effort} color="#ec7211" />
            <MeterBar label="Cloud-native benefit" value={active.cloudBenefit} color="#005276" />
          </div>
        </div>
      </div>
    </div>
  );
}
