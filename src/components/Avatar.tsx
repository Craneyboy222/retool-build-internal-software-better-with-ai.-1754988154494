import React from 'react';
import 'tailwindcss/tailwind.css';

interface AvatarProps {
  src: string;
  alt: string;
  size?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'h-10 w-10' }) => {
  return (
    <img className={`inline-block rounded-full ${size}`} src={src} alt={alt} />
  );
};

export default Avatar;