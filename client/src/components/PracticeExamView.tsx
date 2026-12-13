import { useState } from 'react';
import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { AwsDomain, PublicSection } from '../types/aws';

interface PracticeExamViewProps {
  onSelectSection: (section: PublicSection) => void;
}

const QUESTION_COUNTS = [10, 20, 40, 65];

// Pure Cloudscape Visual Refresh Practice Exam configuration panel ready for Step 2.
export function PracticeExamView({ onSelectSection }: PracticeExamViewProps) {
  const [selectedDomains, setSelectedDomains] = useState<AwsDomain[]>([
    'CloudConcepts',
    'Security',
    'Technology',
    'Billing',
  ]);
  const [count, setCount] = useState<number>(20);
  const [notice, setNotice] = useState<string>('');

  const toggleDomain = (domain: AwsDomain) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((item) => item !== domain) : [...prev, domain]
    );
  };

  const handleGenerate = () => {
    if (selectedDomains.length === 0) {
      setNotice('Select at least one domain first.');
      return;
    }
    setNotice(
      `Ready for ${count} questions across ${selectedDomains.length} domain(s). Unlocks after reviewers and questions are published.`
    );
  };

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-7">
        <div>
          <div className="aws-card-header px-6 py-4 2xl:px-7">
            <h1 className="text-xl font-bold text-[#0f141a] 2xl:text-2xl">Practice Exam Generator</h1>
            <p className="mt-0.5 text-xs text-[#5f6b7a] 2xl:text-sm">Select target domains and question count</p>
          </div>

          <div className="px-6 pt-4 2xl:px-7 2xl:pt-5">
            <div className="divide-y divide-[#e9ebed] rounded-[8px] border border-[#d5dbdb]">
              {CLF_C02_DOMAINS.map((domain) => (
                <label
                  key={domain.id}
                  className="flex cursor-pointer items-center justify-between px-4 py-2.5 hover:bg-[#f8f9fa] 2xl:py-3"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedDomains.includes(domain.id)}
                      onChange={() => toggleDomain(domain.id)}
                      className="h-4 w-4 accent-[#006ce0]"
                    />
                    <span className="text-sm font-semibold text-[#0f141a] 2xl:text-[15px]">{domain.label}</span>
                  </span>
                  <span className="text-xs font-bold text-[#5f6b7a]">{domain.weight}%</span>
                </label>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="mr-2 text-sm font-bold text-[#414d5c]">Question count</span>
              {QUESTION_COUNTS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCount(option)}
                  className={`rounded-[8px] border-2 px-4 py-1.5 text-sm font-bold transition-all duration-150 active:scale-[0.96] ${
                    count === option
                      ? 'border-[#006ce0] bg-[#006ce0] text-white'
                      : 'border-[#d5dbdb] bg-white text-[#0f141a] hover:border-[#006ce0]'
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
            onClick={handleGenerate}
            className="aws-btn-primary px-5 py-1.5 text-xs 2xl:text-sm"
          >
            Generate practice exam
          </button>
          {notice && <p className="aws-panel-enter text-xs text-[#414d5c] 2xl:text-sm">{notice}</p>}
        </div>
      </div>

      <aside className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-5">
        <div>
          <div className="aws-card-header px-6 py-4">
            <h2 className="text-base font-bold text-[#0f141a]">Practice exams unlock after reviewers</h2>
          </div>
          <div className="p-6">
            <p className="text-sm leading-relaxed text-[#414d5c]">
              After you add reviewers to Study Track, linked questions imported via Admin will power this
              generator (POST /api/exams/generate) with instant scoring, per-domain breakdown, and explanations.
            </p>
          </div>
        </div>

        <div className="aws-card-footer px-6 py-4">
          <button
            type="button"
            onClick={() => onSelectSection('track')}
            className="aws-btn-normal w-full px-4 py-1.5 text-xs 2xl:text-sm"
          >
            Go to study track
          </button>
        </div>
      </aside>
    </div>
  );
}
