import type { ReviewerNote } from '../../types/api';
import type { TrackStatus } from '../../types/aws';

interface AdminReviewerRowProps {
  note: ReviewerNote;
  onStatusChange: (id: number, status: TrackStatus) => void;
  onMove: (delta: -1 | 1) => void;
  onEdit: () => void;
  onDelete: () => void;
}

// Single approved reviewer row with inline track status, reorder, edit, and delete controls.
export function AdminReviewerRow({
  note,
  onStatusChange,
  onMove,
  onEdit,
  onDelete,
}: AdminReviewerRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-[#0f141a]">
          {note.isOfficialTrack ? `#${note.trackOrder} ` : ''}
          {note.title}
        </p>
        <p className="text-xs text-[#5f6b7a]">
          {note.awsDomain} · {note.isOfficialTrack ? 'Official Track' : 'Community'} · {note.submittedBy}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <select
          value={note.trackStatus}
          onChange={(e) => onStatusChange(note.id, e.target.value as TrackStatus)}
          className="aws-input px-2 py-1 text-xs"
        >
          <option value="Planned">Planned</option>
          <option value="InProgress">InProgress</option>
          <option value="Completed">Completed</option>
        </select>
        <button type="button" onClick={() => onMove(-1)} className="rounded border border-[#d5dbdb] px-2 py-1 text-xs font-bold hover:border-[#006ce0]">
          Up
        </button>
        <button type="button" onClick={() => onMove(1)} className="rounded border border-[#d5dbdb] px-2 py-1 text-xs font-bold hover:border-[#006ce0]">
          Down
        </button>
        <button type="button" onClick={onEdit} className="text-xs font-bold text-[#006ce0] hover:underline">
          Edit
        </button>
        <button type="button" onClick={onDelete} className="text-xs font-bold text-[#db0000] hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
