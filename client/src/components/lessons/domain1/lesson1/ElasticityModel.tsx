import { useEffect, useRef, useState } from 'react';
import { ELASTICITY_STEPS } from '../../../../data/domain1/elasticitySteps';
import '../../../../styles/scaling-animations.css';
import { ElasticityWaveChart } from './ElasticityWaveChart';
import { ServerRackGraphic } from '../../../common/ServerRackGraphic';

const TOTAL_SLOTS = [1, 2, 3, 4];
const TOTAL_LOOPS = 2;

// Interactive Elasticity day-cycle model showing demand wave, Auto Scaling fleet, and live hourly cost.
export function ElasticityModel() {
  const [stepIdx, setStepIdx] = useState(2);
  const [running, setRunning] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const handleSelectStep = (index: number) => {
    clearTimers();
    setRunning(false);
    setStepIdx(index);
  };

  const handleSimulate = () => {
    clearTimers();
    if (running) {
      setRunning(false);
      return;
    }

    setRunning(true);
    const scheduled: number[] = [];
    const stepMs = 850;
    const loopPauseMs = 1000;
    const cycleMs = ELASTICITY_STEPS.length * stepMs + loopPauseMs;

    for (let loop = 0; loop < TOTAL_LOOPS; loop++) {
      const base = loop * cycleMs;
      ELASTICITY_STEPS.forEach((_, idx) => {
        scheduled.push(window.setTimeout(() => setStepIdx(idx), base + idx * stepMs));
      });
    }

    scheduled.push(window.setTimeout(() => setRunning(false), TOTAL_LOOPS * cycleMs - loopPauseMs + 400));
    timersRef.current = scheduled;
  };

  const current = ELASTICITY_STEPS[stepIdx];
  const savedPerHour = 4 - current.hourlyCost;

  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-[#16191f]">Elasticity</h2>
        <button
          type="button"
          onClick={handleSimulate}
          className={`rounded-[4px] border px-3.5 py-1 text-xs font-bold transition-colors ${
            running
              ? 'border-[#232f3e] bg-[#232f3e] text-white'
              : 'border-[#d5dbdb] bg-white text-[#16191f] hover:border-[#879596]'
          }`}
        >
          {running ? 'Stop simulation' : 'Simulate day cycle'}
        </button>
      </div>

      <div className="mt-4 grid gap-4 rounded-[6px] border border-[#d5dbdb] bg-white p-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ElasticityWaveChart activeIdx={stepIdx} onSelectStep={handleSelectStep} />
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4 lg:col-span-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#16191f]">
              {current.time} · {current.label}
            </span>
            <span className="rounded-[4px] border border-[#d5dbdb] bg-white px-2 py-0.5 font-bold text-[#1d8102]">
              ${current.hourlyCost}/hr {savedPerHour > 0 ? `(saves $${savedPerHour}/hr)` : '(peak)'}
            </span>
          </div>

          <div className="my-3 grid grid-cols-4 gap-2">
            {TOTAL_SLOTS.map((slot) => {
              const active = slot <= current.servers;
              return (
                <div
                  key={slot}
                  className={`flex h-20 flex-col items-center justify-center rounded-[6px] border text-center transition-all duration-400 ${
                    active
                      ? 'aws-server-reproduce border-[#005276] bg-[#232f3e] text-white shadow-sm'
                      : 'border-dashed border-[#aab7b8] bg-white text-[#879596]'
                  }`}
                >
                  {active ? (
                    <>
                      <ServerRackGraphic accentColor="#ff9900" sizeClass="h-6 w-6" />
                      <span className="mt-1 text-[10px] font-bold">On #{slot}</span>
                    </>
                  ) : (
                    <span className="text-[10px] font-semibold">Off · $0</span>
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-[11px] font-semibold text-[#545b64]">{current.statusNote}</p>
        </div>
      </div>

      <div className="mt-4 rounded-[6px] border border-[#eaeded] bg-white p-4">
        <p className="text-xs leading-relaxed text-[#16191f]">
          <strong>Elasticity</strong> uses automation (like AWS Auto Scaling) to match your server capacity to real-time
          demand. When traffic spikes, AWS launches extra servers automatically so your app stays fast. When traffic
          drops, AWS shuts down unused servers so you never pay for idle capacity.
        </p>
      </div>
    </div>
  );
}
