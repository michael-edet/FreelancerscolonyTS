import { CommunityDiscussion, JobListing } from '../types';

export const VETTED_JOBS: JobListing[] = [
  {
    id: 'job-1',
    title: 'React + TypeScript Marketing Site Redesign',
    client: 'Northwind Logistics',
    budget: '$2,400 – $3,200',
    type: 'Project',
    location: 'Remote (GMT ±3)',
    postedAt: '2 days ago',
  },
  {
    id: 'job-2',
    title: 'UI/UX Design System & Figma Component Kit',
    client: 'PayLedger Africa',
    budget: '$1,800 / month',
    type: 'Retainer',
    location: 'Remote (Global)',
    postedAt: '4 days ago',
  },
  {
    id: 'job-3',
    title: 'Technical Documentation & Developer Guides',
    client: 'StackPulse API',
    budget: '$950 fixed',
    type: 'Contract',
    location: 'Remote (Async)',
    postedAt: '1 week ago',
  },
];

export const COMMUNITY_DISCUSSIONS: CommunityDiscussion[] = [
  {
    id: 'disc-1',
    author: 'Amara Okafor',
    role: 'Product Designer',
    topic: 'Pricing & Proposals',
    title: 'How I transitioned three one-off web clients into monthly maintenance retainers',
    replies: 24,
    updatedAt: '3 hours ago',
  },
  {
    id: 'disc-2',
    author: 'Tunde Bello',
    role: 'Full-Stack Developer',
    topic: 'Client Operations',
    title: 'Best cross-border invoicing setup for receiving USD retainers from Nigeria',
    replies: 39,
    updatedAt: 'Yesterday',
  },
  {
    id: 'disc-3',
    author: 'Nadia Mensah',
    role: 'Content Strategist',
    topic: 'Portfolio Review',
    title: 'Looking for honest feedback on my new 3-case-study editorial portfolio layout',
    replies: 17,
    updatedAt: '2 days ago',
  },
];
