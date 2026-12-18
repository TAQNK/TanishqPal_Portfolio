
import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

import "./BackgroundAudio.css";

const BackgroundAudio = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video playback failed:", error);
      }
    } else {
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className="background-video-hidden"
        src="/videos/video1.mp4"
        loop
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        className="music-toggle"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <Volume2 size={22} />
        ) : (
          <VolumeX size={22} />
        )}
      </button>
    </>
  );
};

export default BackgroundAudio;
