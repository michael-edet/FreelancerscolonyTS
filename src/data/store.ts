import { StoreProduct } from '../types';

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-starter-kit',
    title: "Freelancer's Starter Kit",
    category: 'Bundles',
    price: 49.99,
    description:
      'Complete operational foundation for independent creatives and developers: client contracts, proposal decks, onboarding forms, and financial trackers.',
    image: '/src/assets/images/store_starter_kit_1796164927714.jpg',
    format: 'Instant Digital Download (ZIP + Notion)',
    includes: [
      '12 editable proposal & contract templates',
      'Client onboarding questionnaire & kickoff agenda',
      'Multi-currency income & tax ledger',
      'Cold outreach and follow-up script library',
    ],
  },
  {
    id: 'prod-web-dev-course',
    title: 'Advanced Web Dev Course',
    category: 'Courses',
    price: 99.99,
    description:
      'Production architecture training for freelance React and TypeScript engineers building maintainable client applications with real deployment pipelines.',
    image: '/src/assets/images/education_masterclass_1796164927458.jpg',
    format: '25 Hours Video + Source Repositories',
    includes: [
      'Full-stack React, TypeScript & Express walkthroughs',
      'Component library structuring and state patterns',
      'Client staging, CI checks, and handover workflows',
      'Lifetime curriculum updates & community Q&A access',
    ],
  },
  {
    id: 'prod-ui-ux-bundle',
    title: 'UI/UX Design Bundle',
    category: 'Design Systems',
    price: 79.99,
    description:
      'Modular Figma wireframe kit, editorial typography scales, spacing token guides, and developer handoff templates for client web projects.',
    format: 'Figma Library + PDF Style Guide',
    includes: [
      '85+ responsive layout sections and navigation patterns',
      'WCAG AA contrast-verified color token sets',
      'Interactive prototype templates for client reviews',
      'Annotated developer handoff checklist',
    ],
  },
  {
    id: 'prod-creator-audio-pack',
    title: 'Creator Audio & Content System',
    category: 'Content Kits',
    price: 39.0,
    description:
      'Editorial content calendar, podcast episode planning sheets, and YouTube script frameworks designed for technical educators and solo consultants.',
    image: '/src/assets/images/content_podcast_studio_1796164927367.jpg',
    format: 'Notion Workspace + PDF Guides',
    includes: [
      '52-week editorial publishing matrix',
      'Podcast guest briefing & show-notes template',
      'Video hook, pacing, and call-to-action worksheets',
    ],
  },
];
