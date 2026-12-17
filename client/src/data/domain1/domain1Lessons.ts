import type { ReviewerNote } from '../../types/api';

const BASE = {
  awsDomain: 'CloudConcepts' as const,
  isOfficialTrack: true,
  trackStatus: 'Completed' as const,
  approvalStatus: 'Approved' as const,
  submittedBy: 'Admin',
  createdAt: '2026-12-14T00:00:00Z',
  updatedAt: '2026-12-15T00:00:00Z',
};

// Client-side Domain 1 (Cloud Concepts) official Study Track lessons.
export const DOMAIN_1_LESSONS: ReviewerNote[] = [
  {
    ...BASE,
    id: 1,
    trackOrder: 1,
    title: 'Lesson 1: Cloud Computing Basics, Availability & Scaling',
    sourceUrl: 'https://aws.amazon.com/what-is-cloud-computing/',
    contentMarkdown: [
      '[[widget:cloud-criteria]]',
      '',
      '> **AWS Terms Tip:** In AWS, a virtual **Server** is called an **Instance** (such as an Amazon EC2 instance).',
      '',
      '[[widget:resilience-video]]',
      '',
      '[[widget:scaling-comparison]]',
      '',
      '[[widget:elasticity]]',
    ].join('\n'),
  },
  {
    ...BASE,
    id: 2,
    trackOrder: 2,
    title: 'Lesson 2: AWS Well-Architected Framework',
    sourceUrl: 'https://aws.amazon.com/architecture/well-architected/',
    contentMarkdown: '[[widget:well-architected-video]]\n\n[[widget:well-architected]]\n\n[[widget:pillar-guide]]',
  },
  {
    ...BASE,
    id: 3,
    trackOrder: 3,
    title: 'Lesson 3: AWS CAF, Migration Strategies & Core Storage/DB',
    sourceUrl: 'https://aws.amazon.com/cloud-adoption-framework/',
    contentMarkdown: [
      '[[widget:aws-caf]]',
      '',
      '[[widget:seven-rs-video]]',
      '',
      '[[widget:seven-rs]]',
      '',
      '[[widget:migration-storage-video]]',
      '',
      '[[widget:migration-tools]]',
      '',
      '[[widget:core-databases]]',
      '',
      '[[widget:storage-backups]]',
    ].join('\n'),
  },
  {
    ...BASE,
    id: 4,
    trackOrder: 4,
    title: 'Lesson 4: Cloud Economics (TCO & CapEx vs. OpEx)',
    sourceUrl: 'https://aws.amazon.com/economics/',
    contentMarkdown: [
      '[[widget:cloud-economics-video]]',
      '',
      '[[widget:cloud-economics-capex]]',
      '',
      '[[widget:cloud-economics-terms]]',
    ].join('\n'),
  },
];
