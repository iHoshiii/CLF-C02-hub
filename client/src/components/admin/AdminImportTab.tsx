import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { bulkImportTopic } from '../../lib/adminApi';

interface AdminImportTabProps {
  token: string;
}

const SAMPLE_IMPORT_JSON = JSON.stringify(
  {
    reviewer: {
      title: 'AWS Shared Responsibility Model',
      contentMarkdown: '## Shared Responsibility\n\n- **AWS:** Security OF the cloud.\n- **Customer:** Security IN the cloud.',
      awsDomain: 'Security',
      isOfficialTrack: true,
      trackStatus: 'Completed',
      trackOrder: 1,
      submittedBy: 'Admin',
      sourceUrl: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    },
    questions: [
      {
        awsDomain: 'Security',
        questionText: 'Which task is the customer responsible for on Amazon EC2?',
        optionA: 'Physical data center security',
        optionB: 'Patching the guest operating system',
        optionC: 'Replacing failed host disks',
        optionD: 'Hypervisor patching',
        correctOption: 'B',
        explanation: 'Customers manage the guest OS and application layer on Amazon EC2.',
        isPublished: true,
      },
    ],
  },
  null,
  2
);

// AI-friendly JSON bulk import tab calling POST /api/admin/import in one request.
export function AdminImportTab({ token }: AdminImportTabProps) {
  const qc = useQueryClient();
  const [rawJson, setRawJson] = useState(SAMPLE_IMPORT_JSON);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleImport = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setResult('');
    try {
      JSON.parse(rawJson);
    } catch {
      setError('Invalid JSON syntax. Check brackets and quotes before importing.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await bulkImportTopic(token, rawJson);
      setResult(
        `Imported "${response.reviewer.title}" (#${response.reviewer.id}) with ${response.importedQuestionCount} linked question(s).`
      );
      void qc.invalidateQueries({ queryKey: ['admin-questions'] });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bulk import failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleImport} className="aws-card flex h-full min-h-0 flex-col overflow-hidden">
      <div className="aws-card-header flex shrink-0 items-center justify-between px-5 py-3">
        <div>
          <h2 className="text-sm font-bold text-[#16191f]">AI-friendly bulk JSON import</h2>
          <p className="text-xs text-[#545b64]">POST /api/admin/import creates 1 reviewer note plus linked exam questions</p>
        </div>
        <button
          type="button"
          onClick={() => setRawJson(SAMPLE_IMPORT_JSON)}
          className="text-xs font-bold text-[#0073bb] hover:text-[#005276] hover:underline"
        >
          Load sample JSON
        </button>
      </div>

      <div className="flex min-h-0 flex-1 p-5">
        <textarea
          required
          value={rawJson}
          onChange={(e) => setRawJson(e.target.value)}
          className="aws-input min-h-0 flex-1 resize-none p-3.5 font-mono text-xs leading-relaxed"
        />
      </div>

      <div className="aws-card-footer flex shrink-0 flex-wrap items-center justify-between gap-3 px-5 py-3">
        <div className="text-xs font-semibold">
          {result && <span className="text-[#1d8102]">{result}</span>}
          {error && <span className="text-[#d13212]">{error}</span>}
        </div>
        <button type="submit" disabled={submitting} className="aws-btn-primary px-5 py-1.5 text-xs disabled:opacity-60">
          {submitting ? 'Importing...' : 'Import JSON'}
        </button>
      </div>
    </form>
  );
}
