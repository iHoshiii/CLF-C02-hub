import { useState } from 'react';
import type { AwsDomain } from '../types/aws';
import { MarkdownPreview } from './MarkdownPreview';

interface ReviewerLibraryViewProps {
  selectedDomain: AwsDomain | 'All';
}

const SAMPLE_ARTICLE = `## Shared Responsibility Model

AWS secures **security of the cloud** (physical facilities, hypervisor, host OS, managed infrastructure). Customers secure **security in the cloud** (IAM configuration, guest OS patching on EC2, encryption choices, security groups).

### Quick Exam Distinctions
- \`Amazon EC2\`: you patch the guest operating system and manage firewall rules.
- \`Amazon S3\` / \`DynamoDB\`: AWS manages the underlying OS and hardware; you manage bucket policies and encryption.
- \`AWS IAM\`: always enable MFA on the root user and use roles instead of long-lived access keys.

> Exam tip: whenever a question mentions patching an EC2 instance OS or configuring Security Groups, the answer is Customer responsibility.`;

// Document-first Reviewer Library preview with search input and Markdown reading column.
export function ReviewerLibraryView({ selectedDomain }: ReviewerLibraryViewProps) {
  const [query, setQuery] = useState('');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#181816]">Reviewer Library</h2>
          <p className="mt-1 text-sm text-[#5c5c56]">
            Approved official and community study notes ({selectedDomain === 'All' ? 'All domains' : selectedDomain}).
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter notes by keyword..."
          className="w-full border border-[#d4d4cc] bg-white px-3 py-1.5 text-sm text-[#181816] placeholder:text-[#85857d] focus:border-[#181816] focus:outline-none sm:w-64"
        />
      </div>

      <div className="border border-[#e4e4de] bg-white p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#ecece7] pb-4 font-mono text-xs text-[#767670]">
          <span>DOMAIN: SECURITY</span>
          <span>SOURCE: OFFICIAL TRACK</span>
        </div>

        <MarkdownPreview content={SAMPLE_ARTICLE} />
      </div>
    </div>
  );
}
