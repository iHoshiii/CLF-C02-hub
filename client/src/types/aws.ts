// Domain and status types aligned with the ASP.NET Core 11 backend enums.
export type AwsDomain = 'CloudConcepts' | 'Security' | 'Technology' | 'Billing';

export type TrackStatus = 'Planned' | 'InProgress' | 'Completed';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export type ExamOption = 'A' | 'B' | 'C' | 'D';

export interface DomainInfo {
  id: AwsDomain;
  label: string;
  weight: string;
  summary: string;
}

export const CLF_C02_DOMAINS: DomainInfo[] = [
  {
    id: 'CloudConcepts',
    label: 'Cloud Concepts',
    weight: '24%',
    summary: 'AWS Cloud value proposition, Well-Architected Framework, and migration strategies.',
  },
  {
    id: 'Security',
    label: 'Security & Compliance',
    weight: '30%',
    summary: 'Shared Responsibility Model, IAM, governance, and core AWS security services.',
  },
  {
    id: 'Technology',
    label: 'Cloud Technology & Services',
    weight: '34%',
    summary: 'Global infrastructure, compute, networking, storage, databases, and AI/ML services.',
  },
  {
    id: 'Billing',
    label: 'Billing, Pricing & Support',
    weight: '12%',
    summary: 'Pricing models, Cost Explorer, AWS Organizations, and Support plans.',
  },
];
