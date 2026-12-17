import { useEffect, useRef, useState } from 'react';
import { ServerRackGraphic } from '../../../common/ServerRackGraphic';

const STAGES = [
  { label: 'Small', specs: '2 vCPU · 2 GB', box: 'h-20 w-24', icon: 'h-7 w-7' },
  { label: 'Medium', specs: '4 vCPU · 16 GB', box: 'h-24 w-36', icon: 'h-9 w-9' },
  { label: 'Large', specs: '16 vCPU · 64 GB', box: 'h-28 w-48', icon: 'h-11 w-11' },
];

const TOTAL_LOOPS = 3;

// Vertical Scaling panel defaulting to Large + description, looping Small -> Medium -> Large 3x on click.
export function VerticalScalingPanel() {
  const [stageIdx, setStageIdx] = useState(2);
  const [loopNum, setLoopNum] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const handleClick = () => {
    clearTimers();
    if (loopNum > 0) {
      setStageIdx(2);
      setLoopNum(0);
      return;
    }

    const scheduled: number[] = [];
    const cycleMs = 2000;

    for (let i = 0; i < TOTAL_LOOPS; i++) {
      const base = i * cycleMs;
      scheduled.push(
        window.setTimeout(() => {
          setLoopNum(i + 1);
          setStageIdx(0);
        }, base),
        window.setTimeout(() => setStageIdx(1), base + 500),
        window.setTimeout(() => setStageIdx(2), base + 1000)
      );
    }

    scheduled.push(window.setTimeout(() => setLoopNum(0), (TOTAL_LOOPS - 1) * cycleMs + 1400));
    timersRef.current = scheduled;
  };

  const current = STAGES[stageIdx];
  const running = loopNum > 0;

  return (
    <div className="flex flex-col rounded-[6px] border border-[#d5dbdb] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-[#16191f]">Vertical Scaling (Scaling Up)</h3>
        <span className="rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] px-2 py-0.5 text-[11px] font-bold text-[#545b64]">
          {current.label} · 1 Server
        </span>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className="group mt-4 flex h-44 w-full cursor-pointer flex-col items-center justify-center rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4 transition-colors hover:border-[#879596]"
      >
        <div
          className={`${current.box} ${running ? 'aws-server-flash' : ''} flex flex-col items-center justify-center rounded-[8px] border border-[#ec7211] bg-[#232f3e] px-3 text-white shadow-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]`}
        >
          <ServerRackGraphic accentColor="#ff9900" sizeClass={current.icon} />
          <span className="mt-1 text-xs font-bold">{current.label}</span>
          <span className="text-[10px] text-[#d5dbdb]">{current.specs}</span>
        </div>

        <span className="mt-3 text-[11px] font-semibold text-[#545b64]">
          {running ? current.label : 'Click server to simulate'}
        </span>
      </button>

      <div className="mt-4 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4">
        <p className="text-xs leading-relaxed text-[#16191f]">
          <strong>Vertical Scaling</strong> upgrades one single server to a bigger size (more CPU and RAM) as demand
          grows. It needs no code changes and no load balancer, making it simple for startups, testing, and early
          prototypes, though resizing causes a brief pause and costs more at larger sizes.
        </p>
      </div>
    </div>
  );
}
