import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

// Util functions
const Utils = {
  _seed: 42,
  srand(seed) {
    this._seed = seed;
  },
  rand(min = 0, max = 1) {
    const seed = (this._seed = (this._seed * 16807) % 2147483647);
    return min + ((seed - 1) / 2147483646) * (max - min);
  },
  months({ count = 12 } = {}) {
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    return MONTHS.slice(0, count);
  },
  CHART_COLORS: {
    red: 'rgb(255, 99, 132)',
    blue: 'rgb(54, 162, 235)'
  }
};

const DATA_COUNT = 7;

const ColumnChart = () => {
  const chartRef = useRef(null);
  Utils.srand(42);

  const labels = Utils.months({ count: DATA_COUNT });

  const generateData = () =>
    labels.map(() => [Utils.rand(-100, 100), Utils.rand(-100, 100)]);

  const data = {
    labels,
    datasets: [
      {
        label: 'Dataset 1',
        data: generateData(),
        backgroundColor: Utils.CHART_COLORS.red
      },
      {
        label: 'Dataset 2',
        data: generateData(),
        backgroundColor: Utils.CHART_COLORS.blue
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Chart.js Floating Bar Chart'
      }
    }
  };

  const handleRandomize = () => {
    const chart = chartRef.current;
    if (!chart) return;

    chart.data.datasets.forEach(dataset => {
      dataset.data = labels.map(() => [Utils.rand(-100, 100), Utils.rand(-100, 100)]);
    });

    chart.update();
  };

  return (
    <div className="p-4">
      <Bar ref={chartRef} data={data} options={options} />
      <div className="mt-4">
        <button
          onClick={handleRandomize}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Randomize
        </button>
      </div>
    </div>
  );
};

export default ColumnChart;
