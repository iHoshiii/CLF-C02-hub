import type { ReviewerNote } from '../types/api';
import { MarkdownPreview } from './MarkdownPreview';

interface ReviewerReaderPaneProps {
  note: ReviewerNote;
  onBack: () => void;
}

// Inline Markdown document reader rendered inside the locked Study Track panel.
export function ReviewerReaderPane({ note, onBack }: ReviewerReaderPaneProps) {
  return (
    <div className="aws-enter-ltr aws-card flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-bold text-[#006ce0] hover:text-[#0057b7] hover:underline"
          >
            Back to reviewer list
          </button>
          <h1 className="mt-1 truncate text-xl font-bold text-[#0f141a]">{note.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-[8px] border border-[#d5dbdb] bg-[#f8f9fa] px-2.5 py-0.5 text-[#414d5c]">
            {note.isOfficialTrack ? `Official #${note.trackOrder}` : 'Community'}
          </span>
          {note.isOfficialTrack && (
            <span className="rounded-[8px] border border-[#006ce0]/30 bg-[#f0fbff] px-2.5 py-0.5 text-[#006ce0]">
              {note.trackStatus}
            </span>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <MarkdownPreview content={note.contentMarkdown} />
      </div>

      <div className="aws-card-footer flex shrink-0 flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs text-[#5f6b7a]">
        <span>By {note.submittedBy}</span>
        {note.sourceUrl && (
          <a
            href={note.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#006ce0] hover:underline"
          >
            Source reference
          </a>
        )}
      </div>
    </div>
  );
}
