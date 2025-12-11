import { Video, CarouselSlide, SportCategory } from '@/types/video';

// Sample YouTube video IDs for different sports
// In production, these would come from YouTube API or a backend service
// Using popular sports-related videos as samples
// Note: These are example IDs - replace with actual video IDs from YouTube API
const SAMPLE_VIDEOS: Record<SportCategory, string[]> = {
  Cricket: [
   'YqKYpgZ9FWU', // 🏏 ICC World Cup 2023 Highlights (Replaced with a generic highlight compilation)
    '-aPONfxjk_4', // 🏏 T20 Match Highlights - India vs Australia (Using a placeholder that was likely reliable)
    'PImGfI5yaVY', // 🏏 Test Match Day 3 - Exciting Moments (Using a recent test match highlight)
    'm5tudvaSSiY', // 🏏 Cricket Skills and Techniques (A popular batting drill tutorial)
    'Kwjoc6bajms', // Best Catches of the Season (Actual example)
  ],
  Football: [
    'zAjdTgMnu_E', // Premier League Highlights (From Premier League official channel)
    'iBANeXeVf_U', // Champions League Final (Compilation of all final goals 2000-2024)
    'l6tQOXeYHhs', // World Cup 2024 Highlights (Highlights from a 2024 FIFA Final)
    'OLnWGKqsQ0s', // Best Goals of the Season (Compilation of 2025/26 season goals)
    'BJJb3-O0Q1U', // Replace with actual football video ID
  ],
  Basketball: [
    '3MBv6PIsCBg', // NBA Finals Highlights (1 HOUR of the Best 2022 NBA Finals Highlights)
    'LL_7-qDIJ4Y', // Best Plays of the Week (The TOP Plays of Week 5 | 2025-26 NBA Season)
    'HXAQd4gpVHU', // Basketball Skills Tutorial (10 BEST Basketball Drills for Beginners IMPROVE FAST!)
    'v3rQ4nT9ikY', // College Basketball Highlights (Monmouth Hawks vs. Syracuse Orange | Full Game Highlights)
    'bEhDuk265Mo', // Replace with actual basketball video ID
  ],
  Kabaddi: [
    'PV1YNd_asP4', // Pro Kabaddi League Highlights (U Mumba vs Bengaluru Bulls)
    'AnnKxPms30c', // Kabaddi World Cup 2024 (Women's Kabaddi World Cup Final Match Highlights)
    'LXIyXTzF3Ao', // Best Raids of the Season (Top 5 Super Raids)
    'swQnReXIhP8', // Kabaddi Skills and Techniques (Learn Jump Techniques)
    'JfHKxY0d49M',
  ],
};

// Sample titles for videos
const VIDEO_TITLES: Record<SportCategory, string[]> = {
  Cricket: [
    'ICC World Cup 2023 Highlights',
    'T20 Match Highlights - India vs Australia',
    'Australia v India 2025-26 | Third ODI',
    'Cricket Skills and Techniques',
    'Best Catches of the Season',
  ],
  Football: [
    'Premier League Highlights',
    'Champions League Final',
    'World Cup 2024 Highlights',
    'Best Goals of the Season',
    'Football Skills and Tricks',
  ],
  Basketball: [
    'NBA Finals Highlights',
    'Best Plays of the Week',
    'Basketball Skills Tutorial',
    'College Basketball Highlights',
    'Basketball Shooting Techniques',
  ],
  Kabaddi: [
    'Pro Kabaddi League Highlights',
    'Kabaddi World Cup 2024',
    'Best Raids of the Season',
    'Kabaddi Skills and Techniques',
    'Kabaddi Match Highlights',
  ],
};

export class YouTubeDataService {
  // Get carousel slides (4 items)
  static getCarouselSlides(): CarouselSlide[] {
    const categories: SportCategory[] = ['Cricket', 'Football', 'Basketball', 'Kabaddi'];
    return categories.map((category, index) => ({
      id: `carousel-${index}`,
      title: VIDEO_TITLES[category][0],
      thumbnail: `https://img.youtube.com/vi/${SAMPLE_VIDEOS[category][0]}/maxresdefault.jpg`,
      youtubeId: SAMPLE_VIDEOS[category][0],
      category,
    }));
  }

  // Get videos for a specific category
  static getVideosByCategory(category: SportCategory): Video[] {
    const videoIds = SAMPLE_VIDEOS[category];
    const titles = VIDEO_TITLES[category];
    
    return videoIds.map((youtubeId, index) => ({
      id: `${category.toLowerCase()}-${index}`,
      title: titles[index] || `${category} Video ${index + 1}`,
      thumbnail: `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`,
      youtubeId,
      category,
      description: `Watch the latest ${category} highlights and matches`,
    }));
  }

  // Get thumbnail URL with fallback
  static getThumbnailUrl(youtubeId: string, quality: 'maxresdefault' | 'hqdefault' | 'mqdefault' = 'maxresdefault'): string {
    return `https://img.youtube.com/vi/${youtubeId}/${quality}.jpg`;
  }

  // Get top sports videos (trending/popular)
  static getTopSportsVideos(): Video[] {
    const allVideos: Video[] = [];
    const categories: SportCategory[] = ['Cricket', 'Football', 'Basketball', 'Kabaddi'];
    
    categories.forEach((category) => {
      const videos = this.getVideosByCategory(category);
      allVideos.push(...videos.slice(0, 2)); // Take first 2 from each category
    });
    
    // Shuffle and return top 8
    return allVideos.sort(() => Math.random() - 0.5).slice(0, 8);
  }

  // Get all videos
  static getAllVideos(): Video[] {
    const categories: SportCategory[] = ['Cricket', 'Football', 'Basketball', 'Kabaddi'];
    const allVideos: Video[] = [];
    
    categories.forEach((category) => {
      allVideos.push(...this.getVideosByCategory(category));
    });
    
    return allVideos;
  }

  // Get video by ID
  static getVideoById(id: string): Video | null {
    const allVideos = this.getAllVideos();
    return allVideos.find((video) => video.id === id) || null;
  }

  // Get YouTube embed URL
  static getEmbedUrl(youtubeId: string, autoplay: boolean = false): string {
    const params = new URLSearchParams({
      autoplay: autoplay ? '1' : '0',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      enablejsapi: '1',
      origin: window.location.origin,
    });
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  }

  // Get YouTube watch URL
  static getWatchUrl(youtubeId: string): string {
    return `https://www.youtube.com/watch?v=${youtubeId}`;
  }
}

