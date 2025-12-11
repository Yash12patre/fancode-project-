import { Video } from '@/types/video';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface YouTubePlayerProps {
  video: Video | null;
  onClose: () => void;
  autoplay?: boolean;
}

export const YouTubePlayer = ({ video, onClose, autoplay = true }: YouTubePlayerProps) => {
  const embedUrl = video ? YouTubeDataService.getEmbedUrl(video.youtubeId, autoplay) : '';

  return (
    <Dialog open={!!video} onOpenChange={(open) => {
      if (!open) {
        onClose();
      }
    }}>
      {video && (
        <DialogContent className="max-w-5xl w-full p-0">
          <DialogHeader className="px-6 pt-6 pb-2">
            <DialogTitle className="line-clamp-2">{video.title}</DialogTitle>
          </DialogHeader>
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={embedUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
            />
          </div>
          {video.description && (
            <div className="px-6 pb-6">
              <p className="text-sm text-muted-foreground">{video.description}</p>
            </div>
          )}
        </DialogContent>
      )}
    </Dialog>
  );
};

