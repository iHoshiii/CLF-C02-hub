import { useState } from 'react';
import { WELL_ARCHITECTED_PILLARS } from '../../../../data/domain1/wellArchitectedPillars';
import '../../../../styles/well-architected.css';
import { WellArchitectedDetailCard } from './WellArchitectedDetailCard';

const BOX_W = 148;
const BOX_H = 82;

// Centered Well-Architected cycle that glides right while popping details in on the left on click.
export function WellArchitectedDiagram() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const active = WELL_ARCHITECTED_PILLARS.find((pillar) => pillar.id === selectedId) ?? null;

  const handleToggle = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mb-6 overflow-hidden rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9]">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#8b3f96] via-[#a354d8] to-[#8795c6]" />

      <div className="relative flex min-h-[460px] flex-col items-center justify-center p-5 2xl:min-h-[500px] 2xl:p-7">
        <div
          className={`flex w-full justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            active ? 'lg:-translate-x-[23%]' : 'translate-x-0'
          }`}
        >
          <svg
            viewBox="0 0 560 480"
            className="h-auto w-full max-w-[500px] select-none overflow-visible"
            role="img"
            aria-label="AWS Well-Architected Framework interactive pillar diagram"
          >
            <defs>
              {WELL_ARCHITECTED_PILLARS.map((pillar) => (
                <marker
                  key={`arrow-${pillar.id}`}
                  id={`arrow-${pillar.id}`}
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path
                    d="M 1.5 1.5 L 8 5 L 1.5 8.5"
                    fill="none"
                    stroke={pillar.color}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              ))}
            </defs>

            {WELL_ARCHITECTED_PILLARS.map((pillar) => (
              <path
                key={`path-${pillar.id}`}
                d={pillar.arrowPath}
                fill="none"
                stroke={pillar.color}
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd={`url(#arrow-${pillar.id})`}
              />
            ))}

            <g className={`transition-opacity duration-300 ${active ? 'opacity-45' : 'opacity-100'}`}>
              <text x="280" y="234" textAnchor="middle" className="fill-[#16191f] text-[13px] font-bold">
                AWS Well-Architected
              </text>
              <text x="280" y="253" textAnchor="middle" className="fill-[#545b64] text-[11px]">
                {active ? 'Click another or tap again to reset' : 'Click a pillar to inspect'}
              </text>
            </g>

            {WELL_ARCHITECTED_PILLARS.map((pillar) => {
              const isSelected = active?.id === pillar.id;
              const isDimmed = active !== null && !isSelected;
              const x = pillar.cx - BOX_W / 2;
              const y = pillar.cy - BOX_H / 2;
              const stateClass = isSelected
                ? 'aws-pillar-active'
                : isDimmed
                  ? 'aws-pillar-dimmed'
                  : 'hover:scale-[1.03]';

              return (
                <g
                  key={pillar.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleToggle(pillar.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggle(pillar.id);
                    }
                  }}
                  className={`aws-pillar-node cursor-pointer outline-none ${stateClass}`}
                >
                  {isSelected && (
                    <rect x={x - 5} y={y - 5} width={BOX_W + 10} height={BOX_H + 10} rx="18" fill="none" stroke={pillar.color} strokeWidth="2.5" strokeOpacity="0.65" />
                  )}
                  <rect x={x} y={y} width={BOX_W} height={BOX_H} rx="14" fill={pillar.color} />
                  {pillar.lines.length === 1 ? (
                    <text x={pillar.cx} y={pillar.cy + 5} textAnchor="middle" className="fill-white text-[14px] font-semibold">
                      {pillar.lines[0]}
                    </text>
                  ) : (
                    <>
                      <text x={pillar.cx} y={pillar.cy - 5} textAnchor="middle" className="fill-white text-[14px] font-semibold">
                        {pillar.lines[0]}
                      </text>
                      <text x={pillar.cx} y={pillar.cy + 16} textAnchor="middle" className="fill-white text-[14px] font-semibold">
                        {pillar.lines[1]}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {active && (
          <div className="mt-5 w-full lg:absolute lg:right-7 lg:top-1/2 lg:mt-0 lg:w-[41%] lg:-translate-y-1/2">
            <WellArchitectedDetailCard pillar={active} onClose={() => setSelectedId(null)} />
          </div>
        )}
      </div>
    </div>
  );
}
