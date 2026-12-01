export type RouteId =
  | 'home'
  | 'resources'
  | 'store'
  | 'education'
  | 'content'
  | 'services'
  | 'news'
  | 'community'
  | 'about'
  | 'contact'
  | 'support';

export interface PageRouteDefinition {
  id: RouteId;
  path: string;
  legacyPaths: string[];
  label: string;
  folder: string;
  summary: string;
}

export type ResourceCategory = 'ebooks' | 'templates' | 'tools';

export interface ResourceItem {
  id: string;
  category: ResourceCategory;
  title: string;
  description: string;
  format: string;
  updatedAt: string;
  highlights: string[];
  downloadPreview: string;
}

export interface StoreProduct {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  image?: string;
  includes: string[];
  format: string;
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  rating: string;
  reviewsCount: number;
  duration: string;
  modules: string[];
  image?: string;
  level: string;
}

export interface TutorialItem {
  id: string;
  title: string;
  views: string;
  duration: string;
  topic: string;
  summary: string;
  keyTakeaways: string[];
  image?: string;
}

export interface WorkshopItem {
  id: string;
  day: string;
  month: string;
  title: string;
  description: string;
  time: string;
  seatsLeft: number;
  instructor: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image?: string;
  paragraphs: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  views: string;
  publishedAgo: string;
  summary: string;
  image?: string;
}

export interface PodcastEpisode {
  id: string;
  episodeNumber: number;
  title: string;
  excerpt: string;
  duration: string;
  date: string;
  image?: string;
  showNotes: string[];
}

export interface ExtraService {
  id: string;
  title: string;
  description: string;
  features: string[];
  startingPrice: string;
  turnaround: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  summary: string;
  featured?: boolean;
  image?: string;
  body: string[];
}

export interface JobListing {
  id: string;
  title: string;
  client: string;
  budget: string;
  type: 'Contract' | 'Retainer' | 'Project';
  location: string;
  postedAt: string;
}

export interface CommunityDiscussion {
  id: string;
  author: string;
  role: string;
  topic: string;
  title: string;
  replies: number;
  updatedAt: string;
}
