import { useEffect, useRef } from 'react';
import type { ReviewerNote } from '../types/api';
import { CloudCriteriaStrip } from './CloudCriteriaStrip';
import { MarkdownPreview } from './MarkdownPreview';
import { WellArchitectedDiagram } from './WellArchitectedDiagram';

interface ReviewerReaderPaneProps {
  note: ReviewerNote;
  lessonIndex: number;
  totalLessons: number;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onSelectLessonIndex: (index: number) => void;
}

// AWS Skill Builder scrollable lesson reader with fixed top/bottom navigation bars.
export function ReviewerReaderPane({
  note,
  lessonIndex,
  totalLessons,
  sidebarOpen,
  onToggleSidebar,
  onSelectLessonIndex,
}: ReviewerReaderPaneProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [note.id]);

  const hasPrev = lessonIndex > 0;
  const hasNext = lessonIndex < totalLessons - 1;

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
      <div className="flex shrink-0 items-center justify-between border-b border-[#eaeded] px-6 py-2.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide lessons sidebar' : 'Show lessons sidebar'}
            className="rounded-[4px] border border-[#d5dbdb] bg-white px-2.5 py-1 text-xs font-semibold text-[#16191f] hover:bg-[#f2f3f3]"
          >
            {sidebarOpen ? '☰ Hide menu' : '☰ Lessons'}
          </button>
          <span className="text-xs italic text-[#545b64]">
            Lesson {lessonIndex + 1} of {totalLessons}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold text-[#545b64]">
            {note.isOfficialTrack ? 'Official Track' : `Community · ${note.submittedBy}`}
          </span>
          {note.sourceUrl && (
            <a
              href={note.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#0073bb] hover:text-[#005276] hover:underline"
            >
              AWS Docs
            </a>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-8 py-6 2xl:px-12 2xl:py-8">
        <div key={note.id} className="aws-panel-enter w-full">
          <p className="text-xs italic text-[#545b64]">
            Lesson {lessonIndex + 1} of {totalLessons}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#16191f] 2xl:text-3xl">
            {note.title}
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#005276]" />
          <div className="mt-5 border-t border-[#d5dbdb] pt-5">
            {note.title.toLowerCase().includes('cloud computing basics') && <CloudCriteriaStrip />}
            {note.title.toLowerCase().includes('well-architected') && <WellArchitectedDiagram />}
            <MarkdownPreview content={note.contentMarkdown} />
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-[#eaeded] bg-[#fafafa] px-6 py-2.5">
        <span className="text-xs font-semibold text-[#545b64]">
          Lesson {lessonIndex + 1} of {totalLessons}
        </span>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onSelectLessonIndex(lessonIndex - 1)}
            className="aws-btn-normal px-4 py-1 text-xs disabled:opacity-40"
          >
            Previous lesson
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onSelectLessonIndex(lessonIndex + 1)}
            className="aws-btn-primary px-4 py-1 text-xs disabled:opacity-40"
          >
            Next lesson
          </button>
        </div>
      </div>
    </section>
  );
}
