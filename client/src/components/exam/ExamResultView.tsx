import type { GradedExamSummary } from '../../types/api';

interface ExamResultViewProps {
  summary: GradedExamSummary;
  onRestart: () => void;
}

// Instant score summary, per-domain accuracy breakdown, and per-question explanations.
export function ExamResultView({ summary, onRestart }: ExamResultViewProps) {
  const passed = summary.scorePercent >= 70;

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-4">
        <div>
          <div className="aws-card-header px-5 py-3.5">
            <h1 className="text-lg font-bold text-[#0f141a]">Exam results</h1>
            <p className={`text-xs font-bold ${passed ? 'text-[#037f0c]' : 'text-[#db0000]'}`}>
              {passed ? 'Passing pace (70%+)' : 'Below 70% target'}
            </p>
          </div>

          <div className="space-y-4 p-5">
            <div className="rounded-[12px] border border-[#e9ebed] bg-[#f8f9fa] p-4">
              <p className="text-xs font-semibold text-[#5f6b7a]">Final score</p>
              <p className="mt-1 text-3xl font-bold text-[#0f141a]">{summary.scorePercent}%</p>
              <p className="text-xs text-[#414d5c]">
                {summary.correctCount} of {summary.totalQuestions} correct
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-[#0f141a]">Per-domain breakdown</p>
              {summary.domainBreakdown.map((item) => (
                <div key={item.awsDomain}>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#414d5c]">{item.awsDomain}</span>
                    <span className="font-bold text-[#0f141a]">
                      {item.correct}/{item.total} ({item.percent}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-[4px] bg-[#e9ebed]">
                    <div
                      style={{ width: `${item.percent}%` }}
                      className={item.percent >= 70 ? 'h-full bg-[#037f0c]' : 'h-full bg-[#ec7211]'}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="aws-card-footer px-5 py-3.5">
          <button type="button" onClick={onRestart} className="aws-btn-primary w-full py-1.5 text-xs">
            Start new practice exam
          </button>
        </div>
      </div>

      <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-8">
        <div className="aws-card-header shrink-0 px-6 py-3.5 text-sm font-bold text-[#0f141a]">
          Answer review &amp; explanations
        </div>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
          {summary.results.map((item, idx) => (
            <div
              key={item.questionId}
              className={`rounded-[12px] border p-4 ${
                item.isCorrect
                  ? 'border-[#037f0c]/40 bg-[#f2f8f0]/60'
                  : 'border-[#db0000]/40 bg-[#fff5f5]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className="text-[#5f6b7a]">
                  Q{idx + 1} · {item.awsDomain}
                </span>
                <span className={item.isCorrect ? 'text-[#037f0c]' : 'text-[#db0000]'}>
                  {item.isCorrect
                    ? `Correct (${item.correctOption})`
                    : `Selected ${item.selectedOption ?? 'None'}, Answer ${item.correctOption}`}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0f141a]">{item.questionText}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#414d5c]">{item.explanation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
