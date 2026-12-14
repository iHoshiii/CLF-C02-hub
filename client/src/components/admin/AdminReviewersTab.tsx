import { useCallback, useEffect, useState } from 'react';
import {
  createAdminReviewer,
  deleteAdminReviewer,
  fetchAdminReviewers,
  reorderOfficialTrack,
  updateAdminReviewer,
  updateReviewerTrackStatus,
} from '../../lib/adminApi';
import type { AdminUpsertReviewerPayload, ReviewerNote } from '../../types/api';
import type { TrackStatus } from '../../types/aws';
import { AdminReviewerForm } from './AdminReviewerForm';
import { AdminReviewerRow } from './AdminReviewerRow';

interface AdminReviewersTabProps {
  token: string;
}

// Manages official and approved reviewers, track progress statuses, and track ordering.
export function AdminReviewersTab({ token }: AdminReviewersTabProps) {
  const [notes, setNotes] = useState<ReviewerNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<ReviewerNote | 'new' | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminReviewers(token, 'Approved');
      setNotes(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load reviewers.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (payload: AdminUpsertReviewerPayload) => {
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        await createAdminReviewer(token, payload);
      } else if (editing) {
        await updateAdminReviewer(token, editing.id, payload);
      }
      setEditing(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: number, status: TrackStatus) => {
    try {
      const updated = await updateReviewerTrackStatus(token, id, status);
      setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed.');
    }
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= notes.length) return;
    const reordered = [...notes];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    const items = reordered.map((n, idx) => ({ id: n.id, trackOrder: idx + 1 }));
    try {
      await reorderOfficialTrack(token, items);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reorder failed.');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdminReviewer(token, id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  if (editing !== null) {
    return (
      <AdminReviewerForm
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
          <h2 className="text-sm font-bold text-[#0f141a]">Approved reviewers &amp; official track</h2>
          <p className="text-xs text-[#5f6b7a]">{notes.length} approved note(s)</p>
        </div>
        <button type="button" onClick={() => setEditing('new')} className="aws-btn-primary px-4 py-1.5 text-xs">
          New reviewer
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {loading && <p className="text-sm text-[#5f6b7a]">Loading...</p>}
        {error && <p className="mb-3 text-xs font-bold text-[#db0000]">{error}</p>}
        {!loading && notes.length === 0 && (
          <p className="text-sm text-[#5f6b7a]">No approved reviewers yet. Click New reviewer or use AI Bulk Import.</p>
        )}

        <div className="divide-y divide-[#e9ebed]">
          {notes.map((note, idx) => (
            <AdminReviewerRow
              key={note.id}
              note={note}
              onStatusChange={(id, status) => void handleStatusChange(id, status)}
              onMove={(delta) => void handleMove(idx, delta)}
              onEdit={() => setEditing(note)}
              onDelete={() => void handleDelete(note.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
