import React from 'react';

interface TimelineItem {
  title: string;
  timestamp: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <ol className="relative border-l border-gray-200">
      {items.map((item, index) => (
        <li key={index} className="mb-10 ml-4">
          <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5 border border-white"></div>
          <time className="mb-1 text-sm font-normal text-gray-400">{item.timestamp}</time>
          <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
          <p className="text-base font-normal text-gray-500">{item.description}</p>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
