import type { ExamOption } from '../types/aws';

// Official CLF-C02 exam specs, overview copy, sample scenario, common pairs, and AWS links.
export const EXAM_FACTS = [
  { label: 'Exam code', value: 'CLF-C02' },
  { label: 'Questions', value: '65 (50 scored)' },
  { label: 'Time limit', value: '90 minutes' },
  { label: 'Passing score', value: '700 / 1000' },
  { label: 'Exam fee', value: '$100 USD' },
  { label: 'Validity', value: '3 years' },
];

export const ABOUT_PARAGRAPHS = [
  'The AWS Certified Cloud Practitioner (CLF-C02) is Amazon Web Services\'s entry-level certification. It validates practical understanding of the AWS Cloud, including why organizations move to the cloud, how AWS global infrastructure works, which core services solve common problems, how security responsibilities split between AWS and the customer, and how AWS billing and support tiers operate.',
  'Unlike Associate-level exams, CLF-C02 does not test hands-on coding, deep networking math, or CLI troubleshooting. Instead, questions present short business or technical scenarios and ask you to match them to the right AWS service, architecture principle, security control, or pricing model.',
  'Out of 65 questions, 50 count toward your scaled score (100 to 1,000, with 700 required to pass) and 15 are unscored experimental items mixed in without labels. Questions come in multiple-choice (1 of 4) and multiple-response (2 of 5) formats, with no penalty for wrong guesses.',
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Who should take CLF-C02',
    body: 'Students, career switchers, developers new to cloud, IT support staff, and non-technical roles with up to 6 months of AWS exposure.',
  },
  {
    title: 'Next step after CLF-C02',
    body: 'Most candidates progress to Associate-level paths like Solutions Architect (SAA-C03), Developer (DVA-C02), or Data Engineer (DEA-C01).',
  },
];

export const EXAM_DAY_NOTES = [
  'No prerequisites required, suitable for candidates with up to 6 months of cloud exposure.',
  'Delivered online via Pearson VUE proctoring or in person at an authorized test center.',
  'Passing earns a digital badge valid for 3 years plus a 50% discount voucher for your next AWS exam.',
  'A 14-day waiting period applies before retaking the exam if you do not pass.',
];

export const OFFICIAL_RESOURCES = [
  {
    label: 'AWS CLF-C02 Exam Guide (PDF)',
    url: 'https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf',
  },
  {
    label: 'AWS CLF-C02 Certification Page',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    label: 'AWS Skill Builder (Free Training)',
    url: 'https://skillbuilder.aws/',
  },
  {
    label: 'AWS Free Tier Overview',
    url: 'https://aws.amazon.com/free/',
  },
];

export const SAMPLE_QUESTION: {
  domain: string;
  prompt: string;
  options: { key: ExamOption; text: string }[];
  correct: ExamOption;
  explanation: string;
} = {
  domain: 'Domain 2: Security & Compliance',
  prompt:
    'A company runs a web application on Amazon EC2 instances. Which security task is the customer responsible for under the AWS Shared Responsibility Model?',
  options: [
    { key: 'A', text: 'Securing physical access to AWS data centers' },
    { key: 'B', text: 'Patching the guest operating system on the EC2 instances' },
    { key: 'C', text: 'Maintaining the virtualization hypervisor layer' },
    { key: 'D', text: 'Decommissioning failed physical storage drives' },
  ],
  correct: 'B',
  explanation:
    'With EC2 (IaaS), AWS secures the cloud (data centers, hardware, hypervisor). The customer secures what runs in the cloud, including patching the guest OS and configuring security groups.',
};

export const EXAM_TRAPS = [
  {
    pair: 'CloudTrail vs CloudWatch',
    distinction: 'CloudTrail audits who made API calls. CloudWatch monitors metrics, logs, and alarms.',
  },
  {
    pair: 'S3 vs EBS vs EFS',
    distinction: 'S3 is object storage (global HTTP). EBS is block storage for 1 EC2 AZ. EFS is shared Linux NFS.',
  },
  {
    pair: 'Security Groups vs NACLs',
    distinction: 'Security Groups are stateful at the instance level (allow only). NACLs are stateless at the subnet level (allow + deny).',
  },
  {
    pair: 'AWS vs Customer Responsibility',
    distinction: 'AWS secures OF the cloud (hardware, regions). Customer secures IN the cloud (IAM, data, EC2 OS).',
  },
];
