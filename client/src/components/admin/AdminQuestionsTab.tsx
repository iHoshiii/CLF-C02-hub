import { useCallback, useEffect, useState } from 'react';
import {
  createAdminQuestion,
  deleteAdminQuestion,
  fetchAdminQuestions,
  updateAdminQuestion,
} from '../../lib/adminApi';
import type { AdminExamQuestion, AdminUpsertQuestionPayload } from '../../types/api';
import { AdminQuestionForm } from './AdminQuestionForm';

interface AdminQuestionsTabProps {
  token: string;
}

// Manages the practice exam question bank for authenticated admins.
export function AdminQuestionsTab({ token }: AdminQuestionsTabProps) {
  const [questions, setQuestions] = useState<AdminExamQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<AdminExamQuestion | 'new' | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminQuestions(token);
      setQuestions(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load questions.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (payload: AdminUpsertQuestionPayload) => {
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        await createAdminQuestion(token, payload);
      } else if (editing) {
        await updateAdminQuestion(token, editing.id, payload);
      }
      setEditing(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdminQuestion(token, id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  if (editing !== null) {
    return (
      <AdminQuestionForm
        initial={editing === 'new' ? null : editing}
        saving={saving}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
    );
  }

  return (
    <div className="aws-card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
        <div>
          <h2 className="text-sm font-bold text-[#16191f]">Exam question bank</h2>
          <p className="text-xs text-[#545b64]">{questions.length} total question(s)</p>
        </div>
        <button type="button" onClick={() => setEditing('new')} className="aws-btn-primary px-4 py-1.5 text-xs">
          New question
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {loading && <p className="text-sm text-[#545b64]">Loading...</p>}
        {error && <p className="mb-3 text-xs font-bold text-[#d13212]">{error}</p>}
        {!loading && questions.length === 0 && (
          <p className="text-sm text-[#545b64]">No questions yet. Add one here or use AI Bulk Import.</p>
        )}

        <div className="divide-y divide-[#eaeded]">
          {questions.map((q) => (
            <div key={q.id} className="flex items-start justify-between gap-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#16191f]">{q.questionText}</p>
                <p className="mt-0.5 text-xs text-[#545b64]">
                  {q.awsDomain} · Answer: {q.correctOption} · {q.isPublished ? 'Published' : 'Draft'}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button type="button" onClick={() => setEditing(q)} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">Edit</button>
                <button type="button" onClick={() => void handleDelete(q.id)} className="text-xs font-bold text-[#d13212] hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
