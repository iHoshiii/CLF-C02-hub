export type CloudCriterionIconId = 'self-service' | 'network' | 'pooling' | 'elasticity' | 'measured';

export interface CloudCriterion {
  id: CloudCriterionIconId;
  title: string;
  color: string;
  meaning: string;
  awsExample: string;
}

// Five core cloud computing criteria for the Lesson 1 interactive icon strip.
export const CLOUD_CRITERIA: CloudCriterion[] = [
  {
    id: 'self-service',
    title: 'On-demand self-service',
    color: '#ec7211',
    meaning: 'Spin up servers, storage, or databases yourself in minutes without calling anyone or waiting on IT tickets.',
    awsExample: 'Launching an Amazon EC2 instance or creating an Amazon S3 bucket directly in the AWS Console in seconds.',
  },
  {
    id: 'network',
    title: 'Broad network access',
    color: '#0073bb',
    meaning: 'Access your cloud resources over the internet from laptops, phones, tablets, or office servers anywhere.',
    awsExample: 'Serving a web app hosted on AWS to desktop browsers, mobile apps, and remote APIs globally.',
  },
  {
    id: 'pooling',
    title: 'Resource pooling',
    color: '#005276',
    meaning: 'AWS shares massive physical hardware safely across many customers behind the scenes while keeping accounts isolated.',
    awsExample: 'Running your virtual EC2 instances on shared physical host servers inside AWS data centers.',
  },
  {
    id: 'elasticity',
    title: 'Rapid elasticity',
    color: '#1d8102',
    meaning: 'Grow capacity automatically when traffic spikes and shrink back down when demand drops.',
    awsExample: 'AWS Auto Scaling adding extra EC2 instances during a traffic surge and terminating them afterward.',
  },
  {
    id: 'measured',
    title: 'Measured usage',
    color: '#232f3e',
    meaning: 'Usage is monitored and metered automatically so you only pay for the exact resources you consume.',
    awsExample: 'Being billed per second of EC2 compute or per gigabyte stored in Amazon S3, tracked in AWS Billing.',
  },
];
