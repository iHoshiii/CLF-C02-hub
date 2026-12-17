import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import { STUDY_TRACK_LESSONS } from '../../data/studyTrackLessons';
import type { AwsDomain } from '../../types/aws';
import { DomainTabBar } from './DomainTabBar';
import { ReviewerReaderPane } from './ReviewerReaderPane';
import { StudyTrackTopicList } from './StudyTrackTopicList';

interface StudyTrackViewProps {
  selectedDomain: AwsDomain;
  domainEnterClass: string;
  onSelectDomain: (domain: AwsDomain) => void;
}

// Client-backed AWS Skill Builder Study Track with instant lesson loading and zero DB dependency.
export function StudyTrackView({
  selectedDomain,
  domainEnterClass,
  onSelectDomain,
}: StudyTrackViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(() => {
    const raw = searchParams.get('lesson');
    const parsed = raw ? Number(raw) : NaN;
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  });

  const selectLesson = (noteId: number | null) => {
    setSelectedNoteId(noteId);
    setSearchParams(
      (prev) => {
        const updated = new URLSearchParams(prev);
        if (noteId === null) updated.delete('lesson');
        else updated.set('lesson', String(noteId));
        return updated;
      },
      { replace: true }
    );
  };

  const activeDomain = CLF_C02_DOMAINS.find((d) => d.id === selectedDomain) ?? CLF_C02_DOMAINS[0];
  const domainNotes = STUDY_TRACK_LESSONS.filter((note) => {
    if (note.awsDomain !== activeDomain.id) return false;
    if (!search.trim()) return true;
    const term = search.trim().toLowerCase();
    return (
      note.title.toLowerCase().includes(term) ||
      note.contentMarkdown.toLowerCase().includes(term)
    );
  });

  const activeIdx = Math.max(
    0,
    domainNotes.findIndex((n) => n.id === selectedNoteId)
  );
  const activeNote = domainNotes[activeIdx] ?? null;

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-hidden">
      <DomainTabBar
        activeDomain={activeDomain.id}
        notes={STUDY_TRACK_LESSONS}
        onSelectDomain={(domain) => {
          selectLesson(null);
          onSelectDomain(domain);
        }}
      />

      <div
        key={activeDomain.id}
        className={`${domainEnterClass} aws-card flex min-h-0 flex-1 overflow-hidden`}
      >
        {sidebarOpen && (
          <StudyTrackTopicList
            domain={activeDomain}
            notes={domainNotes}
            activeNoteId={activeNote?.id ?? null}
            search={search}
            onSearchChange={setSearch}
            onSelectNote={(note) => selectLesson(note.id)}
          />
        )}

        {activeNote ? (
          <ReviewerReaderPane
            note={activeNote}
            lessonIndex={activeIdx}
            totalLessons={domainNotes.length}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen((open) => !open)}
            onSelectLessonIndex={(idx) => {
              const target = domainNotes[idx];
              if (target) selectLesson(target.id);
            }}
          />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center bg-white p-8 text-center">
            <p className="text-base font-bold text-[#16191f]">
              No lessons published for {activeDomain.label} yet
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#545b64]">
              {activeDomain.summary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
