import type { DomainInfo } from '../types/aws';

// Official CLF-C02 domain blueprint using plain-English descriptions and AWS chart colors.
export const CLF_C02_DOMAINS: DomainInfo[] = [
  {
    id: 'CloudConcepts',
    code: 'D1',
    label: 'Cloud Concepts',
    weight: 24,
    summary: 'Why use the cloud, design rules (Well-Architected Framework), moving to the cloud, and cloud cost savings.',
    examples: ['Cloud Criteria', 'Well-Architected Framework', 'CAF & Migration', 'TCO & CapEx vs OpEx'],
    barClass: 'bg-[#232f3e]',
  },
  {
    id: 'Security',
    code: 'D2',
    label: 'Security & Compliance',
    weight: 30,
    summary: 'Who is responsible for what (Shared Responsibility Model), access control (IAM), encryption, and security tools.',
    examples: ['Shared Responsibility', 'IAM Roles & MFA', 'Encryption & KMS', 'CloudTrail, GuardDuty, WAF'],
    barClass: 'bg-[#ec7211]',
  },
  {
    id: 'Technology',
    code: 'D3',
    label: 'Cloud Technology & Services',
    weight: 34,
    summary: "Core AWS services (compute, storage, databases, networking, AI/ML) and how AWS's global network works.",
    examples: ['Regions, AZs, Edge', 'EC2 & Lambda', 'S3, EBS, EFS', 'RDS, DynamoDB, VPC, AI/ML'],
    barClass: 'bg-[#0073bb]',
  },
  {
    id: 'Billing',
    code: 'D4',
    label: 'Billing, Pricing, & Support',
    weight: 12,
    summary: 'Pricing models (like On-Demand vs. Reserved), budget tools, and AWS Support plans.',
    examples: ['On-Demand vs Reserved', 'Savings Plans & Spot', 'Budgets & Cost Explorer', 'AWS Support Plans'],
    barClass: 'bg-[#1d8102]',
  },
];
