import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import type { AwsDomain, PublicSection } from '../../types/aws';

interface ExamSetupViewProps {
  selectedDomains: AwsDomain[];
  count: number;
  loading: boolean;
  error: string;
  onToggleDomain: (domain: AwsDomain) => void;
  onSelectCount: (count: number) => void;
  onGenerate: () => void;
  onSelectSection: (section: PublicSection) => void;
}

const QUESTION_COUNTS = [10, 20, 40, 65];

// Domain and question count configurator panel for starting a practice exam.
export function ExamSetupView({
  selectedDomains,
  count,
  loading,
  error,
  onToggleDomain,
  onSelectCount,
  onGenerate,
  onSelectSection,
}: ExamSetupViewProps) {
  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-7">
        <div>
          <div className="aws-card-header px-6 py-4 2xl:px-7">
            <h1 className="text-xl font-bold text-[#16191f] 2xl:text-2xl">Practice Exam Generator</h1>
            <p className="mt-0.5 text-xs text-[#545b64] 2xl:text-sm">Select target domains and question count</p>
          </div>

          <div className="px-6 pt-4 2xl:px-7 2xl:pt-5">
            <div className="divide-y divide-[#eaeded] rounded-[4px] border border-[#d5dbdb]">
              {CLF_C02_DOMAINS.map((domain) => (
                <label
                  key={domain.id}
                  className="flex cursor-pointer items-center justify-between px-4 py-2.5 hover:bg-[#fafafa] 2xl:py-3"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedDomains.includes(domain.id)}
                      onChange={() => onToggleDomain(domain.id)}
                      className="h-4 w-4 accent-[#232f3e]"
                    />
                    <span className="text-sm font-semibold text-[#16191f] 2xl:text-[15px]">{domain.label}</span>
                  </span>
                  <span className="text-xs font-bold text-[#545b64]">{domain.weight}%</span>
                </label>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="mr-2 text-sm font-bold text-[#545b64]">Question count</span>
              {QUESTION_COUNTS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onSelectCount(option)}
                  className={`rounded-[4px] border px-4 py-1.5 text-sm font-bold transition-all duration-150 active:scale-[0.96] ${
                    count === option
                      ? 'border-[#232f3e] bg-[#232f3e] text-white'
                      : 'border-[#d5dbdb] bg-white text-[#16191f] hover:border-[#879596] hover:bg-[#fafafa]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="aws-card-footer flex shrink-0 flex-wrap items-center gap-4 px-6 py-3.5 2xl:px-7 2xl:py-4">
          <button
            type="button"
            disabled={loading}
            onClick={onGenerate}
            className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-60 2xl:text-sm"
          >
            {loading ? 'Generating...' : 'Generate practice exam'}
          </button>
          {error && <p className="aws-panel-enter text-xs font-semibold text-[#d13212]">{error}</p>}
        </div>
      </div>

      <aside className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-5">
        <div>
          <div className="aws-card-header px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">How practice drills work</h2>
          </div>
          <div className="space-y-2.5 p-6 text-sm leading-relaxed text-[#545b64]">
            <p>Randomized published questions are fetched live from Azure SQL for your selected domains.</p>
            <p>
              Answers are graded server-side with your overall score, per-domain accuracy breakdown, and
              explanations for every question.
            </p>
          </div>
        </div>

        <div className="aws-card-footer px-6 py-4">
          <button
            type="button"
            onClick={() => onSelectSection('track')}
            className="aws-btn-normal w-full px-4 py-1.5 text-xs 2xl:text-sm"
          >
            Review notes in study track
          </button>
        </div>
      </aside>
    </div>
  );
}
