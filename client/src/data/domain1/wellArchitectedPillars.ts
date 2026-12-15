export interface PillarPractice {
  term: string;
  meaning: string;
}

export interface WellArchitectedPillar {
  id: string;
  name: string;
  lines: [string] | [string, string];
  color: string;
  cx: number;
  cy: number;
  arrowPath: string;
  coreQuestion: string;
  awsTools: string[];
  simpleFocus: string;
  practices: PillarPractice[];
}

// Six AWS Well-Architected Framework pillars with plain-English focus, practices, and AWS tools.
export const WELL_ARCHITECTED_PILLARS: WellArchitectedPillar[] = [
  {
    id: 'operational-excellence',
    name: 'Operational Excellence',
    lines: ['Operational', 'Excellence'],
    color: '#de3a5b',
    cx: 280,
    cy: 58,
    arrowPath: 'M 366 68 Q 402 80 426 105',
    coreQuestion: 'How do we run and improve operations smoothly?',
    awsTools: ['CloudFormation', 'CloudWatch', 'Systems Manager'],
    simpleFocus: 'Run and monitor your systems smoothly while always improving how your team operates.',
    practices: [
      { term: 'Operations as code', meaning: 'Automate setup and updates instead of manual clicking.' },
      { term: 'Small, reversible changes', meaning: 'Ship tiny updates so rollbacks stay fast and safe.' },
      { term: 'Anticipate and learn', meaning: 'Practice handling failures early and share lessons after.' },
    ],
  },
  {
    id: 'security',
    name: 'Security',
    lines: ['Security'],
    color: '#d645b0',
    cx: 464,
    cy: 152,
    arrowPath: 'M 476 206 Q 486 240 476 274',
    coreQuestion: 'How do we protect accounts, systems, and data?',
    awsTools: ['IAM', 'AWS KMS', 'CloudTrail', 'GuardDuty'],
    simpleFocus: 'Protect data, systems, and AWS accounts from unauthorized access or attacks.',
    practices: [
      { term: 'Least privilege', meaning: 'Give users only the exact permissions they need.' },
      { term: 'Traceability and layers', meaning: 'Log every action and guard network, servers, apps, and data.' },
      { term: 'Encrypt everywhere', meaning: 'Protect stored and moving data, and rehearse breach plans.' },
    ],
  },
  {
    id: 'reliability',
    name: 'Reliability',
    lines: ['Reliability'],
    color: '#a354d8',
    cx: 464,
    cy: 328,
    arrowPath: 'M 426 375 Q 402 400 366 412',
    coreQuestion: 'How do we stay online and recover fast from failure?',
    awsTools: ['Auto Scaling', 'Multi-AZ', 'AWS Backup'],
    simpleFocus: 'Keep workloads running consistently and recover quickly when something breaks.',
    practices: [
      { term: 'Auto-recover and test', meaning: 'Detect failures automatically and test backups safely.' },
      { term: 'Scale horizontally', meaning: 'Use multiple smaller servers so one failure stays minor.' },
      { term: 'Stop guessing capacity', meaning: 'Use auto-scaling and automation instead of guessing.' },
    ],
  },
  {
    id: 'performance-efficiency',
    name: 'Performance Efficiency',
    lines: ['Performance', 'Efficiency'],
    color: '#6c62db',
    cx: 280,
    cy: 422,
    arrowPath: 'M 194 412 Q 158 400 134 375',
    coreQuestion: 'How do we pick the right tech so apps stay fast?',
    awsTools: ['AWS Lambda', 'CloudFront', 'Global Regions'],
    simpleFocus: 'Use computing resources smartly so your system stays fast as demand changes.',
    practices: [
      { term: 'Managed services', meaning: 'Let AWS run complex tech like AI and databases for you.' },
      { term: 'Go global and serverless', meaning: 'Launch in nearby Regions and use AWS Lambda without servers.' },
      { term: 'Mechanical sympathy', meaning: 'Experiment often and pick the exact right tool for the job.' },
    ],
  },
  {
    id: 'cost-optimization',
    name: 'Cost Optimization',
    lines: ['Cost', 'Optimization'],
    color: '#5c8be0',
    cx: 96,
    cy: 328,
    arrowPath: 'M 84 274 Q 74 240 84 206',
    coreQuestion: 'How do we deliver value at the lowest possible cost?',
    awsTools: ['AWS Budgets', 'Cost Explorer', 'Savings Plans'],
    simpleFocus: 'Deliver the best business value while spending the lowest possible amount.',
    practices: [
      { term: 'Pay for what you use', meaning: 'Avoid paying for extra servers sitting unused.' },
      { term: 'Rightsize machines', meaning: 'Pick the server size your app actually needs.' },
      { term: 'Turn off idle gear', meaning: 'Shut down test and unused resources when not needed.' },
    ],
  },
  {
    id: 'sustainability',
    name: 'Sustainability',
    lines: ['Sustainability'],
    color: '#67d1e6',
    cx: 96,
    cy: 152,
    arrowPath: 'M 134 105 Q 158 80 194 68',
    coreQuestion: 'How do we reduce energy use and carbon footprint?',
    awsTools: ['AWS Graviton', 'Managed Services', 'Carbon Footprint Tool'],
    simpleFocus: 'Lower the energy use, hardware waste, and carbon footprint of cloud workloads.',
    practices: [
      { term: 'Measure and set goals', meaning: 'Track energy impact and set long-term carbon targets.' },
      { term: 'Maximize utilization', meaning: 'Keep servers well used instead of wasting idle power.' },
      { term: 'Efficient hardware', meaning: 'Adopt newer energy-saving tech and shared managed services.' },
    ],
  },
];
