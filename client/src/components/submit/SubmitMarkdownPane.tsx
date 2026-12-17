import { MarkdownPreview } from '../common/MarkdownPreview';

interface SubmitMarkdownPaneProps {
  markdown: string;
  maxLength: number;
  previewMode: boolean;
  onTogglePreview: () => void;
  onChange: (value: string) => void;
}

// Markdown editor and live preview pane for the public reviewer submission form.
export function SubmitMarkdownPane({
  markdown,
  maxLength,
  previewMode,
  onTogglePreview,
  onChange,
}: SubmitMarkdownPaneProps) {
  return (
    <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-7">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-6 py-3.5 2xl:py-4">
        <span className="text-sm font-bold text-[#16191f]">
          Markdown content ({markdown.length.toLocaleString()} / {maxLength.toLocaleString()})
        </span>
        <button
          type="button"
          onClick={onTogglePreview}
          className="text-sm font-bold text-[#0073bb] hover:text-[#005276] hover:underline"
        >
          {previewMode ? 'Edit markdown' : 'Preview'}
        </button>
      </div>

      <div className="flex min-h-0 flex-1 p-5 2xl:p-6">
        {previewMode ? (
          <div className="min-h-0 flex-1 overflow-y-auto rounded-[4px] border border-[#d5dbdb] bg-[#fafafa] p-4">
            <MarkdownPreview content={markdown || '*Nothing to preview yet.*'} />
          </div>
        ) : (
          <textarea
            required
            maxLength={maxLength}
            value={markdown}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Write concise Markdown study notes..."
            className="aws-input min-h-0 flex-1 resize-none p-3.5 font-mono text-sm leading-relaxed"
          />
        )}
      </div>
    </div>
  );
}
