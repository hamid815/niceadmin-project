import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';

// Registratsiya
ChartJS.register(LinearScale, PointElement, Tooltip, Legend, Title);

// Random data generator
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateBubble = (count, rmin, rmax, min, max) =>
  Array.from({ length: count }, () => ({
    x: random(min, max),
    y: random(min, max),
    r: random(rmin, rmax),
  }));

const getColor = (i) => ['#e74c3c', '#f39c12', '#2ecc71', '#9b59b6', '#3498db'][i % 5];

const BubbleChart = () => {
  const chartRef = useRef(null);
  const DATA_COUNT = 7;

  const initialData = {
    datasets: [
      {
        label: 'Dataset 1',
        data: generateBubble(DATA_COUNT, 5, 15, 0, 100),
        backgroundColor: '#e74c3c88',
        borderColor: '#e74c3c',
      },
      {
        label: 'Dataset 2',
        data: generateBubble(DATA_COUNT, 5, 15, 0, 100),
        backgroundColor: '#f39c1288',
        borderColor: '#f39c12',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Chart.js Bubble Chart',
      },
      legend: {
        position: 'top',
      },
    },
    scales: {
      x: {
        beginAtZero: true,
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  const randomize = () => {
    const chart = chartRef.current;
    chart.data.datasets.forEach((dataset) => {
      dataset.data = generateBubble(DATA_COUNT, 5, 15, 0, 100);
    });
    chart.update();
  };

  const addDataset = () => {
    const chart = chartRef.current;
    const index = chart.data.datasets.length;
    chart.data.datasets.push({
      label: `Dataset ${index + 1}`,
      data: generateBubble(DATA_COUNT, 5, 15, 0, 100),
      backgroundColor: getColor(index) + '88',
      borderColor: getColor(index),
    });
    chart.update();
  };

  const addData = () => {
    const chart = chartRef.current;
    chart.data.datasets.forEach((ds) => {
      ds.data.push(generateBubble(1, 5, 15, 0, 100)[0]);
    });
    chart.update();
  };

  const removeDataset = () => {
    const chart = chartRef.current;
    chart.data.datasets.pop();
    chart.update();
  };

  const removeData = () => {
    const chart = chartRef.current;
    chart.data.datasets.forEach((ds) => ds.data.pop());
    chart.update();
  };

  return (
    <div className="p-4 max-w-4xl mx-auto text-center">
      <Chart ref={chartRef} type="bubble" data={initialData} options={options} />
      <div className="flex justify-center gap-3 mt-4 flex-wrap">
        <button onClick={randomize} className="px-4 py-2 bg-blue-500 text-white rounded">Randomize</button>
        <button onClick={addDataset} className="px-4 py-2 bg-green-500 text-white rounded">Add Dataset</button>
        <button onClick={addData} className="px-4 py-2 bg-yellow-500 text-white rounded">Add Data</button>
        <button onClick={removeDataset} className="px-4 py-2 bg-red-500 text-white rounded">Remove Dataset</button>
        <button onClick={removeData} className="px-4 py-2 bg-purple-500 text-white rounded">Remove Data</button>
      </div>
    </div>
  );
};

export default BubbleChart;
