import { SportCategory, Video } from '@/types/video';
import { VideoCard } from './VideoCard';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CategorySectionProps {
  category: SportCategory;
  videos: Video[];
  onVideoPlay?: (video: Video) => void;
}

export const CategorySection = ({ category, videos, onVideoPlay }: CategorySectionProps) => {
  const navigate = useNavigate();

  const handleViewAll = () => {
    navigate(`/category/${category.toLowerCase()}`);
  };

  if (videos.length === 0) return null;

  return (
    <section id={`category-${category.toLowerCase()}`} className="mb-12 scroll-mt-20">
      <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl md:text-3xl font-bold capitalize border-l-4 border-green-500 pl-4">
  {category}
</h2>
        <Button variant="ghost" onClick={handleViewAll} className="gap-2">
          View All
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onPlay={onVideoPlay} />
        ))}
      </div>
    </section>
  );
};

