import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { Video, SportCategory } from '@/types/video';
import { VideoCard } from '@/components/VideoCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      const validCategory = category.charAt(0).toUpperCase() + category.slice(1) as SportCategory;
      if (['Cricket', 'Football', 'Basketball', 'Kabaddi'].includes(validCategory)) {
        const categoryVideos = YouTubeDataService.getVideosByCategory(validCategory);
        setVideos(categoryVideos);
      }
      setLoading(false);
    }
  }, [category]);

  const handleVideoPlay = (video: Video) => {
    navigate(`/category/${category}/${video.youtubeId}`);
  };

  if (!category) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
            <span className="text-muted-foreground">/</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/category')}
            >
              Category
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-muted-foreground capitalize">{categoryName}</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-2xl md:text-3xl font-bold capitalize border-l-4 border-green-500 pl-4">{categoryName}</h1>
            
            <Badge variant="secondary">{videos.length} Videos</Badge>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading videos...</p>
          </div>
        ) : videos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={handleVideoPlay} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No videos available for this category.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPage;

