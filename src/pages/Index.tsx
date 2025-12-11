import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { HeaderCarousel } from '@/components/HeaderCarousel';
import { TopSportsSection } from '@/components/TopSportsSection';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { Video, SportCategory } from '@/types/video';

const Index = () => {
  const navigate = useNavigate();

  // Get top sports videos
  const topSportsVideos = YouTubeDataService.getTopSportsVideos();

  // Get videos for each category
  const categories: SportCategory[] = ['Cricket', 'Football', 'Basketball', 'Kabaddi'];
  const categoryVideos = categories.map((category) => ({
    category,
    videos: YouTubeDataService.getVideosByCategory(category).slice(0, 5), // Show 5 videos per category on home
  }));

  const handleVideoPlay = (video: Video) => {
    navigate(`/category/${video.category.toLowerCase()}/${video.youtubeId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header Carousel */}
        <HeaderCarousel onVideoPlay={handleVideoPlay} />

        {/* Top Sports Section */}
        <TopSportsSection videos={topSportsVideos} onVideoPlay={handleVideoPlay} />

        {/* Category Sections */}
        {categoryVideos.map(({ category, videos }) => (
          <CategorySection
            key={category}
            category={category}
            videos={videos}
            onVideoPlay={handleVideoPlay}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Index;
