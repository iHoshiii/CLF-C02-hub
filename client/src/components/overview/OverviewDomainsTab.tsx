import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import type { AwsDomain } from '../../types/aws';

interface OverviewDomainsTabProps {
  onOpenDomainTrack: (domain: AwsDomain) => void;
}

// Pure Cloudscape Visual Refresh 2x2 domain cards sized to fit cleanly inside 100% zoom.
export function OverviewDomainsTab({ onOpenDomainTrack }: OverviewDomainsTabProps) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3 2xl:gap-4">
      <div className="aws-card shrink-0 px-5 py-3 2xl:px-6 2xl:py-3.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#414d5c]">
          <span>Scored exam weight distribution</span>
          <span>100% total</span>
        </div>
        <div className="aws-bar-grow mt-2 flex h-2.5 w-full overflow-hidden rounded-[4px] bg-[#e9ebed]">
          {CLF_C02_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              style={{ width: `${domain.weight}%` }}
              title={`${domain.label} (${domain.weight}%)`}
              className={domain.barClass}
            />
          ))}
        </div>
      </div>

      <div className="aws-stagger grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2 md:grid-rows-2 2xl:gap-4">
        {CLF_C02_DOMAINS.map((domain) => (
          <div
            key={domain.id}
            className="aws-card flex min-h-0 flex-col justify-between overflow-hidden p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#006ce0] 2xl:p-6"
          >
            <div className="min-h-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-[2px] ${domain.barClass}`} />
                  <h2 className="text-base font-bold text-[#0f141a] 2xl:text-lg">{domain.label}</h2>
                </div>
                <span className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-xs font-bold text-[#0f141a] 2xl:text-sm">
                  {domain.weight}%
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-snug text-[#414d5c] 2xl:mt-2 2xl:text-sm 2xl:leading-relaxed">
                {domain.summary}
              </p>

              <div className="mt-2.5 flex flex-wrap gap-1.5 2xl:mt-3.5 2xl:gap-2">
                {domain.examples.map((example) => (
                  <span
                    key={example}
                    className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-[11px] font-semibold text-[#414d5c] 2xl:text-xs"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-2 shrink-0 border-t border-[#e9ebed] pt-2 2xl:mt-3 2xl:pt-3">
              <button
                type="button"
                onClick={() => onOpenDomainTrack(domain.id)}
                className="text-xs font-bold text-[#006ce0] transition-transform duration-150 hover:translate-x-0.5 hover:text-[#0057b7] hover:underline active:scale-[0.98] 2xl:text-sm"
              >
                Open in study track
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
