import { ExtraService } from '../types';

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: 'srv-music-promotion',
    title: 'Music Promotion',
    description:
      'Get your releases pitched to curated playlists across major streaming platforms to expand listener reach and catalog discovery.',
    features: [
      'Spotify playlist placement pitching',
      'Apple Music editorial curation',
      'YouTube Music channel promotion',
      'Deezer playlist inclusion outreach',
    ],
    startingPrice: 'From $120 / campaign',
    turnaround: '7–14 days campaign launch',
  },
  {
    id: 'srv-targeted-ads',
    title: 'Targeted Advertising',
    description:
      'Structured ad campaigns built to put your music and creative releases in front of high-intent listeners across social channels.',
    features: [
      'Instagram & Facebook conversion ads',
      'YouTube in-feed & discovery promotion',
      'TikTok sound & creator campaigns',
      'Twitter/X & Reddit niche targeting',
    ],
    startingPrice: 'From $180 / campaign',
    turnaround: '5 days creative & setup',
  },
  {
    id: 'srv-artist-growth',
    title: 'Artist Growth',
    description:
      'Long-term release planning and audience-building frameworks combining organic storytelling with measurable paid acquisition.',
    features: [
      'Monthly audience growth roadmaps',
      'Fan engagement & mailing list funnels',
      'Pre-save and release rollout calendars',
      'Weekly stream & conversion reporting',
    ],
    startingPrice: 'From $290 / month',
    turnaround: 'Ongoing monthly partnership',
  },
];
