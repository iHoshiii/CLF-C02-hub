import { useState } from 'react';
import { SAMPLE_QUESTION } from '../../data/clfC02Overview';
import type { ExamOption } from '../../types/aws';

// Interactive 1-question CLF-C02 scenario using Cloudscape containers and alert feedback.
export function OverviewSampleTab() {
  const [selected, setSelected] = useState<ExamOption | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === SAMPLE_QUESTION.correct;

  return (
    <div className="grid h-full gap-5 lg:grid-cols-12">
      <div className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-8">
        <div>
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-5 py-3 2xl:px-7 2xl:py-4">
            <p className="text-xs font-medium text-[#5f6b7a]">{SAMPLE_QUESTION.domain}</p>
            <p className="mt-1 text-base font-bold leading-snug text-[#16191f] 2xl:text-lg">
              {SAMPLE_QUESTION.prompt}
            </p>
          </div>

          <div className="space-y-2 px-5 pt-4 2xl:space-y-2.5 2xl:px-7 2xl:pt-5">
            {SAMPLE_QUESTION.options.map((option) => {
              const chosen = selected === option.key;
              const highlight =
                revealed && option.key === SAMPLE_QUESTION.correct
                  ? 'border-[#037f0c] bg-[#f2f8f0]'
                  : revealed && chosen && !isCorrect
                    ? 'border-[#d91515] bg-[#fdf3f2]'
                    : chosen
                      ? 'border-[#0972d3] bg-[#f2f8fd]'
                      : 'border-[#d5dbdb] bg-white hover:border-[#0972d3]';

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    setSelected(option.key);
                    setRevealed(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-[6px] border px-3.5 py-2.5 text-left text-sm transition-all duration-150 active:scale-[0.99] 2xl:px-4 2xl:py-3 2xl:text-[15px] ${highlight}`}
                >
                  <span className="text-sm font-bold text-[#5f6b7a]">{option.key}.</span>
                  <span className="text-[#16191f]">{option.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex shrink-0 items-center gap-3 border-t border-[#e9ebed] bg-[#fafafa] px-5 py-3 2xl:px-7 2xl:py-4">
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="rounded-[20px] bg-[#ec7211] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#d9610b] active:scale-[0.97]"
          >
            Check answer
          </button>
          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setRevealed(false);
            }}
            className="rounded-[20px] border border-[#0972d3] bg-white px-5 py-2 text-sm font-semibold text-[#0972d3] transition-all duration-150 hover:bg-[#f2f8fd] active:scale-[0.97]"
          >
            Reset
          </button>
        </div>
      </div>

      <aside className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-4">
        <div>
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-6 py-4">
            <h2 className="text-sm font-bold text-[#16191f]">Answer analysis</h2>
          </div>
          <div className="p-6">
            {revealed ? (
              <div key={`${selected ?? 'none'}-revealed`} className="aws-panel-enter space-y-3">
                <p className={`text-sm font-bold ${isCorrect ? 'text-[#037f0c]' : 'text-[#d91515]'}`}>
                  {selected
                    ? isCorrect
                      ? 'Correct (Option B)'
                      : `Selected ${selected}, correct answer is B`
                    : 'Correct answer: B'}
                </p>
                <p className="text-sm leading-relaxed text-[#414d5c]">{SAMPLE_QUESTION.explanation}</p>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-[#5f6b7a]">
                Pick an option and click Check answer to see how AWS frames scenario-to-service questions.
              </p>
            )}
          </div>
        </div>
        <p className="border-t border-[#e9ebed] bg-[#fafafa] px-6 py-3.5 text-xs text-[#5f6b7a]">
          Full randomized drills live under Practice Exam.
        </p>
      </aside>
    </div>
  );
}
