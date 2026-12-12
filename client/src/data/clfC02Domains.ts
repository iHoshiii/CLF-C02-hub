import type { DomainInfo } from '../types/aws';

// Official AWS Certified Cloud Practitioner (CLF-C02) domain blueprint with AWS console chart colors.
export const CLF_C02_DOMAINS: DomainInfo[] = [
  {
    id: 'CloudConcepts',
    code: 'D1',
    label: 'Cloud Concepts',
    weight: 24,
    summary: 'Value of AWS Cloud, Well-Architected 6 pillars, Cloud Adoption Framework, and migration strategies.',
    examples: ['CapEx vs OpEx', 'Elasticity & Agility', 'Well-Architected Pillars', 'AWS DMS & Snowball'],
    barClass: 'bg-[#232f3e]',
  },
  {
    id: 'Security',
    code: 'D2',
    label: 'Security & Compliance',
    weight: 30,
    summary: 'Shared Responsibility Model, IAM access control, governance, encryption, and threat detection.',
    examples: ['Shared Responsibility', 'IAM Roles & MFA', 'CloudTrail & Config', 'GuardDuty, WAF, Shield'],
    barClass: 'bg-[#ec7211]',
  },
  {
    id: 'Technology',
    code: 'D3',
    label: 'Cloud Technology & Services',
    weight: 34,
    summary: 'Global infrastructure, compute, networking, storage, managed databases, and core AI/ML services.',
    examples: ['Regions, AZs, Edge', 'EC2 & Lambda', 'S3, EBS, EFS', 'RDS, DynamoDB, VPC'],
    barClass: 'bg-[#0972d3]',
  },
  {
    id: 'Billing',
    code: 'D4',
    label: 'Billing, Pricing, & Support',
    weight: 12,
    summary: 'Pricing models, cost visibility tools, consolidated billing, and AWS Support plan tiers.',
    examples: ['On-Demand vs Savings Plans', 'Cost Explorer & Budgets', 'AWS Organizations', 'Support Plans'],
    barClass: 'bg-[#037f0c]',
  },
];
