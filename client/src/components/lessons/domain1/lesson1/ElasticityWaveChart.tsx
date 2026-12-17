import { ELASTICITY_STEPS } from '../../../../data/domain1/elasticitySteps';

interface ElasticityWaveChartProps {
  activeIdx: number;
  onSelectStep: (index: number) => void;
}

const WAVE_PATH = 'M 48 112 C 106 112, 114 74, 164 74 C 214 74, 228 26, 280 26 C 332 26, 346 76, 396 76 C 446 76, 464 110, 512 110';
const AREA_PATH = `${WAVE_PATH} L 512 128 L 48 128 Z`;

// Interactive day-cycle demand wave comparing fixed peak capacity against elastic Auto Scaling.
export function ElasticityWaveChart({ activeIdx, onSelectStep }: ElasticityWaveChartProps) {
  const active = ELASTICITY_STEPS[activeIdx];

  return (
    <div className="rounded-[6px] border border-[#eaeded] bg-[#fafafa] px-4 py-3">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#545b64]">
        <span>Traffic demand across 24 hours</span>
        <span className="text-[#d13212]">Dashed line = fixed 4-server cost ($4/hr all day)</span>
      </div>

      <svg
        viewBox="0 0 560 150"
        className="h-auto w-full select-none"
        role="img"
        aria-label="24-hour demand curve with clickable time checkpoints"
      >
        <line x1="28" y1="26" x2="532" y2="26" stroke="#d13212" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.65" />
        <line x1="28" y1="128" x2="532" y2="128" stroke="#d5dbdb" strokeWidth="1" />

        <path d={AREA_PATH} fill="#0073bb" fillOpacity="0.1" />
        <path d={WAVE_PATH} fill="none" stroke="#0073bb" strokeWidth="2.5" strokeLinecap="round" />

        <line
          x1={active.x}
          y1={active.y}
          x2={active.x}
          y2="128"
          stroke="#ec7211"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          className="transition-all duration-400"
        />

        {ELASTICITY_STEPS.map((step, idx) => {
          const selected = idx === activeIdx;
          return (
            <g
              key={step.id}
              role="button"
              tabIndex={0}
              aria-label={`${step.time} ${step.label}`}
              onClick={() => onSelectStep(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStep(idx);
                }
              }}
              className="cursor-pointer outline-none"
            >
              {selected && <circle cx={step.x} cy={step.y} r="10" fill="#ec7211" fillOpacity="0.22" />}
              <circle
                cx={step.x}
                cy={step.y}
                r={selected ? 6 : 4.5}
                fill={selected ? '#ec7211' : '#ffffff'}
                stroke={selected ? '#232f3e' : '#0073bb'}
                strokeWidth="2"
              />
              <text
                x={step.x}
                y="144"
                textAnchor="middle"
                className={`text-[11px] ${selected ? 'fill-[#16191f] font-bold' : 'fill-[#545b64] font-semibold'}`}
              >
                {step.time}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
