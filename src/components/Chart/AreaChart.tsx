import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartOptions } from 'chart.js';
import { useWindowSize } from '../../hooks/useWindowSize';
import { TailwindSpinner } from '../UI/Spinner';
import PropTypes from 'prop-types';

interface AreaChartProps {
  data: { labels: string[]; datasets: { label: string; data: number[]; fill: boolean; backgroundColor: string; borderColor: string; }[]; };
  loading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, loading, error }) => {
  const { width } = useWindowSize();

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      accessibility: {
        enabled: true,
      },
    },
    elements: {
      line: {
        tension: 0.4,
      },
    },
  };

  if (loading) {
    return <TailwindSpinner aria-label="Loading area chart..." />;
  }

  if (error) {
    return <div role="alert" aria-live="assertive">{error}</div>;
  }

  return (
    <div className={`w-full ${width < 768 ? 'h-64' : 'h-96'}`}>
      <Line data={data} options={options} />
    </div>
  );
};

AreaChart.propTypes = {
  data: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        data: PropTypes.arrayOf(PropTypes.number).isRequired,
        fill: PropTypes.bool.isRequired,
        backgroundColor: PropTypes.string.isRequired,
        borderColor: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
};

export default AreaChart;
