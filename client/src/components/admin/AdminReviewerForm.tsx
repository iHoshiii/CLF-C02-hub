import { useState, type FormEvent } from 'react';
import { CLF_C02_DOMAINS } from '../../data/clfC02Domains';
import type { AdminUpsertReviewerPayload, ReviewerNote } from '../../types/api';
import type { AwsDomain, TrackStatus } from '../../types/aws';

interface AdminReviewerFormProps {
  initial: ReviewerNote | null;
  saving: boolean;
  onSave: (payload: AdminUpsertReviewerPayload) => Promise<void>;
  onCancel: () => void;
}

// Create and edit form for Admin reviewer notes and Official Study Track metadata.
export function AdminReviewerForm({ initial, saving, onSave, onCancel }: AdminReviewerFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [awsDomain, setAwsDomain] = useState<AwsDomain>(initial?.awsDomain ?? 'CloudConcepts');
  const [isOfficialTrack, setIsOfficialTrack] = useState(initial?.isOfficialTrack ?? true);
  const [trackStatus, setTrackStatus] = useState<TrackStatus>(initial?.trackStatus ?? 'Planned');
  const [trackOrder, setTrackOrder] = useState(initial?.trackOrder ?? 1);
  const [submittedBy, setSubmittedBy] = useState(initial?.submittedBy ?? 'Admin');
  const [sourceUrl, setSourceUrl] = useState(initial?.sourceUrl ?? '');
  const [contentMarkdown, setContentMarkdown] = useState(initial?.contentMarkdown ?? '');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSave({
      title,
      contentMarkdown,
      awsDomain,
      isOfficialTrack,
      trackStatus,
      trackOrder: Number(trackOrder) || 0,
      submittedBy,
      sourceUrl: sourceUrl.trim() || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="aws-card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
        <h2 className="text-sm font-bold text-[#16191f]">
          {initial ? `Edit reviewer #${initial.id}` : 'New official reviewer'}
        </h2>
        <button type="button" onClick={onCancel} className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline">
          Cancel
        </button>
      </div>

      <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto p-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <label className="block text-xs font-bold">
            Title
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Domain
            <select value={awsDomain} onChange={(e) => setAwsDomain(e.target.value as AwsDomain)} className="aws-input mt-1 w-full px-3 py-1.5 text-sm font-normal">
              {CLF_C02_DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-bold">
              Track status
              <select value={trackStatus} onChange={(e) => setTrackStatus(e.target.value as TrackStatus)} className="aws-input mt-1 w-full px-2.5 py-1.5 text-xs font-normal">
                <option value="Planned">Planned</option>
                <option value="InProgress">InProgress</option>
                <option value="Completed">Completed</option>
              </select>
            </label>
            <label className="block text-xs font-bold">
              Track order
              <input type="number" value={trackOrder} onChange={(e) => setTrackOrder(Number(e.target.value))} className="aws-input mt-1 w-full px-2.5 py-1.5 text-xs font-normal" />
            </label>
          </div>
          <label className="flex items-center gap-2 text-xs font-bold">
            <input type="checkbox" checked={isOfficialTrack} onChange={(e) => setIsOfficialTrack(e.target.checked)} className="h-4 w-4 accent-[#232f3e]" />
            Include in Official Study Track
          </label>
          <label className="block text-xs font-bold">
            Author
            <input value={submittedBy} onChange={(e) => setSubmittedBy(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
          <label className="block text-xs font-bold">
            Source URL (optional)
            <input type="url" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} className="aws-input mt-1 w-full px-3 py-1.5 text-xs font-normal" />
          </label>
        </div>

        <label className="flex min-h-0 flex-col text-xs font-bold lg:col-span-7">
          Markdown content
          <textarea
            required
            value={contentMarkdown}
            onChange={(e) => setContentMarkdown(e.target.value)}
            className="aws-input mt-1 min-h-48 flex-1 resize-none p-3 font-mono text-xs font-normal leading-relaxed"
          />
        </label>
      </div>

      <div className="aws-card-footer flex shrink-0 justify-end gap-3 px-5 py-3">
        <button type="button" onClick={onCancel} className="aws-btn-normal px-4 py-1.5 text-xs">Cancel</button>
        <button type="submit" disabled={saving} className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-60">
          {saving ? 'Saving...' : 'Save reviewer'}
        </button>
      </div>
    </form>
  );
}
