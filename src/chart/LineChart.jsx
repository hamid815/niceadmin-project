import React from 'react';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale
);

const datapoints = [0, 20, 20, 60, 60, 120, NaN, 180, 120, 125, 105, 110, 170];
const labels = datapoints.map((_, i) => i.toString());

const data = {
  labels: labels,
  datasets: [
    {
      label: 'Cubic interpolation (monotone)',
      data: datapoints,
      borderColor: '#e74c3c',
      tension: 0.4,
      cubicInterpolationMode: 'monotone',
      fill: false,
    },
    {
      label: 'Cubic interpolation',
      data: datapoints,
      borderColor: '#3498db',
      tension: 0.4,
      fill: false,
    },
    {
      label: 'Linear interpolation (default)',
      data: datapoints,
      borderColor: '#2ecc71',
      tension: 0,
      fill: false,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Chart.js Line Chart - Cubic interpolation mode',
    },
    legend: {
      position: 'top',
    },
  },
  interaction: {
    intersect: false,
  },
  scales: {
    x: {
      display: true,
      title: {
        display: true,
      },
    },
    y: {
      display: true,
      title: {
        display: true,
        text: 'Value',
      },
      suggestedMin: -10,
      suggestedMax: 200,
    },
  },
};

const LineChart = () => (
  <div className="p-4 max-w-4xl mx-auto">
    <Line data={data} options={options} />
  </div>
);

export default LineChart;
