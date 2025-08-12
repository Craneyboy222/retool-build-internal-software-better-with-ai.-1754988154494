import React from 'react';
import 'tailwindcss/tailwind.css';

interface BadgeProps {
  text: string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'bg-blue-500' }) => {
  return (
    <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${color} text-white`} role="status">
      {text}
    </span>
  );
};

export default Badge;