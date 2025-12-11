import { Video } from '@/types/video';
import { VideoCard } from './VideoCard';
import { Badge } from '@/components/ui/badge';
import { TrendingUp } from 'lucide-react';

interface TopSportsSectionProps {
  videos: Video[];
  onVideoPlay?: (video: Video) => void;
}

export const TopSportsSection = ({ videos, onVideoPlay }: TopSportsSectionProps) => {
  if (videos.length === 0) return null;

  return (
    <section id="top-sports" className="mb-16 scroll-mt-20">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-bold">Top Sports</h2>
        <Badge variant="secondary" className="ml-2">
          Trending
        </Badge>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onPlay={onVideoPlay} />
        ))}
      </div>
    </section>
  );
};

