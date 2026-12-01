import { CourseItem, TutorialItem, WorkshopItem } from '../types';

export const COURSES: CourseItem[] = [
  {
    id: 'course-freelancing-masterclass',
    title: 'Freelancing Masterclass',
    description:
      'Build a durable independent practice from positioning and portfolio curation to closing retainers and managing international clients.',
    rating: '4.9',
    reviewsCount: 120,
    duration: '12 hrs',
    level: 'All Levels',
    image: '/src/assets/images/hero_michael_edet_1796164926761.jpg',
    modules: [
      'Module 1: Niche Positioning & Service Packaging',
      'Module 2: Outbound Prospecting & Inbound Proof',
      'Module 3: Scoping, Pricing & Contract Protection',
      'Module 4: Client Retention & Referral Loops',
    ],
  },
  {
    id: 'course-web-dev-bootcamp',
    title: 'Web Development Bootcamp',
    description:
      'Practical front-to-back engineering curriculum covering semantic HTML, Tailwind architecture, React state, and API integration.',
    rating: '4.8',
    reviewsCount: 95,
    duration: '25 hrs',
    level: 'Intermediate',
    image: '/src/assets/images/education_masterclass_1796164927458.jpg',
    modules: [
      'Module 1: Modern Layout Systems & Responsive Grids',
      'Module 2: TypeScript Foundations & Reusable Components',
      'Module 3: Full-Stack Express Endpoints & Validation',
      'Module 4: Performance Audits & Client Deployment',
    ],
  },
  {
    id: 'course-content-creation-pro',
    title: 'Content Creation Pro',
    description:
      'Turn technical knowledge into clear articles, tutorials, and podcast episodes that attract high-trust freelance clients.',
    rating: '4.7',
    reviewsCount: 80,
    duration: '15 hrs',
    level: 'Beginner to Pro',
    image: '/src/assets/images/content_podcast_studio_1796164927367.jpg',
    modules: [
      'Module 1: Editorial Angles That Demonstrate Expertise',
      'Module 2: Recording Crisp Video & Audio on a Lean Setup',
      'Module 3: Distribution Workflows Across Blog & YouTube',
      'Module 4: Converting Readers into Discovery Calls',
    ],
  },
];

export const TUTORIALS: TutorialItem[] = [
  {
    id: 'tut-first-client',
    title: 'Getting Your First Client',
    views: '1.2K views',
    duration: '15 min',
    topic: 'Client Acquisition',
    image: '/src/assets/images/community_collab_meetup_1796164928746.jpg',
    summary:
      'How to audit a local or remote business website, identify three concrete conversion fixes, and send a concise outreach note that earns a reply.',
    keyTakeaways: [
      'Lead with one observed bottleneck, never a generic resume',
      'Attach a 2-minute Loom walkthrough instead of a long PDF',
      'Propose a small paid diagnostic sprint as the first engagement',
    ],
  },
  {
    id: 'tut-portfolio-setup',
    title: 'Setting Up Your Portfolio',
    views: '950 views',
    duration: '12 min',
    topic: 'Positioning',
    image: '/src/assets/images/store_starter_kit_1796164927714.jpg',
    summary:
      'Structure case studies around client context, constraints, architectural decisions, and measurable results rather than screenshot galleries.',
    keyTakeaways: [
      'Put your specialty and target client above the fold',
      'Document 3 strong case studies deeply instead of 12 shallow thumbnails',
      'Include a clear single-step inquiry link on every case study page',
    ],
  },
  {
    id: 'tut-pricing-services',
    title: 'Pricing Your Services',
    views: '1.5K views',
    duration: '18 min',
    topic: 'Financial Strategy',
    image: '/src/assets/images/education_masterclass_1796164927458.jpg',
    summary:
      'Calculate your true effective hourly floor, build fixed-fee project tiers, and present quotes with confidence during live calls.',
    keyTakeaways: [
      'Account for non-billable admin, taxes, and hardware depreciation',
      'Anchor proposals around business outcomes, not hours spent',
      'Use deposit milestones before opening production work',
    ],
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'ws-finance',
    day: '15',
    month: 'JUL',
    title: 'Freelancer Finance Workshop',
    description:
      'Practical cash-flow budgeting, invoice cadence, cross-border payout routing, and setting aside tax reserves for solo operators.',
    time: '2:00 PM GMT',
    seatsLeft: 45,
    instructor: 'Michael Edet',
  },
  {
    id: 'ws-communication',
    day: '22',
    month: 'JUL',
    title: 'Client Communication Mastery',
    description:
      'Run crisp kickoff calls, deliver Friday status updates that build trust, and handle scope-change requests without friction.',
    time: '3:00 PM GMT',
    seatsLeft: 32,
    instructor: 'Michael Edet',
  },
  {
    id: 'ws-productivity',
    day: '29',
    month: 'JUL',
    title: 'Productivity for Freelancers',
    description:
      'Time-blocking deep production sprints alongside client calls, async documentation, and sustainable weekly workloads.',
    time: '1:00 PM GMT',
    seatsLeft: 28,
    instructor: 'Michael Edet',
  },
];
