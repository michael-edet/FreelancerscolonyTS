import { ResourceItem } from '../types';

export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    id: 'res-ebook-pricing',
    category: 'ebooks',
    title: 'Value-Based Pricing Playbook for Freelancers',
    description:
      'Step-by-step guide to moving beyond hourly billing, structuring tiered retainers, and presenting scope options clients understand.',
    format: 'PDF + EPUB · 118 pages',
    updatedAt: 'Updated 2026',
    highlights: [
      'Discovery call question script for uncovering client ROI',
      'Three-option proposal tier breakdown with real numbers',
      'Retainer transition checklist for existing clients',
    ],
    downloadPreview:
      'Includes 14 real proposal pricing tables and negotiation email scripts used across 8 years of independent client work.',
  },
  {
    id: 'res-ebook-remote-handbook',
    category: 'ebooks',
    title: 'The Independent Web Developer Handbook',
    description:
      'Technical and operational reference covering client handoff, repository hygiene, milestone billing, and long-term maintenance agreements.',
    format: 'PDF · 94 pages',
    updatedAt: 'Updated 2026',
    highlights: [
      'Staging-to-production deployment checklist for client sites',
      'Bug warranty window clauses and scope-creep boundaries',
      'Documentation template for non-technical stakeholders',
    ],
    downloadPreview:
      'Covers every stage from initial technical audit to post-launch handover without uncompensated support overhead.',
  },
  {
    id: 'res-template-proposal',
    category: 'templates',
    title: 'Client Proposal & Statement of Work Kit',
    description:
      'Editable Notion, Google Docs, and Figma templates for presenting timelines, deliverables, payment schedules, and sign-off milestones.',
    format: 'Notion + DOCX + Figma',
    updatedAt: 'Updated 2026',
    highlights: [
      'Clear milestone payment schedule (40 / 30 / 30 split)',
      'Revision cap and change-order request addendum',
      'Executive summary layout that closes faster',
    ],
    downloadPreview:
      'Ready-to-duplicate proposal structure with pre-written legal clarity and clean editorial typography.',
  },
  {
    id: 'res-template-invoice',
    category: 'templates',
    title: 'Freelance Contract & Invoice Ledger',
    description:
      'Standard service agreement templates paired with an automated multi-currency invoice tracker built for cross-border remote billing.',
    format: 'Google Sheets + DOCX',
    updatedAt: 'Updated 2026',
    highlights: [
      'NGN, USD, GBP, and EUR invoice conversion columns',
      'Late-payment reminder schedule (7, 14, and 30 days)',
      'Quarterly tax reserve calculator by project',
    ],
    downloadPreview:
      'Eliminate manual invoice formatting and keep client payment statuses reconciled in one spreadsheet.',
  },
  {
    id: 'res-tools-stack',
    category: 'tools',
    title: 'Curated Freelancer Workflow Stack',
    description:
      'Vetted directory of time-tracking, async video review, international payout, and design handoff tools tested for solo practitioners.',
    format: 'Interactive Directory · 32 Tools',
    updatedAt: 'Updated 2026',
    highlights: [
      'Low-fee cross-border payment rails for African & global talent',
      'Lightweight client portal alternatives to bloated PM suites',
      'Free vs. paid tier breakdown for lean solo budgets',
    ],
    downloadPreview:
      'Organized by workflow phase: Lead Capture, Discovery, Production, QA Review, and Settlement.',
  },
  {
    id: 'res-tools-audit',
    category: 'tools',
    title: 'Portfolio & Accessibility Audit Checklist',
    description:
      'Pre-launch quality checklist covering semantic HTML, WCAG AA contrast verification, responsive breakpoints, and Lighthouse performance.',
    format: 'Web Checklist + CSV',
    updatedAt: 'Updated 2026',
    highlights: [
      '42-point visual and functional QA verification matrix',
      'Keyboard navigation and focus-ring audit steps',
      'Metadata, OpenGraph, and asset compression checks',
    ],
    downloadPreview:
      'Run every client deliverable through this checklist before sending the final staging link.',
  },
];
