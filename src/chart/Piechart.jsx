import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// Starting background colors
const baseColors = ['#CB4335', '#1F618D', '#F1C40F', '#27AE60', '#884EA0', '#D35400'];

const PieChart = () => {
  const chartRef = useRef(null);

  const data = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: '# of Votes',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: [...baseColors],
        borderWidth: 1,
      },
    ],
  };

  const handleHover = (evt, item, legend) => {
    const chart = legend.chart;
    const bgColors = chart.data.datasets[0].backgroundColor;
    chart.data.datasets[0].backgroundColor = bgColors.map((color, index) => {
      const alreadyTransparent = color.length === 9;
      return index === item.index || alreadyTransparent ? color : color + '4D'; // Add transparency
    });
    chart.update();
  };

  const handleLeave = (evt, item, legend) => {
    const chart = legend.chart;
    const bgColors = chart.data.datasets[0].backgroundColor;
    chart.data.datasets[0].backgroundColor = bgColors.map((color) =>
      color.length === 9 ? color.slice(0, -2) : color // Remove transparency
    );
    chart.update();
  };

  const options = {
    plugins: {
      legend: {
        onHover: handleHover,
        onLeave: handleLeave,
      },
    },
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <Pie ref={chartRef} data={data} options={options} />
    </div>
  );
};

export default PieChart;
