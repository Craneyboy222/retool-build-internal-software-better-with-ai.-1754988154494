import React from 'react';
import { useState } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleLoad = () => setIsLoaded(true);
  const handleError = () => setIsError(true);

  return (
    <div className={`relative ${className}`} aria-live="polite">
      {!isLoaded && !isError && <div className="loader">Loading...</div>}
      {isError ? (
        <div role="alert" className="text-red-500">
          Failed to load image
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-opacity ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

export default Image;