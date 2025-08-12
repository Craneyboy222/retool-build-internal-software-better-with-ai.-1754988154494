import React from 'react';

interface StatsProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, icon, description }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          {icon}
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">
              {title}
            </dt>
            <dd>
              <div className="text-lg font-medium text-gray-900">
                {value}
              </div>
              <div className="text-sm text-gray-500">
                {description}
              </div>
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Stats;
