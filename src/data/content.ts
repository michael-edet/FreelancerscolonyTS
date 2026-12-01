import { BlogPost, PodcastEpisode, VideoItem } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-increase-income',
    category: 'Freelancing Tips',
    title: '10 Ways to Increase Your Freelance Income',
    excerpt:
      'Discover practical strategies to raise project rates, package retainers, and attract higher-value retainers in a competitive market.',
    date: 'June 15, 2023',
    readTime: '5 min read',
    image: '/src/assets/images/store_starter_kit_1796164927714.jpg',
    paragraphs: [
      'Most freelancers hit an income ceiling not because of technical skill, but because they sell isolated deliverables by the hour instead of packaged business outcomes.',
      'Start by auditing your last five client engagements. Identify which problems took the least effort for you to solve yet created the clearest measurable upside for the client—such as faster checkout flows, cleaner onboarding, or reliable deployment automation.',
      'Next, introduce three-tier proposals on every new inquiry: a core implementation scope, a standard growth scope, and a full-service retainer option. Even when clients select the middle tier, anchoring against a comprehensive option elevates average project value immediately.',
    ],
  },
  {
    id: 'blog-modern-tools',
    category: 'Web Development',
    title: 'Essential Tools for Modern Web Developers',
    excerpt:
      'A curated stack of development, testing, and handoff tools that streamline client web builds from wireframe to production.',
    date: 'June 8, 2023',
    readTime: '7 min read',
    image: '/src/assets/images/education_masterclass_1796164927458.jpg',
    paragraphs: [
      'Tool overload slows solo developers down. A lean freelance stack should prioritize fast local feedback loops, predictable deployments, and zero-friction client previews.',
      'Pair TypeScript and Vite with Tailwind CSS for rapid UI iteration, use automated linting before every client preview push, and keep staging URLs shareable so stakeholders review real browser builds rather than static screenshots.',
      'Equally important is documentation: maintain a lightweight README and environment checklist in every repository so future collaborators or internal client teams can step in cleanly.',
    ],
  },
  {
    id: 'blog-time-management',
    category: 'Productivity',
    title: 'Time Management for Freelancers',
    excerpt:
      'Learn how to balance deep client production with prospecting, invoicing, and learning without burning out across multiple projects.',
    date: 'June 1, 2023',
    readTime: '6 min read',
    image: '/src/assets/images/community_collab_meetup_1796164928746.jpg',
    paragraphs: [
      'When you are both the builder and the business operator, reactive messaging can consume half your week before a single line of code or design ships.',
      'Reserve morning blocks strictly for deep client production and cluster calls into two afternoon windows each week. Set explicit turnaround expectations during onboarding so clients know exactly when weekly progress summaries arrive.',
      'Review your active pipeline every Friday afternoon: send overdue invoice reminders, log billable milestones, and queue Monday’s top three priorities before closing your laptop.',
    ],
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'vid-pricing',
    title: 'Freelancer Pricing Strategies',
    duration: '12:45',
    views: '2.4K views',
    publishedAgo: '2 weeks ago',
    image: '/src/assets/images/hero_michael_edet_1796164926761.jpg',
    summary:
      'Breaking down hourly vs. fixed-milestone vs. monthly retainer pricing models with real client quote examples.',
  },
  {
    id: 'vid-personal-brand',
    title: 'Building a Personal Brand',
    duration: '15:30',
    views: '3.1K views',
    publishedAgo: '3 weeks ago',
    image: '/src/assets/images/content_podcast_studio_1796164927367.jpg',
    summary:
      'How sharing process notes, teardowns, and honest project lessons builds inbound trust without chasing viral trends.',
  },
  {
    id: 'vid-onboarding',
    title: 'Client Onboarding Process',
    duration: '18:20',
    views: '1.8K views',
    publishedAgo: '1 month ago',
    image: '/src/assets/images/store_starter_kit_1796164927714.jpg',
    summary:
      'A complete walkthrough of the welcome packet, asset checklist, kickoff agenda, and communication cadence used for every project.',
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-23',
    episodeNumber: 23,
    title: 'Episode 23: Scaling Your Freelance Business',
    excerpt:
      'Strategies to move beyond the solo practitioner ceiling using productized audits, trusted specialist collaborators, and recurring retainers.',
    duration: '45 min',
    date: 'May 28, 2023',
    image: '/src/assets/images/content_podcast_studio_1796164927367.jpg',
    showNotes: [
      '00:00 — Recognizing when you are capacity-constrained vs. pricing-constrained',
      '12:30 — Turning repeat client requests into fixed-scope productized packages',
      '27:40 — Bringing on vetted subcontractors without losing quality control',
    ],
  },
  {
    id: 'pod-22',
    episodeNumber: 22,
    title: 'Episode 22: Work-Life Balance for Freelancers',
    excerpt:
      'Setting clear office hours, disconnecting after client handoffs, and structuring sustainable quarterly rhythms.',
    duration: '38 min',
    date: 'May 14, 2023',
    image: '/src/assets/images/hero_michael_edet_1796164926761.jpg',
    showNotes: [
      '00:00 — Why boundaryless remote work leads to silent burnout',
      '14:15 — Designing client SLAs that protect evenings and weekends',
      '26:50 — Building cash buffers so you can take real time off',
    ],
  },
  {
    id: 'pod-21',
    episodeNumber: 21,
    title: 'Episode 21: Dealing With Difficult Clients',
    excerpt:
      'Practical scripts for handling late feedback, scope expansion, and delayed milestone approvals professionally.',
    duration: '42 min',
    date: 'April 30, 2023',
    image: '/src/assets/images/community_collab_meetup_1796164928746.jpg',
    showNotes: [
      '00:00 — Spotting scope ambiguity before signing the agreement',
      '16:00 — Exact wording for polite change-order conversations',
      '31:10 — Knowing when and how to offboard a misaligned engagement',
    ],
  },
];
