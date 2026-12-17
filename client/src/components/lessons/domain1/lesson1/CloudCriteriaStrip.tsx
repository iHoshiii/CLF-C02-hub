import { useState } from 'react';
import { CLOUD_CRITERIA } from '../../../../data/domain1/cloudCriteria';
import '../../../../styles/well-architected.css';
import { CloudCriteriaIcon } from './CloudCriteriaIcon';

// Horizontal icon strip with smooth height expansion and center pop-in details below.
export function CloudCriteriaStrip() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lastId, setLastId] = useState<string>(CLOUD_CRITERIA[0].id);

  const active = CLOUD_CRITERIA.find((item) => item.id === selectedId) ?? null;
  const displayed = active ?? CLOUD_CRITERIA.find((item) => item.id === lastId) ?? CLOUD_CRITERIA[0];

  const handleToggle = (id: string) => {
    if (selectedId === id) {
      setSelectedId(null);
      return;
    }
    setLastId(id);
    setSelectedId(id);
  };

  return (
    <div className="mb-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-[#16191f]">Cloud Criteria</h2>
        <span className="text-xs text-[#545b64]">
          {active ? 'Click another icon or tap again to close' : 'Click an icon to inspect'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CLOUD_CRITERIA.map((item) => {
          const isSelected = active?.id === item.id;
          const isDimmed = active !== null && !isSelected;

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleToggle(item.id)}
              style={isSelected ? { borderColor: item.color } : undefined}
              className={`group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-[6px] border bg-white px-3 py-4 text-center transition-all duration-400 ${
                isSelected
                  ? '-translate-y-0.5 shadow-sm'
                  : isDimmed
                    ? 'border-[#d5dbdb] opacity-40 hover:border-[#879596] hover:opacity-90'
                    : 'border-[#d5dbdb] hover:-translate-y-0.5 hover:border-[#879596]'
              }`}
            >
              <span
                style={{ backgroundColor: item.color }}
                className={`absolute inset-x-0 top-0 h-[3px] transition-opacity duration-300 ${
                  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                }`}
              />
              <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-[#f2f3f3]">
                <CloudCriteriaIcon id={item.id} color={item.color} />
              </span>
              <span className="text-xs font-bold leading-snug text-[#16191f]">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-hidden={!active}
        className={`grid transition-[grid-template-rows,margin-top,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'mt-4 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            key={displayed.id}
            className={`${active ? 'aws-card-pop' : ''} overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white`}
          >
            <div
              style={{ backgroundColor: displayed.color }}
              className="flex items-center justify-between px-5 py-2.5 text-white"
            >
              <h3 className="text-sm font-bold">{displayed.title}</h3>
              <button
                type="button"
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedId(null)}
                aria-label="Close criterion details"
                className="rounded-[4px] px-2 py-0.5 text-sm font-bold text-white/90 hover:bg-black/15 hover:text-white"
              >
                ×
              </button>
            </div>
            <div className="grid gap-4 p-5 md:grid-cols-2 md:divide-x md:divide-[#eaeded]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#545b64]">Meaning</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#16191f]">{displayed.meaning}</p>
              </div>
              <div className="md:pl-5">
                <p className="text-xs font-bold uppercase tracking-wide text-[#545b64]">AWS Example</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#414d5c]">{displayed.awsExample}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
