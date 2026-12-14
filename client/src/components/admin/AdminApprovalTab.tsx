import { useCallback, useEffect, useState } from 'react';
import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import { approvePendingReviewer, fetchAdminReviewers, rejectPendingReviewer } from '../../lib/adminApi';
import type { ReviewerNote } from '../../types/api';
import type { AwsDomain } from '../../types/aws';
import { MarkdownPreview } from '../MarkdownPreview';
import { PendingQueueList } from './PendingQueueList';

interface AdminApprovalTabProps {
  token: string;
}

// Moderation workspace listing Pending community submissions with edit, Approve, and Reject.
export function AdminApprovalTab({ token }: AdminApprovalTabProps) {
  const [pending, setPending] = useState<ReviewerNote[]>([]);
  const [selected, setSelected] = useState<ReviewerNote | null>(null);
  const [title, setTitle] = useState('');
  const [awsDomain, setAwsDomain] = useState<AwsDomain>('CloudConcepts');
  const [markdown, setMarkdown] = useState('');
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const selectNote = useCallback((note: ReviewerNote | null) => {
    setSelected(note);
    setTitle(note?.title ?? '');
    setAwsDomain(note?.awsDomain ?? 'CloudConcepts');
    setMarkdown(note?.contentMarkdown ?? '');
    setPreview(false);
  }, []);

  const load = useCallback(async () => {
    try {
      const data = await fetchAdminReviewers(token, 'Pending');
      setPending(data);
      selectNote(data[0] ?? null);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load pending submissions.');
    }
  }, [token, selectNote]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleApprove = async () => {
    if (!selected) return;
    setBusy(true);
    setError('');
    try {
      await approvePendingReviewer(token, selected.id, { title, awsDomain, contentMarkdown: markdown });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Approval failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleReject = async () => {
    if (!selected) return;
    setBusy(true);
    setError('');
    try {
      await rejectPendingReviewer(token, selected.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rejection failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12">
      <PendingQueueList pending={pending} selectedId={selected?.id ?? null} onSelect={selectNote} />

      <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-8">
        <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
          <span className="text-sm font-bold text-[#16191f]">
            {selected ? `Review submission #${selected.id}` : 'Select a submission'}
          </span>
          {selected && (
            <button type="button" onClick={() => setPreview((p) => !p)} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">
              {preview ? 'Edit markdown' : 'Preview'}
            </button>
          )}
        </div>

        {selected ? (
          <>
            <div className="flex min-h-0 flex-1 flex-col gap-3 p-5">
              <div className="grid shrink-0 gap-3 sm:grid-cols-2">
                <input value={title} onChange={(e) => setTitle(e.target.value)} className="aws-input px-3 py-1.5 text-sm" />
                <select value={awsDomain} onChange={(e) => setAwsDomain(e.target.value as AwsDomain)} className="aws-input px-3 py-1.5 text-sm">
                  {CLF_C02_DOMAINS.map((d) => (
                    <option key={d.id} value={d.id}>{d.label}</option>
                  ))}
                </select>
              </div>
              {preview ? (
                <div className="min-h-0 flex-1 overflow-y-auto rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] p-4">
                  <MarkdownPreview content={markdown} />
                </div>
              ) : (
                <textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} className="aws-input min-h-0 flex-1 resize-none p-3 font-mono text-xs" />
              )}
            </div>
            <div className="aws-card-footer flex shrink-0 items-center justify-between gap-3 px-5 py-3">
              {error ? <span className="text-xs font-bold text-[#d13212]">{error}</span> : <span className="text-xs text-[#545b64]">By {selected.submittedBy}</span>}
              <div className="flex gap-2.5">
                <button type="button" disabled={busy} onClick={() => void handleReject()} className="rounded-[2px] border border-[#d13212] bg-white px-4 py-1.5 text-xs font-bold text-[#d13212] hover:bg-[#fdf3f1] disabled:opacity-50">
                  Reject
                </button>
                <button type="button" disabled={busy} onClick={() => void handleApprove()} className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-50">
                  Approve &amp; publish
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6 text-sm text-[#545b64]">
            Queue is clear.
          </div>
        )}
      </div>
    </div>
  );
}
