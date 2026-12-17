export interface CafPhase {
  id: string;
  name: string;
  color: string;
  summary: string;
  example: string;
}

export interface CafPerspective {
  id: string;
  name: string;
  group: 'business' | 'technical';
  role: string;
}

// Four AWS CAF adoption phases ordered from starter testing to full cloud-native modernization.
export const CAF_PHASES: CafPhase[] = [
  {
    id: 'project',
    name: 'Project',
    color: '#0073bb',
    summary: 'Test AWS with a few small starter projects to learn how cloud works and prove early value.',
    example: 'Launching a small internal web tool or test server on AWS before touching core systems.',
  },
  {
    id: 'foundation',
    name: 'Foundation',
    color: '#005276',
    summary: 'Set up your core cloud environment, security rules, billing controls, and team cloud skills.',
    example: 'Configuring IAM access, core networking, budgets, and training staff for cloud operations.',
  },
  {
    id: 'migration',
    name: 'Migration',
    color: '#ec7211',
    summary: 'Move your main production applications and business databases from on-premises into AWS.',
    example: 'Transferring main customer apps and databases into AWS with minimal downtime.',
  },
  {
    id: 'reinvention',
    name: 'Reinvention',
    color: '#1d8102',
    summary: 'Modernize how your business works and build brand-new cloud-native products on AWS.',
    example: 'Adopting serverless AWS Lambda, managed AI services, and rapid global feature releases.',
  },
];

// Six AWS CAF perspectives split evenly into Business Focus and Technical Focus.
export const CAF_PERSPECTIVES: CafPerspective[] = [
  {
    id: 'business',
    name: 'Business',
    group: 'business',
    role: 'Makes sure cloud spending and projects support real business goals and measurable growth.',
  },
  {
    id: 'people',
    name: 'People',
    group: 'business',
    role: 'Builds cloud skills, updates team roles, and helps staff adapt smoothly to new cloud ways of working.',
  },
  {
    id: 'governance',
    name: 'Governance',
    group: 'business',
    role: 'Tracks cloud costs, manages risk, and sets clear policies so teams stay compliant and on budget.',
  },
  {
    id: 'platform',
    name: 'Platform',
    group: 'technical',
    role: 'Designs and builds scalable, reliable AWS architectures for apps, storage, and data pipelines.',
  },
  {
    id: 'security',
    name: 'Security',
    group: 'technical',
    role: 'Protects AWS accounts, identities, networks, and data to keep workloads safe and compliant.',
  },
  {
    id: 'operations',
    name: 'Operations',
    group: 'technical',
    role: 'Monitors, automates, and runs daily cloud workloads smoothly so services stay reliable.',
  },
];
