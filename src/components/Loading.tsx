import React from 'react';
import 'tailwindcss/tailwind.css';

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div role="status" aria-live="polite" className="flex justify-center items-center py-4">
      <svg className="animate-spin h-5 w-5 text-gray-500 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v3.5a4.5 4.5 0 100 9V20a8 8 0 01-8-8z"></path>
      </svg>
      <span className="text-sm text-gray-600">{message}</span>
    </div>
  );
};

export default Loading;