import { MarkdownPreview } from '../common/MarkdownPreview';
import { CloudCriteriaStrip } from '../lessons/domain1/lesson1/CloudCriteriaStrip';
import { ElasticityModel } from '../lessons/domain1/lesson1/ElasticityModel';
import { ResilienceVideoBlock } from '../lessons/domain1/lesson1/ResilienceVideoBlock';
import { ScalingComparisonModel } from '../lessons/domain1/lesson1/ScalingComparisonModel';
import { WellArchitectedDiagram } from '../lessons/domain1/lesson2/WellArchitectedDiagram';
import { WellArchitectedGuideCards } from '../lessons/domain1/lesson2/WellArchitectedGuideCards';
import { WellArchitectedVideoBlock } from '../lessons/domain1/lesson2/WellArchitectedVideoBlock';
import { AwsCafModel } from '../lessons/domain1/lesson3/AwsCafModel';
import { CoreDatabasesCards } from '../lessons/domain1/lesson3/CoreDatabasesCards';
import { MigrationStorageVideoBlock } from '../lessons/domain1/lesson3/MigrationStorageVideoBlock';
import { MigrationToolsGrid } from '../lessons/domain1/lesson3/MigrationToolsGrid';
import { SevenRsModel } from '../lessons/domain1/lesson3/SevenRsModel';
import { SevenRsVideoBlock } from '../lessons/domain1/lesson3/SevenRsVideoBlock';
import { StorageBackupsVisual } from '../lessons/domain1/lesson3/StorageBackupsVisual';
import { CloudEconomicsCapExModel } from '../lessons/domain1/lesson4/CloudEconomicsCapExModel';
import { CloudEconomicsTermsGrid } from '../lessons/domain1/lesson4/CloudEconomicsTermsGrid';
import { CloudEconomicsVideoBlock } from '../lessons/domain1/lesson4/CloudEconomicsVideoBlock';

interface LessonContentRendererProps {
  content: string;
}

const WIDGET_PATTERN = /^\[\[widget:([a-z-]+)\]\]$/gm;

// Splits lesson Markdown on [[widget:...]] markers to render interactive models inline.
export function LessonContentRenderer({ content }: LessonContentRendererProps) {
  const parts: { type: 'markdown' | 'widget'; value: string }[] = [];
  let lastIndex = 0;

  for (const match of content.matchAll(WIDGET_PATTERN)) {
    const start = match.index ?? 0;
    const before = content.slice(lastIndex, start).trim();
    if (before) parts.push({ type: 'markdown', value: before });
    parts.push({ type: 'widget', value: match[1] });
    lastIndex = start + match[0].length;
  }

  const tail = content.slice(lastIndex).trim();
  if (tail) parts.push({ type: 'markdown', value: tail });

  return (
    <div>
      {parts.map((part, idx) => {
        if (part.type === 'markdown') {
          return <MarkdownPreview key={`md-${idx}`} content={part.value} />;
        }
        if (part.value === 'cloud-criteria') return <CloudCriteriaStrip key={`w-${idx}`} />;
        if (part.value === 'resilience-video') return <ResilienceVideoBlock key={`w-${idx}`} />;
        if (part.value === 'scaling-comparison') return <ScalingComparisonModel key={`w-${idx}`} />;
        if (part.value === 'elasticity') return <ElasticityModel key={`w-${idx}`} />;
        if (part.value === 'well-architected-video') return <WellArchitectedVideoBlock key={`w-${idx}`} />;
        if (part.value === 'well-architected') return <WellArchitectedDiagram key={`w-${idx}`} />;
        if (part.value === 'pillar-guide') return <WellArchitectedGuideCards key={`w-${idx}`} />;
        if (part.value === 'aws-caf') return <AwsCafModel key={`w-${idx}`} />;
        if (part.value === 'seven-rs-video') return <SevenRsVideoBlock key={`w-${idx}`} />;
        if (part.value === 'seven-rs') return <SevenRsModel key={`w-${idx}`} />;
        if (part.value === 'migration-storage-video') return <MigrationStorageVideoBlock key={`w-${idx}`} />;
        if (part.value === 'migration-tools') return <MigrationToolsGrid key={`w-${idx}`} />;
        if (part.value === 'core-databases') return <CoreDatabasesCards key={`w-${idx}`} />;
        if (part.value === 'storage-backups') return <StorageBackupsVisual key={`w-${idx}`} />;
        if (part.value === 'cloud-economics-video') return <CloudEconomicsVideoBlock key={`w-${idx}`} />;
        if (part.value === 'cloud-economics-capex') return <CloudEconomicsCapExModel key={`w-${idx}`} />;
        if (part.value === 'cloud-economics-terms') return <CloudEconomicsTermsGrid key={`w-${idx}`} />;
        return null;
      })}
    </div>
  );
}
