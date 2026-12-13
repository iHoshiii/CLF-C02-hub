import type { ReviewerNote } from '../../types/api';

interface PendingQueueListProps {
  pending: ReviewerNote[];
  selectedId: number | null;
  onSelect: (note: ReviewerNote) => void;
}

// Left-hand list of Pending community submissions awaiting Admin moderation.
export function PendingQueueList({ pending, selectedId, onSelect }: PendingQueueListProps) {
  return (
    <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-4">
      <div className="aws-card-header shrink-0 px-5 py-3 text-sm font-bold text-[#0f141a]">
        Pending queue ({pending.length})
      </div>
      <div className="min-h-0 flex-1 divide-y divide-[#e9ebed] overflow-y-auto">
        {pending.length === 0 && (
          <p className="p-5 text-xs text-[#5f6b7a]">No pending community submissions.</p>
        )}
        {pending.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className={`block w-full px-5 py-3 text-left transition-colors ${
              selectedId === item.id ? 'bg-[#f0fbff] text-[#006ce0]' : 'hover:bg-[#f8f9fa]'
            }`}
          >
            <p className="truncate text-sm font-bold">{item.title}</p>
            <p className="text-xs text-[#5f6b7a]">
              {item.awsDomain} · By {item.submittedBy}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
