export type SevenRId =
  | 'retire'
  | 'retain'
  | 'rehost'
  | 'relocate'
  | 'repurchase'
  | 'replatform'
  | 'refactor';

export interface MigrationStrategy {
  id: SevenRId;
  name: string;
  nickname: string;
  color: string;
  meaning: string;
  example: string;
  effort: number;
  cloudBenefit: number;
}

// Seven AWS cloud migration strategies ordered from least change to full cloud-native rebuild.
export const SEVEN_RS: MigrationStrategy[] = [
  {
    id: 'retire',
    name: 'Retire',
    nickname: 'Turn off',
    color: '#d13212',
    meaning: 'Shut down old applications that your business no longer needs instead of wasting money moving them.',
    example: 'Decommissioning an unused internal reporting tool discovered during migration planning.',
    effort: 1,
    cloudBenefit: 1,
  },
  {
    id: 'retain',
    name: 'Retain',
    nickname: 'Keep for now',
    color: '#545b64',
    meaning: 'Leave specific apps on-premises for now (often due to compliance or licensing) and revisit them later.',
    example: 'Keeping a legacy payroll system on local servers until its hardware contract expires.',
    effort: 1,
    cloudBenefit: 0,
  },
  {
    id: 'rehost',
    name: 'Rehost',
    nickname: 'Lift and Shift',
    color: '#0073bb',
    meaning: 'Move an application to AWS exactly as-is with zero code changes for the fastest cloud migration.',
    example: 'Copying an existing on-premises web server directly onto Amazon EC2 instances.',
    effort: 2,
    cloudBenefit: 2,
  },
  {
    id: 'relocate',
    name: 'Relocate',
    nickname: 'Hypervisor move',
    color: '#005276',
    meaning: 'Move an entire virtualized environment (like VMware or Kubernetes) into AWS without changing apps or hardware.',
    example: 'Shifting live VMware virtual machines straight to VMware Cloud on AWS.',
    effort: 2,
    cloudBenefit: 2,
  },
  {
    id: 'repurchase',
    name: 'Repurchase',
    nickname: 'Drop and Shop',
    color: '#ec7211',
    meaning: 'Stop running your old custom or licensed software and buy a ready-made cloud SaaS product instead.',
    example: 'Replacing a self-hosted customer database with a cloud CRM like Salesforce.',
    effort: 2,
    cloudBenefit: 3,
  },
  {
    id: 'replatform',
    name: 'Replatform',
    nickname: 'Lift, Tinker, and Shift',
    color: '#6c62db',
    meaning: 'Move to AWS while making small cloud upgrades (without rewriting the core application code).',
    example: 'Moving an app to EC2 while swapping its self-managed database to managed Amazon RDS.',
    effort: 3,
    cloudBenefit: 3,
  },
  {
    id: 'refactor',
    name: 'Refactor',
    nickname: 'Re-architect',
    color: '#1d8102',
    meaning: 'Rebuild the application from scratch to unlock full cloud-native features like serverless and auto-scaling.',
    example: 'Breaking a legacy monolith into AWS Lambda functions, Amazon DynamoDB, and S3.',
    effort: 4,
    cloudBenefit: 4,
  },
];
