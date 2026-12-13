import type { ReviewerNote } from '../types/api';
import type { DomainInfo, PublicSection } from '../types/aws';

type SourceFilter = 'all' | 'official' | 'community';

interface ReviewerListPaneProps {
  domain: DomainInfo;
  enterClass: string;
  notes: ReviewerNote[];
  loading: boolean;
  error: string;
  search: string;
  sourceFilter: SourceFilter;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: SourceFilter) => void;
  onOpenNote: (note: ReviewerNote) => void;
  onSelectSection: (section: PublicSection) => void;
}

// Searchable and filterable list of approved reviewers inside a selected CLF-C02 domain.
export function ReviewerListPane({
  domain,
  enterClass,
  notes,
  loading,
  error,
  search,
  sourceFilter,
  onSearchChange,
  onFilterChange,
  onOpenNote,
  onSelectSection,
}: ReviewerListPaneProps) {
  return (
    <section key={domain.id} className={`${enterClass} aws-card flex min-h-0 flex-1 flex-col overflow-hidden`}>
      <div className="aws-card-header flex shrink-0 flex-wrap items-center justify-between gap-2 px-6 py-3.5">
        <div>
          <h1 className="text-xl font-bold text-[#0f141a]">{domain.label}</h1>
          <p className="text-xs text-[#5f6b7a]">{domain.summary}</p>
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search notes..."
          className="aws-input w-48 px-3 py-1 text-xs"
        />
      </div>

      <div className="flex shrink-0 items-center gap-2 border-b border-[#e9ebed] bg-[#f8f9fa] px-6 py-2">
        {(['all', 'official', 'community'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => onFilterChange(mode)}
            className={`rounded-[16px] px-3 py-0.5 text-xs font-bold capitalize transition-colors ${
              sourceFilter === mode
                ? 'bg-[#006ce0] text-white'
                : 'text-[#5f6b7a] hover:bg-[#e9ebed] hover:text-[#0f141a]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        {loading && <p className="text-sm text-[#5f6b7a]">Loading reviewers...</p>}
        {error && <p className="text-sm font-semibold text-[#db0000]">{error}</p>}
        {!loading && !error && notes.length === 0 && (
          <div className="rounded-[12px] border border-[#e9ebed] bg-[#f8f9fa] p-5">
            <p className="text-sm font-bold text-[#0f141a]">No reviewers found for {domain.label}</p>
            <p className="mt-1 text-xs text-[#5f6b7a]">
              Add official reviewers in Admin or submit a community note for approval.
            </p>
          </div>
        )}

        <div className="space-y-2.5">
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => onOpenNote(note)}
              className="flex w-full items-center justify-between gap-4 rounded-[12px] border border-[#d5dbdb] bg-white px-4 py-3 text-left transition-all duration-150 hover:border-[#006ce0] hover:bg-[#f0fbff]/40 active:scale-[0.99]"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#0f141a]">{note.title}</p>
                <p className="mt-0.5 text-xs text-[#5f6b7a]">
                  {note.isOfficialTrack ? `Official Track #${note.trackOrder}` : 'Community'} · By {note.submittedBy}
                </p>
              </div>
              {note.isOfficialTrack && (
                <span className="shrink-0 rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-xs font-bold text-[#414d5c]">
                  {note.trackStatus}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="aws-card-footer flex shrink-0 items-center justify-between px-6 py-3 text-xs">
        <span className="text-[#5f6b7a]">Showing {notes.length} approved note(s)</span>
        <button
          type="button"
          onClick={() => onSelectSection('submit')}
          className="font-bold text-[#006ce0] hover:underline"
        >
          Contribute a community note
        </button>
      </div>
    </section>
  );
}
