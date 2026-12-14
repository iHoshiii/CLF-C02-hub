import { useEffect, useState } from 'react';
import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import { fetchApprovedReviewers } from '../lib/publicApi';
import type { ReviewerNote } from '../types/api';
import type { AwsDomain } from '../types/aws';
import { DomainTabBar } from './DomainTabBar';
import { ReviewerReaderPane } from './ReviewerReaderPane';
import { StudyTrackTopicList } from './StudyTrackTopicList';

interface StudyTrackViewProps {
  selectedDomain: AwsDomain;
  domainEnterClass: string;
  onSelectDomain: (domain: AwsDomain) => void;
}

// AWS Skill Builder style Study Track with top domain tabs and collapsible course sidebar.
export function StudyTrackView({
  selectedDomain,
  domainEnterClass,
  onSelectDomain,
}: StudyTrackViewProps) {
  const [notes, setNotes] = useState<ReviewerNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loadNotes = (showSpinner: boolean) => {
      if (showSpinner) setLoading(true);
      fetchApprovedReviewers()
        .then((data) => {
          if (!cancelled) {
            setNotes(data);
            setError('');
          }
        })
        .catch((err) => {
          if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load reviewers.');
        })
        .finally(() => {
          if (!cancelled && showSpinner) setLoading(false);
        });
    };

    loadNotes(true);
    const onFocus = () => loadNotes(false);
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const activeDomain = CLF_C02_DOMAINS.find((d) => d.id === selectedDomain) ?? CLF_C02_DOMAINS[0];
  const domainNotes = notes.filter((note) => {
    if (note.awsDomain !== activeDomain.id) return false;
    if (!search.trim()) return true;
    const term = search.trim().toLowerCase();
    return (
      note.title.toLowerCase().includes(term) ||
      note.contentMarkdown.toLowerCase().includes(term) ||
      note.submittedBy.toLowerCase().includes(term)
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
        notes={notes}
        onSelectDomain={(domain) => {
          setSelectedNoteId(null);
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
            loading={loading}
            error={error}
            onSearchChange={setSearch}
            onSelectNote={(note) => setSelectedNoteId(note.id)}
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
              if (target) setSelectedNoteId(target.id);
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
