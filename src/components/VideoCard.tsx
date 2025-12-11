import { Video } from '@/types/video';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface VideoCardProps {
  video: Video;
  onPlay?: (video: Video) => void;
}

export const VideoCard = ({ video, onPlay }: VideoCardProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Video card clicked:', video.title, video.youtubeId);
    if (onPlay) {
      onPlay(video);
    } else {
      // Default: open YouTube in new tab
      window.open(YouTubeDataService.getWatchUrl(video.youtubeId), '_blank');
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    // Fallback to hqdefault if maxresdefault fails
    const img = e.currentTarget;
    if (img.src.includes('maxresdefault')) {
      img.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
    } else if (img.src.includes('hqdefault')) {
      // Final fallback to mqdefault
      img.src = `https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`;
    }
  };

  return (
    <Card 
      className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300"
      onClick={handleClick}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={handleImageError}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-primary/90 hover:bg-primary rounded-full p-4 flex items-center justify-center shadow-lg">
              <Play className="w-8 h-8 text-white fill-white" />
            </div>
          </div>
        </div>
        <div className="absolute top-2 right-2">
          <span className="bg-black/70 text-white text-xs px-2 py-1 rounded">
            {video.category}
          </span>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold line-clamp-2 text-sm md:text-base mb-1">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {video.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

