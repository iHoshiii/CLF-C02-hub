import { useState } from 'react';
import { CAF_PHASES } from '../../../../data/domain1/awsCafData';
import { CafPerspectivesPanel } from './CafPerspectivesPanel';

// Interactive AWS CAF journey roadmap stepping through Project -> Foundation -> Migration -> Reinvention.
export function AwsCafModel() {
  const [phaseIdx, setPhaseIdx] = useState(0);

  const handleNext = () => {
    setPhaseIdx((prev) => (prev + 1) % CAF_PHASES.length);
  };

  const current = CAF_PHASES[phaseIdx];
  const isLast = phaseIdx === CAF_PHASES.length - 1;
  const progressPercent = (phaseIdx / (CAF_PHASES.length - 1)) * 100;

  return (
    <div className="mb-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-[#16191f]">AWS Cloud Adoption Framework (CAF)</h2>
        <button
          type="button"
          onClick={handleNext}
          className="rounded-[4px] border border-[#d5dbdb] bg-white px-4 py-1 text-xs font-bold text-[#16191f] transition-colors hover:border-[#879596] hover:bg-[#fafafa] active:scale-[0.97]"
        >
          {isLast ? 'Restart' : 'Next'}
        </button>
      </div>

      <div className="mt-4 rounded-[6px] border border-[#d5dbdb] bg-white p-5">
        <div className="relative pt-2">
          <div className="absolute left-[12.5%] right-[12.5%] top-6 h-[3px] bg-[#eaeded]" aria-hidden="true">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-[#ec7211] transition-[width] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>

          <div className="relative grid grid-cols-4 gap-2">
            {CAF_PHASES.map((phase, idx) => {
              const reached = idx <= phaseIdx;
              const isCurrent = idx === phaseIdx;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setPhaseIdx(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="group flex flex-col items-center text-center outline-none"
                >
                  <span
                    style={reached ? { backgroundColor: phase.color, borderColor: phase.color } : undefined}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-400 ${
                      isCurrent
                        ? 'scale-110 text-white shadow-sm'
                        : reached
                          ? 'text-white'
                          : 'border-[#aab7b8] bg-white text-[#545b64] group-hover:border-[#16191f]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`mt-2 text-xs font-bold transition-colors ${
                      isCurrent ? 'text-[#16191f]' : 'text-[#545b64] group-hover:text-[#16191f]'
                    }`}
                  >
                    {phase.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={current.id}
          className="aws-panel-enter mt-5 grid gap-4 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4 md:grid-cols-2 md:divide-x md:divide-[#eaeded]"
        >
          <div>
            <p style={{ color: current.color }} className="text-xs font-bold uppercase tracking-wide">
              Phase {phaseIdx + 1} · {current.name}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#16191f]">{current.summary}</p>
          </div>
          <div className="md:pl-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[#545b64]">Real-World Example</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#414d5c]">{current.example}</p>
          </div>
        </div>
      </div>

      <CafPerspectivesPanel />
    </div>
  );
}
