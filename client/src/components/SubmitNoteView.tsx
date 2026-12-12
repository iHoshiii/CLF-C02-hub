import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS, type AwsDomain } from '../types/aws';
import { MarkdownPreview } from './MarkdownPreview';

// Community reviewer submission shell ready to call POST /api/reviewers/submit in Step 2.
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
    setFeedback('Submission form shell validated. Live POST /api/reviewers/submit wiring comes in Step 2.');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#181816]">Submit Community Reviewer</h2>
        <p className="mt-1 text-sm text-[#5c5c56]">
          New submissions enter the moderation queue as Pending until reviewed and approved.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 border border-[#e4e4de] bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[#363632]">
            Title
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Amazon S3 Storage Classes Summary"
              className="mt-1.5 w-full border border-[#d4d4cc] px-3 py-2 text-sm text-[#181816] focus:border-[#181816] focus:outline-none"
            />
          </label>

          <label className="block text-xs font-medium text-[#363632]">
            AWS Domain
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as AwsDomain)}
              className="mt-1.5 w-full border border-[#d4d4cc] bg-white px-3 py-2 text-sm text-[#181816] focus:border-[#181816] focus:outline-none"
            >
              {CLF_C02_DOMAINS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} ({item.weight}%)
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[#363632]">
            Contributor Name
            <input
              type="text"
              required
              value={contributor}
              onChange={(e) => setContributor(e.target.value)}
              placeholder="Your name or handle"
              className="mt-1.5 w-full border border-[#d4d4cc] px-3 py-2 text-sm text-[#181816] focus:border-[#181816] focus:outline-none"
            />
          </label>

          <label className="block text-xs font-medium text-[#363632]">
            Source URL (optional)
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://docs.aws.amazon.com/..."
              className="mt-1.5 w-full border border-[#d4d4cc] px-3 py-2 text-sm text-[#181816] focus:border-[#181816] focus:outline-none"
            />
          </label>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#363632]">Markdown Notes</span>
            <button
              type="button"
              onClick={() => setPreviewMode((prev) => !prev)}
              className="font-mono text-xs text-[#5c5c56] underline underline-offset-4 hover:text-[#181816]"
            >
              {previewMode ? 'Edit Markdown' : 'Preview'}
            </button>
          </div>

          {previewMode ? (
            <div className="mt-1.5 min-h-40 border border-[#e4e4de] bg-[#fafaf7] p-4">
              <MarkdownPreview content={markdown || '*Nothing to preview yet.*'} />
            </div>
          ) : (
            <textarea
              required
              rows={7}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write study notes in GitHub-flavored Markdown..."
              className="mt-1.5 w-full border border-[#d4d4cc] p-3 font-mono text-xs leading-relaxed text-[#181816] focus:border-[#181816] focus:outline-none"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            className="bg-[#181816] px-5 py-2.5 text-sm font-medium text-[#fafaf7] transition-colors hover:bg-[#363632]"
          >
            Submit for Review
          </button>
          {feedback && <p className="text-xs text-[#5c5c56]">{feedback}</p>}
        </div>
      </form>
    </div>
  );
}
