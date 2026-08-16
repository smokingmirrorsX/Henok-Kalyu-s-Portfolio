export interface Project {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  heroVideo: string;
  videoEmbed: string;
  videoPlatform: string;
  category: string;
  year: number;
  clientName: string;
  productionCompany: string;
  role: string;
  description: string;
  btsGallery: string[];
  credits: Record<string, string>;
  tags: string[];
  isFeatured: boolean;
  isPinned: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}