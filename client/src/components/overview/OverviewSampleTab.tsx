import { useState } from 'react';
import { SAMPLE_QUESTION } from '../../data/clfC02Overview';
import type { ExamOption } from '../../types/aws';

// Calm AWS interactive scenario card with flat hairline borders and semantic status colors.
export function OverviewSampleTab() {
  const [selected, setSelected] = useState<ExamOption | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === SAMPLE_QUESTION.correct;

  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-8">
        <div className="min-h-0">
          <div className="aws-card-header px-5 py-3.5 2xl:px-7 2xl:py-4">
            <p className="text-xs font-semibold text-[#545b64]">{SAMPLE_QUESTION.domain}</p>
            <p className="mt-1 text-base font-bold leading-snug text-[#16191f] 2xl:text-lg">
              {SAMPLE_QUESTION.prompt}
            </p>
          </div>

          <div className="space-y-2 px-5 pt-4 2xl:space-y-2.5 2xl:px-7 2xl:pt-5">
            {SAMPLE_QUESTION.options.map((option) => {
              const chosen = selected === option.key;
              const highlight =
                revealed && option.key === SAMPLE_QUESTION.correct
                  ? 'border border-[#1d8102] bg-[#f2f8f0]'
                  : revealed && chosen && !isCorrect
                    ? 'border border-[#d13212] bg-[#fdf3f1]'
                    : chosen
                      ? 'border border-[#232f3e] bg-[#f2f3f3]'
                      : 'border border-[#d5dbdb] bg-white hover:border-[#879596] hover:bg-[#fafafa]';

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    setSelected(option.key);
                    setRevealed(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-[4px] px-3.5 py-2.5 text-left text-sm transition-all duration-150 active:scale-[0.99] 2xl:px-4 2xl:py-3 2xl:text-[15px] ${highlight}`}
                >
                  <span className="text-sm font-bold text-[#545b64]">{option.key}.</span>
                  <span className="text-[#16191f]">{option.text}</span>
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
            <h2 className="text-sm font-bold text-[#16191f]">Answer analysis</h2>
          </div>
          <div className="p-6">
            {revealed ? (
              <div key={`${selected ?? 'none'}-revealed`} className="aws-panel-enter space-y-3">
                <p className={`text-sm font-bold ${isCorrect ? 'text-[#1d8102]' : 'text-[#d13212]'}`}>
                  {selected
                    ? isCorrect
                      ? 'Correct (Option B)'
                      : `Selected ${selected}, correct answer is B`
                    : 'Correct answer: B'}
                </p>
                <p className="text-sm leading-relaxed text-[#545b64]">{SAMPLE_QUESTION.explanation}</p>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-[#545b64]">
                Pick an option and click Check answer to see how AWS frames scenario-to-service questions.
              </p>
            )}
          </div>
        </div>
        <p className="aws-card-footer px-6 py-3.5 text-xs text-[#545b64]">
          Full randomized drills live under Practice Exam.
        </p>
      </aside>
    </div>
  );
}
