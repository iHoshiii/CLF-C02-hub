import { useEffect, useState } from 'react';
import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import { fetchApprovedReviewers } from '../lib/publicApi';
import type { ReviewerNote } from '../types/api';
import type { AwsDomain, PublicSection } from '../types/aws';
import { ReviewerListPane } from './ReviewerListPane';
import { ReviewerReaderPane } from './ReviewerReaderPane';
import { StudyTrackSidebar } from './StudyTrackSidebar';

interface StudyTrackViewProps {
  selectedDomain: AwsDomain;
  domainEnterClass: string;
  onSelectDomain: (domain: AwsDomain) => void;
  onSelectSection: (section: PublicSection) => void;
}

type SourceFilter = 'all' | 'official' | 'community';

// Live Study Track and Reviewer Library pulling approved notes from GET /api/reviewers.
export function StudyTrackView({
  selectedDomain,
  domainEnterClass,
  onSelectDomain,
  onSelectSection,
}: StudyTrackViewProps) {
  const [notes, setNotes] = useState<ReviewerNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [activeNote, setActiveNote] = useState<ReviewerNote | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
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
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeDomain = CLF_C02_DOMAINS.find((d) => d.id === selectedDomain) ?? CLF_C02_DOMAINS[0];
  const domainNotes = notes.filter((note) => {
    if (note.awsDomain !== activeDomain.id) return false;
    if (sourceFilter === 'official' && !note.isOfficialTrack) return false;
    if (sourceFilter === 'community' && note.isOfficialTrack) return false;
    if (!search.trim()) return true;
    const term = search.trim().toLowerCase();
    return (
      note.title.toLowerCase().includes(term) ||
      note.contentMarkdown.toLowerCase().includes(term) ||
      note.submittedBy.toLowerCase().includes(term)
    );
  });

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <StudyTrackSidebar
        activeDomainId={activeDomain.id}
        notes={notes}
        onSelectDomain={(domain) => {
          setActiveNote(null);
          onSelectDomain(domain);
        }}
      />

      <div className="flex min-h-0 flex-col overflow-hidden lg:col-span-8">
        {activeNote ? (
          <ReviewerReaderPane note={activeNote} onBack={() => setActiveNote(null)} />
        ) : (
          <ReviewerListPane
            domain={activeDomain}
            enterClass={domainEnterClass}
            notes={domainNotes}
            loading={loading}
            error={error}
            search={search}
            sourceFilter={sourceFilter}
            onSearchChange={setSearch}
            onFilterChange={setSourceFilter}
            onOpenNote={setActiveNote}
            onSelectSection={onSelectSection}
          />
        )}
      </div>
    </div>
  );
}
