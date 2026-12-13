import { useState } from 'react';
import { SAMPLE_QUESTION } from '../../data/clfC02Overview';
import type { ExamOption } from '../../types/aws';

// Pure Cloudscape Visual Refresh interactive scenario card with exact semantic status states.
export function OverviewSampleTab() {
  const [selected, setSelected] = useState<ExamOption | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === SAMPLE_QUESTION.correct;

  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-8">
        <div className="min-h-0">
          <div className="aws-card-header px-5 py-3.5 2xl:px-7 2xl:py-4">
            <p className="text-xs font-semibold text-[#5f6b7a]">{SAMPLE_QUESTION.domain}</p>
            <p className="mt-1 text-base font-bold leading-snug text-[#0f141a] 2xl:text-lg">
              {SAMPLE_QUESTION.prompt}
            </p>
          </div>

          <div className="space-y-2 px-5 pt-4 2xl:space-y-2.5 2xl:px-7 2xl:pt-5">
            {SAMPLE_QUESTION.options.map((option) => {
              const chosen = selected === option.key;
              const highlight =
                revealed && option.key === SAMPLE_QUESTION.correct
                  ? 'border-2 border-[#037f0c] bg-[#f2f8f0]'
                  : revealed && chosen && !isCorrect
                    ? 'border-2 border-[#db0000] bg-[#fff5f5]'
                    : chosen
                      ? 'border-2 border-[#006ce0] bg-[#f0fbff]'
                      : 'border border-[#d5dbdb] bg-white hover:border-[#006ce0]';

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    setSelected(option.key);
                    setRevealed(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-[8px] px-3.5 py-2.5 text-left text-sm transition-all duration-150 active:scale-[0.99] 2xl:px-4 2xl:py-3 2xl:text-[15px] ${highlight}`}
                >
                  <span className="text-sm font-bold text-[#5f6b7a]">{option.key}.</span>
                  <span className="text-[#0f141a]">{option.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="aws-card-footer mt-3 flex shrink-0 items-center gap-3 px-5 py-3.5 2xl:px-7 2xl:py-4">
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="aws-btn-primary px-5 py-1.5 text-xs 2xl:text-sm"
          >
            Check answer
          </button>
          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setRevealed(false);
            }}
            className="aws-btn-normal px-5 py-1.5 text-xs 2xl:text-sm"
          >
            Reset
          </button>
        </div>
      </div>

      <aside className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-4">
        <div>
          <div className="aws-card-header px-6 py-4">
            <h2 className="text-sm font-bold text-[#0f141a]">Answer analysis</h2>
          </div>
          <div className="p-6">
            {revealed ? (
              <div key={`${selected ?? 'none'}-revealed`} className="aws-panel-enter space-y-3">
                <p className={`text-sm font-bold ${isCorrect ? 'text-[#037f0c]' : 'text-[#db0000]'}`}>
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
        <p className="aws-card-footer px-6 py-3.5 text-xs text-[#5f6b7a]">
          Full randomized drills live under Practice Exam.
        </p>
      </aside>
    </div>
  );
}
