import { useState } from 'react';
import { CLF_C02_DOMAINS, type AwsDomain } from '../types/aws';

const QUESTION_COUNTS = [10, 20, 40, 65];

// Practice Exam Generator setup panel ready to call POST /api/exams/generate in Step 2.
export function PracticeExamView() {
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

  const handleStart = () => {
    if (selectedDomains.length === 0) {
      setNotice('Select at least one exam domain first.');
      return;
    }
    setNotice(
      `Ready to request ${count} questions across ${selectedDomains.length} domain(s) once POST /api/exams/generate is wired.`
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#181816]">Practice Exam Generator</h2>
        <p className="mt-1 text-sm text-[#5c5c56]">
          Select one or more CLF-C02 domains and question count for an instant scored drill.
        </p>
      </div>

      <div className="border border-[#e4e4de] bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#767670]">1. Domains</p>
        <div className="mt-3 divide-y divide-[#ecece7] border border-[#e4e4de]">
          {CLF_C02_DOMAINS.map((domain) => {
            const checked = selectedDomains.includes(domain.id);
            return (
              <label
                key={domain.id}
                className="flex cursor-pointer items-center justify-between px-4 py-3 hover:bg-[#fafaf7]"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDomain(domain.id)}
                    className="h-4 w-4 accent-[#181816]"
                  />
                  <span className="text-sm font-medium text-[#181816]">{domain.label}</span>
                </span>
                <span className="font-mono text-xs text-[#767670]">{domain.weight}%</span>
              </label>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[#767670]">2. Question Count</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {QUESTION_COUNTS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCount(option)}
              className={`border px-4 py-2 font-mono text-xs transition-colors ${
                count === option
                  ? 'border-[#181816] bg-[#181816] text-[#fafaf7]'
                  : 'border-[#d4d4cc] bg-white text-[#181816] hover:border-[#181816]'
              }`}
            >
              {option} questions
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#ecece7] pt-5">
          <button
            type="button"
            onClick={handleStart}
            className="bg-[#c2570b] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#a34707]"
          >
            Generate Practice Exam
          </button>
          {notice && <p className="text-xs text-[#5c5c56]">{notice}</p>}
        </div>
      </div>
    </div>
  );
}
