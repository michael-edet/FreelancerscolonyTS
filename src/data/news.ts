import { NewsArticle } from '../types';

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-launch-20',
    title: "Freelancer's Colony 2.0 Launch",
    date: 'June 20, 2023',
    featured: true,
    image: '/src/assets/images/community_collab_meetup_1796164928746.jpg',
    summary:
      'We are introducing the newly unified Freelancer’s Colony platform—connecting Resources, Store bundles, Education Hub tracks, Content Creation, and Community under one cohesive navigation system.',
    body: [
      "Freelancer's Colony 2.0 brings every learning track, downloadable template, digital product, and community workflow together into a unified directory.",
      'Previously, members had to jump between disconnected pages for eBooks, store bundles, workshops, and contact inquiries. Every section now shares a consistent navigation map, interactive preview modals, and direct inquiry routing.',
      'Upcoming updates include expanded peer code-review circles, regional workshops from Uyo and online cohorts, and downloadable client-management playbooks.',
    ],
  },
  {
    id: 'news-react-course',
    title: 'New Course: Advanced React for Freelancers',
    date: 'June 18, 2023',
    image: '/src/assets/images/education_masterclass_1796164927458.jpg',
    summary:
      'Our newest engineering curriculum is live inside the Education Hub, focusing on component architecture and TypeScript discipline for client deliverables.',
    body: [
      'Designed specifically for independent frontend engineers, Advanced React for Freelancers focuses on shipping clean, maintainable web applications on predictable client timelines.',
      'Students build three production-grade modules covering routing, accessible interactive forms, state management, and performance profiling.',
    ],
  },
  {
    id: 'news-meetup',
    title: 'Community Meetup Announcement',
    date: 'June 15, 2023',
    image: '/src/assets/images/content_podcast_studio_1796164927367.jpg',
    summary:
      'Join our next virtual community session covering remote client trends, retainer pricing shifts, and collaborative portfolio reviews.',
    body: [
      'Our upcoming virtual meetup gathers independent developers, UI/UX designers, writers, and digital marketers for an open Q&A with Michael Edet.',
      'Reserve your seat via the Education Hub workshops tab or the Community page to submit your portfolio or pricing question ahead of the live session.',
    ],
  },
  {
    id: 'news-partnership',
    title: 'New Partnership With Tech Giant',
    date: 'June 12, 2023',
    image: '/src/assets/images/store_starter_kit_1796164927714.jpg',
    summary:
      "Freelancer's Colony expands developer tooling access and cloud learning credits for active community members.",
    body: [
      'Through our newest ecosystem partnership, enrolled bootcamp learners and community members receive curated sandbox credits and verified deployment checklists.',
      'Details on claiming partner perks are posted directly inside the Community resources thread.',
    ],
  },
];
