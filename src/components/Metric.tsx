import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
  trend?: 'up' | 'down';
  percentage?: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, trend, percentage }) => {
  return (
    <div className="px-4 py-5 bg-white shadow rounded-lg overflow-hidden sm:p-6">
      <dt className="text-sm font-medium text-gray-500 truncate">
        {label}
      </dt>
      <dd className="mt-1 text-3xl font-semibold text-gray-900">
        {value}
        {trend && percentage !== undefined && (
          <span className={`ml-2 text-sm font-medium ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
            {trend === 'up' ? '▲' : '▼'} {percentage}%
          </span>
        )}
      </dd>
    </div>
  );
};

export default Metric;
