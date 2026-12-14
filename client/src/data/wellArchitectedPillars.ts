export interface WellArchitectedPillar {
  id: string;
  name: string;
  lines: [string] | [string, string];
  color: string;
  cx: number;
  cy: number;
  arrowPath: string;
  simpleFocus: string;
  examKeywords: string[];
}

// Six AWS Well-Architected Framework pillars positioned in a clockwise hexagonal cycle.
export const WELL_ARCHITECTED_PILLARS: WellArchitectedPillar[] = [
  {
    id: 'operational-excellence',
    name: 'Operational Excellence',
    lines: ['Operational', 'Excellence'],
    color: '#de3a5b',
    cx: 280,
    cy: 58,
    arrowPath: 'M 366 68 Q 402 80 426 105',
    simpleFocus: 'Run and monitor your systems smoothly, and continuously improve supporting processes and procedures.',
    examKeywords: ['Operations as code', 'Small reversible changes', 'Refine procedures frequently', 'Anticipate failures', 'Learn from failures'],
  },
  {
    id: 'security',
    name: 'Security',
    lines: ['Security'],
    color: '#d645b0',
    cx: 464,
    cy: 152,
    arrowPath: 'M 476 206 Q 486 240 476 274',
    simpleFocus: 'Protect data, systems, and AWS accounts through strong identity controls, monitoring, and encryption.',
    examKeywords: ['Least privilege', 'Maintain traceability', 'Security at all layers', 'Encrypt in transit and at rest', 'Automate security'],
  },
  {
    id: 'reliability',
    name: 'Reliability',
    lines: ['Reliability'],
    color: '#a354d8',
    cx: 464,
    cy: 328,
    arrowPath: 'M 426 375 Q 402 400 366 412',
    simpleFocus: 'Make sure workloads work consistently and recover quickly from infrastructure or service disruptions.',
    examKeywords: ['Auto-recover from failure', 'Test recovery procedures', 'Scale horizontally', 'Stop guessing capacity', 'Automate change'],
  },
  {
    id: 'performance-efficiency',
    name: 'Performance Efficiency',
    lines: ['Performance', 'Efficiency'],
    color: '#6c62db',
    cx: 280,
    cy: 422,
    arrowPath: 'M 194 412 Q 158 400 134 375',
    simpleFocus: 'Use computing resources smartly so your system stays fast as demand and technology evolve.',
    examKeywords: ['Democratize advanced tech', 'Go global in minutes', 'Serverless (AWS Lambda)', 'Experiment often', 'Mechanical sympathy'],
  },
  {
    id: 'cost-optimization',
    name: 'Cost Optimization',
    lines: ['Cost', 'Optimization'],
    color: '#5c8be0',
    cx: 96,
    cy: 328,
    arrowPath: 'M 84 274 Q 74 240 84 206',
    simpleFocus: 'Deliver business value at the lowest possible price point by avoiding unnecessary cloud spend.',
    examKeywords: ['Pay only for what you use', 'Rightsizing', 'Turn off idle resources', 'Match supply to demand', 'Measure cost efficiency'],
  },
  {
    id: 'sustainability',
    name: 'Sustainability',
    lines: ['Sustainability'],
    color: '#67d1e6',
    cx: 96,
    cy: 152,
    arrowPath: 'M 134 105 Q 158 80 194 68',
    simpleFocus: 'Minimize the environmental impact, energy use, and carbon footprint of running cloud workloads.',
    examKeywords: ['Understand impact', 'Set sustainability goals', 'Maximize utilization', 'Efficient hardware', 'Use managed services'],
  },
];
