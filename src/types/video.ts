export type SportCategory = 'Cricket' | 'Football' | 'Basketball' | 'Kabaddi';

export interface Video {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  youtubeId: string;
  category: SportCategory;
  duration?: string;
  publishedAt?: string;
  viewCount?: number;
}

export interface CarouselSlide {
  id: string;
  title: string;
  thumbnail: string;
  youtubeId: string;
  category: SportCategory;
}

