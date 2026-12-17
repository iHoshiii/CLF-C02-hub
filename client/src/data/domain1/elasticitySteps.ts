export interface ElasticityStep {
  id: string;
  time: string;
  label: string;
  demandPercent: number;
  servers: number;
  hourlyCost: number;
  statusNote: string;
  x: number;
  y: number;
}

// Five time-of-day demand checkpoints showing AWS Auto Scaling matching capacity to traffic.
export const ELASTICITY_STEPS: ElasticityStep[] = [
  {
    id: 'night',
    time: '2 AM',
    label: 'Quiet Night',
    demandPercent: 22,
    servers: 1,
    hourlyCost: 1,
    statusNote: 'Low traffic, only 1 server running (saves 75% vs fixed 4)',
    x: 48,
    y: 112,
  },
  {
    id: 'morning',
    time: '9 AM',
    label: 'Morning Rush',
    demandPercent: 52,
    servers: 2,
    hourlyCost: 2,
    statusNote: 'Traffic climbing, Auto Scaling launches Server #2',
    x: 164,
    y: 74,
  },
  {
    id: 'peak',
    time: '1 PM',
    label: 'Peak Spike',
    demandPercent: 95,
    servers: 4,
    hourlyCost: 4,
    statusNote: 'Peak demand, all 4 servers active so app stays fast',
    x: 280,
    y: 26,
  },
  {
    id: 'evening',
    time: '6 PM',
    label: 'Evening Drop',
    demandPercent: 50,
    servers: 2,
    hourlyCost: 2,
    statusNote: 'Demand easing, Auto Scaling terminates 2 extra servers',
    x: 396,
    y: 76,
  },
  {
    id: 'late',
    time: '11 PM',
    label: 'Late Night',
    demandPercent: 24,
    servers: 1,
    hourlyCost: 1,
    statusNote: 'Back to 1 server, zero spend on idle machines',
    x: 512,
    y: 110,
  },
];
