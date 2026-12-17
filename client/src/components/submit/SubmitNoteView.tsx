import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import { submitCommunityReviewer } from '../../lib/publicApi';
import type { AwsDomain } from '../../types/aws';
import { SubmitMarkdownPane } from './SubmitMarkdownPane';

const MAX_MARKDOWN_LENGTH = 25_000;

// Live community reviewer submission form wired to POST /api/reviewers/submit.
export function SubmitNoteView() {
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState<AwsDomain>('CloudConcepts');
  const [contributor, setContributor] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [markdown, setMarkdown] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (markdown.length > MAX_MARKDOWN_LENGTH) {
      setError(`Markdown exceeds ${MAX_MARKDOWN_LENGTH.toLocaleString()} characters.`);
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitCommunityReviewer({
        title,
        contentMarkdown: markdown,
        awsDomain: domain,
        submittedBy: contributor,
        sourceUrl: sourceUrl.trim() || null,
      });
      setSuccess(`Submitted "${created.title}" (#${created.id}) as Pending admin approval.`);
      setTitle('');
      setMarkdown('');
      setSourceUrl('');
      setPreviewMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid h-full min-h-0 gap-4 overflow-hidden lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col justify-between overflow-hidden lg:col-span-5">
        <div>
          <div className="aws-card-header px-5 py-3.5 2xl:px-6 2xl:py-4">
            <h1 className="text-base font-bold text-[#16191f] 2xl:text-lg">Submit reviewer note</h1>
            <p className="mt-0.5 text-xs text-[#545b64]">New submissions stay hidden until approved by admin</p>
          </div>

          <div className="space-y-2.5 p-5 2xl:space-y-3.5 2xl:p-6">
            <label className="block text-xs font-bold text-[#16191f]">
              Title
              <input
                type="text"
                required
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Amazon S3 Storage Classes"
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              />
            </label>

            <label className="block text-xs font-bold text-[#16191f]">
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

            <label className="block text-xs font-bold text-[#16191f]">
              Contributor name
              <input
                type="text"
                required
                maxLength={120}
                value={contributor}
                onChange={(e) => setContributor(e.target.value)}
                placeholder="Your name or handle"
                className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal"
              />
            </label>

            <label className="block text-xs font-bold text-[#16191f]">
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
          <button type="submit" disabled={submitting} className="aws-btn-primary w-full px-4 py-2 text-xs disabled:opacity-60 2xl:text-sm">
            {submitting ? 'Submitting...' : 'Submit for review'}
          </button>
          {success && <p className="aws-panel-enter text-xs font-semibold text-[#1d8102]">{success}</p>}
          {error && <p className="aws-panel-enter text-xs font-semibold text-[#d13212]">{error}</p>}
        </div>
      </div>

      <SubmitMarkdownPane
        markdown={markdown}
        maxLength={MAX_MARKDOWN_LENGTH}
        previewMode={previewMode}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        onChange={setMarkdown}
      />
    </form>
  );
}
