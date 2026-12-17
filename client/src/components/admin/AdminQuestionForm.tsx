import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import type { AdminExamQuestion, AdminUpsertQuestionPayload } from '../../types/api';
import type { AwsDomain, ExamOption } from '../../types/aws';

interface AdminQuestionFormProps {
  initial: AdminExamQuestion | null;
  saving: boolean;
  onSave: (payload: AdminUpsertQuestionPayload) => Promise<void>;
  onCancel: () => void;
}

// Create and edit form for practice exam questions in the Admin console.
export function AdminQuestionForm({ initial, saving, onSave, onCancel }: AdminQuestionFormProps) {
  const [awsDomain, setAwsDomain] = useState<AwsDomain>(initial?.awsDomain ?? 'CloudConcepts');
  const [questionText, setQuestionText] = useState(initial?.questionText ?? '');
  const [optionA, setOptionA] = useState(initial?.optionA ?? '');
  const [optionB, setOptionB] = useState(initial?.optionB ?? '');
  const [optionC, setOptionC] = useState(initial?.optionC ?? '');
  const [optionD, setOptionD] = useState(initial?.optionD ?? '');
  const [correctOption, setCorrectOption] = useState<ExamOption>(initial?.correctOption ?? 'A');
  const [explanation, setExplanation] = useState(initial?.explanation ?? '');
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSave({
      reviewerNoteId: initial?.reviewerNoteId ?? null,
      awsDomain,
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      correctOption,
      explanation,
      isPublished,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="aws-card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
        <h2 className="text-sm font-bold text-[#16191f]">
          {initial ? `Edit question #${initial.id}` : 'New exam question'}
        </h2>
        <button type="button" onClick={onCancel} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">
          Cancel
        </button>
      </div>

      <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto p-5 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-bold">
              AWS domain
              <select value={awsDomain} onChange={(e) => setAwsDomain(e.target.value as AwsDomain)} className="aws-input mt-1 w-full px-2.5 py-1.5 text-xs font-normal">
                {CLF_C02_DOMAINS.map((d) => (
                  <option key={d.id} value={d.id}>{d.label}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-bold">
              Correct option
              <select value={correctOption} onChange={(e) => setCorrectOption(e.target.value as ExamOption)} className="aws-input mt-1 w-full px-2.5 py-1.5 text-xs font-normal">
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </label>
          </div>
          <label className="block text-xs font-bold">
            Question text
            <textarea required rows={3} value={questionText} onChange={(e) => setQuestionText(e.target.value)} className="aws-input mt-1 w-full p-2.5 text-xs font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Explanation
            <textarea required rows={3} value={explanation} onChange={(e) => setExplanation(e.target.value)} className="aws-input mt-1 w-full p-2.5 text-xs font-normal" />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold">
            <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="h-4 w-4 accent-[#232f3e]" />
            Published (included in practice exams)
          </label>
        </div>

        <div className="space-y-2.5">
          <label className="block text-xs font-bold">
            Option A
            <input required value={optionA} onChange={(e) => setOptionA(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Option B
            <input required value={optionB} onChange={(e) => setOptionB(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Option C
            <input required value={optionC} onChange={(e) => setOptionC(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Option D
            <input required value={optionD} onChange={(e) => setOptionD(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
        </div>
      </div>

      <div className="aws-card-footer flex shrink-0 justify-end gap-3 px-5 py-3">
        <button type="button" onClick={onCancel} className="aws-btn-normal px-4 py-1.5 text-xs">Cancel</button>
        <button type="submit" disabled={saving} className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-60">
          {saving ? 'Saving...' : 'Save question'}
        </button>
      </div>
    </form>
  );
}
