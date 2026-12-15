import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createAdminQuestion,
  deleteAdminQuestion,
  fetchAdminQuestions,
  updateAdminQuestion,
} from '../../lib/adminApi';
import type { AdminExamQuestion, AdminUpsertQuestionPayload } from '../../types/api';
import { AdminQuestionListSkeleton } from '../common/SkeletonLoaders';
import { AdminQuestionForm } from './AdminQuestionForm';

interface AdminQuestionsTabProps {
  token: string;
}

// TanStack Query cached exam question bank with skeleton loading and automatic cache updates.
export function AdminQuestionsTab({ token }: AdminQuestionsTabProps) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<AdminExamQuestion | 'new' | null>(null);
  const [actionError, setActionError] = useState('');

  const { data: questions = [], isLoading, error } = useQuery({
    queryKey: ['admin-questions'],
    queryFn: () => fetchAdminQuestions(token),
  });

  const saveMutation = useMutation({
    mutationFn: (payload: AdminUpsertQuestionPayload) =>
      editing === 'new'
        ? createAdminQuestion(token, payload)
        : updateAdminQuestion(token, (editing as AdminExamQuestion).id, payload),
    onSuccess: () => {
      setEditing(null);
      setActionError('');
      void qc.invalidateQueries({ queryKey: ['admin-questions'] });
    },
    onError: (err) => setActionError(err instanceof Error ? err.message : 'Save failed.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteAdminQuestion(token, id),
    onSuccess: (_, id) => {
      setActionError('');
      qc.setQueryData<AdminExamQuestion[]>(['admin-questions'], (prev) =>
        prev ? prev.filter((q) => q.id !== id) : []
      );
    },
    onError: (err) => setActionError(err instanceof Error ? err.message : 'Delete failed.'),
  });

  if (editing !== null) {
    return (
      <AdminQuestionForm
        initial={editing === 'new' ? null : editing}
        saving={saveMutation.isPending}
        onSave={async (payload) => {
          await saveMutation.mutateAsync(payload);
        }}
        onCancel={() => setEditing(null)}
      />
    );
  }

  const displayError = actionError || (error instanceof Error ? error.message : '');

  return (
    <div className="aws-card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
        <div>
          <h2 className="text-sm font-bold text-[#16191f]">Exam question bank</h2>
          <p className="text-xs text-[#545b64]">
            {isLoading ? 'Loading questions...' : `${questions.length} total question(s)`}
          </p>
        </div>
        <button type="button" onClick={() => setEditing('new')} className="aws-btn-primary px-4 py-1.5 text-xs">
          New question
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {isLoading && <AdminQuestionListSkeleton />}
        {displayError && <p className="mb-3 text-xs font-bold text-[#d13212]">{displayError}</p>}
        {!isLoading && questions.length === 0 && (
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
                <button type="button" onClick={() => setEditing(q)} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">
                  Edit
                </button>
                <button type="button" onClick={() => deleteMutation.mutate(q.id)} className="text-xs font-bold text-[#d13212] hover:underline">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
