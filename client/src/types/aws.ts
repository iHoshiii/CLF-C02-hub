// Domain and status types aligned with the ASP.NET Core 11 backend enums.
export type AwsDomain = 'CloudConcepts' | 'Security' | 'Technology' | 'Billing';

export type TrackStatus = 'Planned' | 'InProgress' | 'Completed';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export type ExamOption = 'A' | 'B' | 'C' | 'D';

export type PublicSection = 'track' | 'reviewers' | 'exam' | 'submit';

export interface DomainInfo {
  id: AwsDomain;
  code: string;
  label: string;
  weight: number;
  summary: string;
  barClass: string;
}

export const CLF_C02_DOMAINS: DomainInfo[] = [
  {
    id: 'CloudConcepts',
    code: 'D1',
    label: 'Cloud Concepts',
    weight: 24,
    summary: 'Value proposition, Well-Architected Framework, CAF, and cloud migration strategies.',
    barClass: 'bg-[#181816]',
  },
  {
    id: 'Security',
    code: 'D2',
    label: 'Security & Compliance',
    weight: 30,
    summary: 'Shared Responsibility Model, IAM, governance, encryption, and threat detection.',
    barClass: 'bg-[#c2570b]',
  },
  {
    id: 'Technology',
    code: 'D3',
    label: 'Cloud Technology & Services',
    weight: 34,
    summary: 'Global infrastructure, EC2, Lambda, VPC, S3, RDS, DynamoDB, and AI services.',
    barClass: 'bg-[#5c5c56]',
  },
  {
    id: 'Billing',
    code: 'D4',
    label: 'Billing, Pricing & Support',
    weight: 12,
    summary: 'Pricing models, Cost Explorer, AWS Organizations, Budgets, and Support plans.',
    barClass: 'bg-[#a3a39a]',
  },
];
