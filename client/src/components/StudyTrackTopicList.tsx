import type { ReviewerNote } from '../types/api';
import type { DomainInfo, TrackStatus } from '../types/aws';

interface StudyTrackTopicListProps {
  domain: DomainInfo;
  notes: ReviewerNote[];
  activeNoteId: number | null;
  search: string;
  loading: boolean;
  error: string;
  onSearchChange: (value: string) => void;
  onSelectNote: (note: ReviewerNote) => void;
}

function StatusCircle({ status }: { status: TrackStatus }) {
  if (status === 'Completed') {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#005276] text-[11px] font-bold text-white">
        ✓
      </span>
    );
  }
  if (status === 'InProgress') {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#005276] bg-[#f2f3f3]">
        <span className="h-2 w-2 rounded-full bg-[#005276]" />
      </span>
    );
  }
  return <span className="h-5 w-5 shrink-0 rounded-full border border-[#aab7b8] bg-white" />;
}

// AWS Skill Builder left course sidebar with navy header, completion bar, and teal checkmarks.
export function StudyTrackTopicList({
  domain,
  notes,
  activeNoteId,
  search,
  loading,
  error,
  onSearchChange,
  onSelectNote,
}: StudyTrackTopicListProps) {
  const completedCount = notes.filter((n) => n.trackStatus === 'Completed').length;
  const percent = notes.length === 0 ? 0 : Math.round((completedCount / notes.length) * 100);

  return (
    <aside className="flex h-full min-h-0 w-72 shrink-0 flex-col overflow-hidden border-r border-[#d5dbdb] bg-white xl:w-80">
      <div className="shrink-0 bg-gradient-to-br from-[#161e2d] via-[#232f3e] to-[#005276] px-5 py-4 text-white">
        <p className="text-[11px] font-semibold text-[#d5dbdb]">
          {domain.code} · {domain.weight}% of exam
        </p>
        <h2 className="mt-0.5 text-base font-bold leading-snug">{domain.label}</h2>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/25">
          <div style={{ width: `${percent}%` }} className="h-full bg-white transition-all duration-300" />
        </div>
        <p className="mt-1.5 text-[11px] font-semibold tracking-wide text-[#eaeded]">
          {percent}% COMPLETE ({completedCount}/{notes.length})
        </p>
      </div>

      <div className="shrink-0 border-b border-[#eaeded] p-3">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search lessons..."
          className="aws-input w-full px-2.5 py-1 text-xs"
        />
      </div>

      <div className="min-h-0 flex-1 divide-y divide-[#eaeded] overflow-hidden">
        {loading && <p className="p-4 text-xs text-[#545b64]">Loading lessons...</p>}
        {error && <p className="p-4 text-xs font-semibold text-[#d13212]">{error}</p>}
        {!loading && !error && notes.length === 0 && (
          <p className="p-4 text-xs leading-relaxed text-[#545b64]">No lessons published yet.</p>
        )}

        {notes.map((note) => {
          const active = note.id === activeNoteId;
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => onSelectNote(note)}
              className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 ${
                active
                  ? 'bg-[#f2f3f3] text-[#16191f]'
                  : 'bg-white text-[#414d5c] hover:bg-[#fafafa]'
              }`}
            >
              <span className="line-clamp-2 text-xs font-semibold leading-snug">{note.title}</span>
              <StatusCircle status={note.trackStatus} />
            </button>
          );
        })}
      </div>

      <div className="shrink-0 border-t border-[#eaeded] bg-[#fafafa] px-4 py-3">
        <p className="text-[11px] font-bold text-[#16191f]">Domain scope ({domain.weight}%)</p>
        <p className="mt-1 text-[11px] leading-relaxed text-[#545b64]">{domain.summary}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {domain.examples.map((item) => (
            <span
              key={item}
              className="rounded-[2px] border border-[#d5dbdb] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#545b64]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-[#eaeded] bg-white px-4 py-2 text-xs">
        <span className="text-[#545b64]">{notes.length} lesson(s)</span>
        <span className="font-semibold text-[#545b64]">Admin curated</span>
      </div>
    </aside>
  );
}
