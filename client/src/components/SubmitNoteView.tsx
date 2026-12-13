import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS } from '../data/clfC02Domains';
import type { AwsDomain } from '../types/aws';
import { MarkdownPreview } from './MarkdownPreview';

// Pure Cloudscape Visual Refresh two-column community submission form.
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
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-5">
        <div>
          <div className="aws-card-header px-5 py-3.5 2xl:px-6 2xl:py-4">
            <h1 className="text-base font-bold text-[#0f141a] 2xl:text-lg">Submit reviewer note</h1>
            <p className="mt-0.5 text-xs text-[#5f6b7a]">Reviewed by admin before publishing</p>
          </div>

          <div className="space-y-2.5 p-5 2xl:space-y-3.5 2xl:p-6">
            <label className="block text-xs font-bold text-[#0f141a]">
              Title
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Amazon S3 Storage Classes"
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              />
            </label>

            <label className="block text-xs font-bold text-[#0f141a]">
              AWS domain
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as AwsDomain)}
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              >
                {CLF_C02_DOMAINS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} ({item.weight}%)
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-bold text-[#0f141a]">
              Contributor name
              <input
                type="text"
                required
                value={contributor}
                onChange={(e) => setContributor(e.target.value)}
                placeholder="Your name or handle"
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              />
            </label>

            <label className="block text-xs font-bold text-[#0f141a]">
              Source URL (optional)
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://docs.aws.amazon.com/..."
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              />
            </label>
          </div>
        </div>

        <div className="aws-card-footer space-y-2 px-5 py-3.5 2xl:px-6 2xl:py-4">
          <button type="submit" className="aws-btn-primary w-full px-4 py-2 text-xs 2xl:text-sm">
            Submit for review
          </button>
          {feedback && <p className="aws-panel-enter text-xs text-[#414d5c]">{feedback}</p>}
        </div>
      </div>

      <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-7">
        <div className="aws-card-header flex shrink-0 items-center justify-between px-6 py-3.5 2xl:py-4">
          <span className="text-sm font-bold text-[#0f141a]">Markdown content</span>
          <button
            type="button"
            onClick={() => setPreviewMode((prev) => !prev)}
            className="text-sm font-bold text-[#006ce0] hover:text-[#0057b7] hover:underline"
          >
            {previewMode ? 'Edit markdown' : 'Preview'}
          </button>
        </div>

        <div className="flex min-h-0 flex-1 p-5 2xl:p-6">
          {previewMode ? (
            <div className="min-h-0 flex-1 overflow-hidden rounded-[8px] border border-[#e9ebed] bg-[#f8f9fa] p-4">
              <MarkdownPreview content={markdown || '*Nothing to preview yet.*'} />
            </div>
          ) : (
            <textarea
              required
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write concise Markdown study notes..."
              className="aws-input min-h-0 flex-1 resize-none p-3.5 font-mono text-sm leading-relaxed"
            />
          )}
        </div>
      </div>
    </form>
  );
}
