import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { AwsDomain } from '../types/aws';
import { MarkdownPreview } from './MarkdownPreview';

// Cloudscape two-column community submission form prepared for Step 2 API wiring.
export function SubmitNoteView() {
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState<AwsDomain>('CloudConcepts');
  const [contributor, setContributor] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [markdown, setMarkdown] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback('Form validated. Live POST /api/reviewers/submit wiring comes in Step 2.');
  };

  return (
    <form onSubmit={handleSubmit} className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-5">
        <div>
          <div className="border-b border-[#e9ebed] bg-[#fafafa] px-5 py-3 2xl:px-6 2xl:py-4">
            <h1 className="text-base font-bold text-[#16191f] 2xl:text-lg">Submit reviewer note</h1>
            <p className="mt-0.5 text-xs text-[#5f6b7a]">Reviewed by admin before publishing</p>
          </div>

          <div className="space-y-2.5 p-5 2xl:space-y-3.5 2xl:p-6">
            <label className="block text-xs font-semibold text-[#16191f]">
              Title
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Amazon S3 Storage Classes"
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] px-3 py-2 text-sm font-normal text-[#16191f] focus:border-[#0972d3] focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-[#16191f]">
              AWS domain
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as AwsDomain)}
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] bg-white px-3 py-2 text-sm font-normal text-[#16191f] focus:border-[#0972d3] focus:outline-none"
              >
                {CLF_C02_DOMAINS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} ({item.weight}%)
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold text-[#16191f]">
              Contributor name
              <input
                type="text"
                required
                value={contributor}
                onChange={(e) => setContributor(e.target.value)}
                placeholder="Your name or handle"
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] px-3 py-2 text-sm font-normal text-[#16191f] focus:border-[#0972d3] focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-[#16191f]">
              Source URL (optional)
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://docs.aws.amazon.com/..."
                className="mt-1 w-full rounded-[6px] border border-[#aab7b8] px-3 py-2 text-sm font-normal text-[#16191f] focus:border-[#0972d3] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="space-y-2 border-t border-[#e9ebed] bg-[#fafafa] px-6 py-4">
          <button
            type="submit"
            className="w-full rounded-[20px] bg-[#ec7211] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#d9610b] active:scale-[0.98]"
          >
            Submit for review
          </button>
          {feedback && <p className="aws-panel-enter text-xs text-[#414d5c]">{feedback}</p>}
        </div>
      </div>

      <div className="flex min-h-0 flex-col overflow-hidden rounded-[8px] border border-[#e9ebed] bg-white shadow-[0_1px_2px_rgba(0,28,36,0.08)] lg:col-span-7">
        <div className="flex shrink-0 items-center justify-between border-b border-[#e9ebed] bg-[#fafafa] px-6 py-4">
          <span className="text-sm font-bold text-[#16191f]">Markdown content</span>
          <button
            type="button"
            onClick={() => setPreviewMode((prev) => !prev)}
            className="text-sm font-semibold text-[#0972d3] hover:underline"
          >
            {previewMode ? 'Edit markdown' : 'Preview'}
          </button>
        </div>

        <div className="flex min-h-0 flex-1 p-6">
          {previewMode ? (
            <div className="min-h-0 flex-1 overflow-hidden rounded-[6px] border border-[#e9ebed] bg-[#fafafa] p-4">
              <MarkdownPreview content={markdown || '*Nothing to preview yet.*'} />
            </div>
          ) : (
            <textarea
              required
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write concise Markdown study notes..."
              className="min-h-0 flex-1 resize-none rounded-[6px] border border-[#aab7b8] p-3.5 font-mono text-sm leading-relaxed text-[#16191f] focus:border-[#0972d3] focus:outline-none"
            />
          )}
        </div>
      </div>
    </form>
  );
}
