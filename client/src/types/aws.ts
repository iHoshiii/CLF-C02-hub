// Domain and navigation types aligned with the ASP.NET Core 11 backend enums.
export type AwsDomain = 'CloudConcepts' | 'Security' | 'Technology' | 'Billing';

export type TrackStatus = 'Planned' | 'InProgress' | 'Completed';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export type ExamOption = 'A' | 'B' | 'C' | 'D';

export type PublicSection = 'overview' | 'track' | 'exam' | 'submit';

export type OverviewTab = 'about' | 'domains' | 'sample' | 'traps';

export interface DomainInfo {
  id: AwsDomain;
  code: string;
  label: string;
  weight: number;
  summary: string;
  examples: string[];
  barClass: string;
}
