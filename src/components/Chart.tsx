import React from 'react';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
}

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return (
    <div className="chart-container" role="img" aria-label="Data visualization">
      <Line data={data} options={options} />
    </div>
  );
};

export default Chart;