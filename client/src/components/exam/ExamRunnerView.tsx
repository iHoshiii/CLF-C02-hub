import { useState } from 'react';
import type { PublicExamQuestion } from '../../types/api';
import type { ExamOption } from '../../types/aws';

interface ExamRunnerViewProps {
  questions: PublicExamQuestion[];
  submitting: boolean;
  onSubmit: (answers: { questionId: number; selectedOption: ExamOption | null }[]) => void;
  onCancel: () => void;
}

const OPTION_KEYS: ExamOption[] = ['A', 'B', 'C', 'D'];

// Interactive multiple-choice practice exam runner rendered inside the locked viewport.
export function ExamRunnerView({ questions, submitting, onSubmit, onCancel }: ExamRunnerViewProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ExamOption>>({});

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const optionsMap: Record<ExamOption, string> = {
    A: current.optionA,
    B: current.optionB,
    C: current.optionC,
    D: current.optionD,
  };

  const handleFinish = () => {
    const payload = questions.map((q) => ({
      questionId: q.id,
      selectedOption: answers[q.id] ?? null,
    }));
    onSubmit(payload);
  };

  return (
    <div className="aws-card aws-panel-enter flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between gap-4 px-6 py-3.5">
        <div>
          <p className="text-xs font-semibold text-[#5f6b7a]">
            Question {index + 1} of {questions.length} ({current.awsDomain})
          </p>
          <p className="text-sm font-bold text-[#0f141a]">
            Answered: {answeredCount} / {questions.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-bold text-[#5f6b7a] hover:text-[#0f141a] hover:underline"
        >
          Exit exam
        </button>
      </div>

      <div className="h-1.5 w-full shrink-0 bg-[#e9ebed]">
        <div
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
          className="h-full bg-[#006ce0] transition-all duration-200"
        />
      </div>

      <div key={current.id} className="aws-enter-ltr min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <p className="text-base font-bold leading-snug text-[#0f141a] 2xl:text-lg">
          {current.questionText}
        </p>

        <div className="mt-4 space-y-2.5">
          {OPTION_KEYS.map((key) => {
            const selected = answers[current.id] === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: key }))}
                className={`flex w-full items-start gap-3 rounded-[8px] px-4 py-3 text-left text-sm transition-all duration-150 active:scale-[0.99] ${
                  selected
                    ? 'border-2 border-[#006ce0] bg-[#f0fbff]'
                    : 'border border-[#d5dbdb] bg-white hover:border-[#006ce0]'
                }`}
              >
                <span className="font-bold text-[#5f6b7a]">{key}.</span>
                <span className="text-[#0f141a]">{optionsMap[key]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="aws-card-footer flex shrink-0 items-center justify-between gap-3 px-6 py-3.5">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
          className="aws-btn-normal px-5 py-1.5 text-xs disabled:opacity-40"
        >
          Previous
        </button>

        <div className="flex items-center gap-3">
          {index < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              className="aws-btn-primary px-5 py-1.5 text-xs"
            >
              Next question
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleFinish}
              className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-60"
            >
              {submitting ? 'Grading...' : 'Finish & grade'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
