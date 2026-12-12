import { useState } from 'react';
import type { AwsDomain, PublicSection } from '../types/aws';
import { PublicHeader } from '../components/PublicHeader';
import { ExamBlueprintStrip } from '../components/ExamBlueprintStrip';
import { StudyTrackView } from '../components/StudyTrackView';
import { ReviewerLibraryView } from '../components/ReviewerLibraryView';
import { PracticeExamView } from '../components/PracticeExamView';
import { SubmitNoteView } from '../components/SubmitNoteView';
import { DomainSidebar } from '../components/DomainSidebar';

// Public study hub rendered at "/" with asymmetric editorial layout and no admin controls.
export function StudyHubPage() {
  const [activeSection, setActiveSection] = useState<PublicSection>('track');
  const [selectedDomain, setSelectedDomain] = useState<AwsDomain | 'All'>('All');

  return (
    <div className="min-h-screen bg-[#fafaf7] text-[#181816]">
      <PublicHeader activeSection={activeSection} onSelectSection={setActiveSection} />
      <ExamBlueprintStrip selectedDomain={selectedDomain} onSelectDomain={setSelectedDomain} />

      <main className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12">
        <section className="lg:col-span-8">
          {activeSection === 'track' && (
            <StudyTrackView
              selectedDomain={selectedDomain}
              onOpenReviewers={() => setActiveSection('reviewers')}
            />
          )}
          {activeSection === 'reviewers' && <ReviewerLibraryView selectedDomain={selectedDomain} />}
          {activeSection === 'exam' && <PracticeExamView />}
          {activeSection === 'submit' && <SubmitNoteView />}
        </section>

        <div className="lg:col-span-4">
          <DomainSidebar
            selectedDomain={selectedDomain}
            onSelectDomain={setSelectedDomain}
            onSelectSection={setActiveSection}
          />
        </div>
      </main>
    </div>
  );
}
