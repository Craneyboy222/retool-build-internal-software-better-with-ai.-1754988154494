import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, loop = false }) => {
  return (
    <div className="video-container" aria-live="polite">
      <video
        src={src}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        className="w-full h-auto"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default Video;