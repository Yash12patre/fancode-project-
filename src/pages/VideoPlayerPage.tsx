import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { Video, SportCategory } from '@/types/video';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { VideoCard } from '@/components/VideoCard';

const VideoPlayerPage = () => {
  const { category, videoId } = useParams<{ category: string; videoId: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | null>(null);
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category && videoId) {
      const validCategory = category.charAt(0).toUpperCase() + category.slice(1) as SportCategory;
      
      if (['Cricket', 'Football', 'Basketball', 'Kabaddi'].includes(validCategory)) {
        // Find the specific video
        const categoryVideos = YouTubeDataService.getVideosByCategory(validCategory);
        const foundVideo = categoryVideos.find(v => v.youtubeId === videoId);
        
        if (foundVideo) {
          setVideo(foundVideo);
          // Get related videos (other videos from same category)
          setRelatedVideos(categoryVideos.filter(v => v.youtubeId !== videoId).slice(0, 6));
        }
      }
      setLoading(false);
    }
  }, [category, videoId]);

  const handleRelatedVideoClick = (relatedVideo: Video) => {
    navigate(`/category/${relatedVideo.category.toLowerCase()}/${relatedVideo.youtubeId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading video...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Video not found</h1>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/')}>
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
            <Button variant="outline" onClick={() => navigate(`/category/${category}`)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Category
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const embedUrl = YouTubeDataService.getEmbedUrl(video.youtubeId, true);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Breadcrumbs */}
        <div className="mb-6 flex items-center gap-4 flex-wrap">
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
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/category/${category}`)}
          >
            {category?.charAt(0).toUpperCase() + category?.slice(1)}
          </Button>
          <span className="text-muted-foreground">/</span>
          <span className="text-sm text-muted-foreground line-clamp-1">{video.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-2">
            <div className="relative aspect-video w-full bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
              />
            </div>
            
            {/* Video Info */}
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{video.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="capitalize">{video.category}</span>
                {video.description && (
                  <>
                    <span>•</span>
                    <span>{video.description}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Related Videos Sidebar */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold mb-4">Related Videos</h2>
            {relatedVideos.length > 0 ? (
              <div className="space-y-4">
                {relatedVideos.map((relatedVideo) => (
                  <VideoCard
                    key={relatedVideo.id}
                    video={relatedVideo}
                    onPlay={handleRelatedVideoClick}
                  />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No related videos available</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default VideoPlayerPage;

