import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VideoCard } from "@/components/VideoCard";
import { YouTubeDataService } from "@/services/YouTubeDataService";
import { SportCategory, Video } from "@/types/video";
import { Badge } from "@/components/ui/badge";

const CategoryListingPage = () => {
  const navigate = useNavigate();
  const categories: SportCategory[] = [
    "Cricket",
    "Football",
    "Basketball",
    "Kabaddi",
  ];

  const handleVideoClick = (video: Video) => {
    navigate(`/category/${video.category.toLowerCase()}/${video.youtubeId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            All Categories
          </h1>
          <p className="text-muted-foreground">
            Browse videos by sport category
          </p>
        </div>

        {categories.map((category) => {
          const videos = YouTubeDataService.getVideosByCategory(category);
          return (
            <section
              key={category}
              id={`category-${category.toLowerCase()}`}
              className="mb-12 scroll-mt-20"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl md:text-3xl font-bold capitalize border-l-4 border-green-500 pl-4">
                    {category}
                  </h2>
                  <Badge variant="secondary">{videos.length} Videos</Badge>
                </div>
                <button
                  onClick={() =>
                    navigate(`/category/${category.toLowerCase()}`)
                  }
                  className="text-primary hover:underline text-sm font-medium"
                >
                  View All →
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {videos.slice(0, 5).map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    onPlay={handleVideoClick}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <Footer />
    </div>
  );
};

export default CategoryListingPage;
