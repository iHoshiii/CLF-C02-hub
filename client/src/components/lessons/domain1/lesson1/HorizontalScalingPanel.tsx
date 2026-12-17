import { useEffect, useRef, useState } from 'react';
import { ServerRackGraphic } from '../../../common/ServerRackGraphic';

const TOTAL_LOOPS = 3;

// Horizontal Scaling panel defaulting to 4 servers + description, looping 1 -> 4 copies 3x on click.
export function HorizontalScalingPanel() {
  const [count, setCount] = useState(4);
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
      setCount(4);
      setLoopNum(0);
      return;
    }

    const scheduled: number[] = [];
    const cycleMs = 2140;

    for (let i = 0; i < TOTAL_LOOPS; i++) {
      const base = i * cycleMs;
      scheduled.push(
        window.setTimeout(() => {
          setLoopNum(i + 1);
          setCount(1);
        }, base),
        window.setTimeout(() => setCount(2), base + 380),
        window.setTimeout(() => setCount(3), base + 760),
        window.setTimeout(() => setCount(4), base + 1140)
      );
    }

    scheduled.push(window.setTimeout(() => setLoopNum(0), (TOTAL_LOOPS - 1) * cycleMs + 1500));
    timersRef.current = scheduled;
  };

  const running = loopNum > 0;
  const servers = Array.from({ length: count }, (_, idx) => idx + 1);

  return (
    <div className="flex flex-col rounded-[6px] border border-[#d5dbdb] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-[#16191f]">Horizontal Scaling (Scaling Out)</h3>
        <span className="rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] px-2 py-0.5 text-[11px] font-bold text-[#005276]">
          {count} {count === 1 ? 'Server' : 'Servers'}
        </span>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className="group mt-4 flex h-44 w-full cursor-pointer flex-col items-center justify-between rounded-[6px] border border-[#eaeded] bg-[#fafafa] px-4 py-3.5 transition-colors hover:border-[#879596]"
      >
        <div
          className={`rounded-[4px] border border-[#0073bb] bg-white px-3 py-0.5 text-[11px] font-bold text-[#005276] transition-opacity duration-300 ${
            count > 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Elastic Load Balancer
        </div>

        <div className="flex w-full items-center justify-center gap-2.5">
          {servers.map((num) => (
            <div
              key={`${loopNum}-${num}`}
              className={`${running && num > 1 ? 'aws-server-reproduce' : ''} flex h-20 w-20 flex-col items-center justify-center rounded-[8px] border border-[#005276] bg-[#232f3e] text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.02]`}
            >
              <ServerRackGraphic accentColor="#67d1e6" sizeClass="h-7 w-7" />
              <span className="mt-1 text-[11px] font-bold">Server #{num}</span>
            </div>
          ))}
        </div>

        <span className="text-[11px] font-semibold text-[#545b64]">
          {running ? `${count} ${count === 1 ? 'server' : 'servers'}` : 'Click server to simulate'}
        </span>
      </button>

      <div className="mt-4 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4">
        <p className="text-xs leading-relaxed text-[#16191f]">
          <strong>Horizontal Scaling</strong> adds more servers of the same size instead of making one server bigger. A
          load balancer spreads traffic across multiple live copies for failover (high availability) and massive growth
          in production, while separate snapshots or replicas handle actual data backups.
        </p>
      </div>
    </div>
  );
}
