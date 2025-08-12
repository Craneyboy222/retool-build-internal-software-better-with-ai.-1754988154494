import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartOptions } from 'chart.js';
import { useWindowSize } from '../../hooks/useWindowSize';
import { TailwindSpinner } from '../UI/Spinner';
import PropTypes from 'prop-types';

interface PieChartProps {
  data: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[]; };
  loading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, loading, error }) => {
  const { width } = useWindowSize();

  const options: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      accessibility: {
        enabled: true,
      },
    },
  };

  if (loading) {
    return <TailwindSpinner aria-label="Loading pie chart..." />;
  }

  if (error) {
    return <div role="alert" aria-live="assertive">{error}</div>;
  }

  return (
    <div className={`w-full ${width < 768 ? 'h-64' : 'h-96'}`}>
      <Pie data={data} options={options} />
    </div>
  );
};

PieChart.propTypes = {
  data: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        data: PropTypes.arrayOf(PropTypes.number).isRequired,
        backgroundColor: PropTypes.arrayOf(PropTypes.string).isRequired,
      })
    ).isRequired,
  }).isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
};

export default PieChart;
