import { CLF_C02_DOMAINS, type AwsDomain } from '../types/aws';

interface ExamBlueprintStripProps {
  selectedDomain: AwsDomain | 'All';
  onSelectDomain: (domain: AwsDomain | 'All') => void;
}

// Displays official CLF-C02 exam specs and a proportional domain weight ledger.
export function ExamBlueprintStrip({ selectedDomain, onSelectDomain }: ExamBlueprintStripProps) {
  return (
    <section className="border-b border-[#e4e4de] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#767670]">
              AWS Certified Cloud Practitioner Exam Guide
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#181816]">
              Study Track, Notes &amp; Practice Drills
            </h1>
          </div>

          <dl className="flex flex-wrap gap-6 border-t border-[#ecece7] pt-3 font-mono text-xs sm:border-t-0 sm:pt-0">
            <div>
              <dt className="text-[#85857d]">QUESTIONS</dt>
              <dd className="mt-0.5 font-medium text-[#181816]">65</dd>
            </div>
            <div>
              <dt className="text-[#85857d]">DURATION</dt>
              <dd className="mt-0.5 font-medium text-[#181816]">90 min</dd>
            </div>
            <div>
              <dt className="text-[#85857d]">PASSING</dt>
              <dd className="mt-0.5 font-medium text-[#181816]">700 / 1000</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex h-2 w-full overflow-hidden border border-[#e4e4de]">
          {CLF_C02_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              style={{ width: `${domain.weight}%` }}
              onClick={() => onSelectDomain(selectedDomain === domain.id ? 'All' : domain.id)}
              title={`${domain.label} (${domain.weight}%)`}
              className={`${domain.barClass} transition-opacity ${
                selectedDomain !== 'All' && selectedDomain !== domain.id ? 'opacity-30' : 'opacity-100'
              }`}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <button
            type="button"
            onClick={() => onSelectDomain('All')}
            className={`font-mono ${
              selectedDomain === 'All'
                ? 'font-medium text-[#181816] underline underline-offset-4'
                : 'text-[#767670] hover:text-[#181816]'
            }`}
          >
            All domains (100%)
          </button>
          {CLF_C02_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelectDomain(domain.id)}
              className={`inline-flex items-center gap-2 transition-colors ${
                selectedDomain === domain.id
                  ? 'font-medium text-[#181816] underline underline-offset-4'
                  : 'text-[#5c5c56] hover:text-[#181816]'
              }`}
            >
              <span className={`inline-block h-2 w-2 ${domain.barClass}`} />
              <span>{domain.label}</span>
              <span className="font-mono text-[#85857d]">{domain.weight}%</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
