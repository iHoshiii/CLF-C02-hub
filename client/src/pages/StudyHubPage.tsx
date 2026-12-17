import type { AwsDomain, PublicSection } from '../types/aws';
import { useDirectionalState } from '../hooks/useDirectionalState';
import { PublicHeader } from '../components/common/PublicHeader';
import { ExamOverviewView } from '../components/overview/ExamOverviewView';
import { StudyTrackView } from '../components/study-track/StudyTrackView';
import { PracticeExamView } from '../components/exam/PracticeExamView';

const SECTION_ORDER: readonly PublicSection[] = ['overview', 'track', 'exam'];
const DOMAIN_ORDER: readonly AwsDomain[] = ['CloudConcepts', 'Security', 'Technology', 'Billing'];

// Viewport-locked AWS console shell with directional transitions.
export function StudyHubPage() {
  const section = useDirectionalState(SECTION_ORDER, 'overview', 'horizontal', 'section');
  const domain = useDirectionalState(DOMAIN_ORDER, 'CloudConcepts', 'horizontal', 'domain');

  const handleOpenDomainTrack = (targetDomain: AwsDomain) => {
    domain.setValue(targetDomain);
    section.setValue('track');
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f2f3f3] text-[#16191f]">
      <PublicHeader activeSection={section.value} onSelectSection={section.setValue} />

      <main className="min-h-0 w-full flex-1 overflow-y-auto px-4 py-3 sm:px-6 lg:overflow-hidden 2xl:px-8 2xl:py-4">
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
            />
          )}
          {section.value === 'exam' && <PracticeExamView onSelectSection={section.setValue} />}
        </div>
      </main>
    </div>
  );
}
