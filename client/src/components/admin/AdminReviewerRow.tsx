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
        <p className="truncate text-sm font-bold text-[#16191f]">
          {note.isOfficialTrack ? `#${note.trackOrder} ` : ''}
          {note.title}
        </p>
        <p className="text-xs text-[#545b64]">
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
        <button type="button" onClick={() => onMove(-1)} className="rounded-[2px] border border-[#d5dbdb] px-2 py-1 text-xs font-bold text-[#16191f] hover:border-[#879596] hover:bg-[#fafafa]">
          Up
        </button>
        <button type="button" onClick={() => onMove(1)} className="rounded-[2px] border border-[#d5dbdb] px-2 py-1 text-xs font-bold text-[#16191f] hover:border-[#879596] hover:bg-[#fafafa]">
          Down
        </button>
        <button type="button" onClick={onEdit} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">
          Edit
        </button>
        <button type="button" onClick={onDelete} className="text-xs font-bold text-[#d13212] hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
