import { CloudCriteriaStrip } from './CloudCriteriaStrip';
import { ElasticityModel } from './ElasticityModel';
import { MarkdownPreview } from './MarkdownPreview';
import { ScalingComparisonModel } from './ScalingComparisonModel';
import { WellArchitectedDiagram } from './WellArchitectedDiagram';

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
        if (part.value === 'scaling-comparison') return <ScalingComparisonModel key={`w-${idx}`} />;
        if (part.value === 'elasticity') return <ElasticityModel key={`w-${idx}`} />;
        if (part.value === 'well-architected') return <WellArchitectedDiagram key={`w-${idx}`} />;
        return null;
      })}
    </div>
  );
}
