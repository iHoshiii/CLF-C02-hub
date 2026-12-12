import type { AwsDomain, PublicSection } from '../types/aws';
import { useDirectionalState } from '../hooks/useDirectionalState';
import { PublicHeader } from '../components/PublicHeader';
import { ExamOverviewView } from '../components/overview/ExamOverviewView';
import { StudyTrackView } from '../components/StudyTrackView';
import { PracticeExamView } from '../components/PracticeExamView';
import { SubmitNoteView } from '../components/SubmitNoteView';

const SECTION_ORDER: readonly PublicSection[] = ['overview', 'track', 'exam', 'submit'];
const DOMAIN_ORDER: readonly AwsDomain[] = ['CloudConcepts', 'Security', 'Technology', 'Billing'];

// Viewport-locked AWS Cloudscape shell ("/") with directional horizontal and vertical transitions.
export function StudyHubPage() {
  const section = useDirectionalState(SECTION_ORDER, 'overview', 'horizontal');
  const domain = useDirectionalState(DOMAIN_ORDER, 'CloudConcepts', 'vertical');

  const handleOpenDomainTrack = (targetDomain: AwsDomain) => {
    domain.setValue(targetDomain);
    section.setValue('track');
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f2f3f3] text-[#16191f]">
      <PublicHeader activeSection={section.value} onSelectSection={section.setValue} />

      <main className="mx-auto min-h-0 w-full max-w-[1400px] flex-1 overflow-y-auto px-4 py-3 sm:px-8 lg:overflow-hidden 2xl:py-5">
        <div key={section.value} className={`${section.enterClass} h-full min-h-0`}>
          {section.value === 'overview' && (
            <ExamOverviewView
              onOpenDomainTrack={handleOpenDomainTrack}
              onSelectSection={section.setValue}
            />
          )}
          {section.value === 'track' && (
            <StudyTrackView
              selectedDomain={domain.value}
              domainEnterClass={domain.enterClass}
              onSelectDomain={domain.setValue}
              onSelectSection={section.setValue}
            />
          )}
          {section.value === 'exam' && <PracticeExamView onSelectSection={section.setValue} />}
          {section.value === 'submit' && <SubmitNoteView />}
        </div>
      </main>
    </div>
  );
}
