import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { PolarArea } from 'react-chartjs-2';

// Registratsiya
ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend, Title);

// Random funksiyalar o‘rniga o‘zimiz yozamiz
const getRandomNumber = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateData = (count = 5, min = 0, max = 100) =>
  Array.from({ length: count }, () => getRandomNumber(min, max));

const baseColors = ['#E74C3C', '#E67E22', '#F1C40F', '#2ECC71', '#3498DB'];

const PolarAreaChart = () => {
  const chartRef = useRef(null);

  const labels = ['Red', 'Orange', 'Yellow', 'Green', 'Blue'];
  const data = {
    labels,
    datasets: [
      {
        label: 'Dataset 1',
        data: generateData(labels.length),
        backgroundColor: baseColors.map((color) => color + '88'), // transparentize
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Chart.js Polar Area Chart',
      },
    },
  };

  const randomizeData = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.datasets.forEach(dataset => {
      dataset.data = generateData(chart.data.labels.length);
    });
    chart.update();
  };

  const addData = () => {
    const chart = chartRef.current;
    if (!chart) return;
    const newIndex = chart.data.labels.length + 1;
    chart.data.labels.push('data #' + newIndex);
    chart.data.datasets.forEach(dataset => {
      dataset.data.push(getRandomNumber(0, 100));
    });
    chart.update();
  };

  const removeData = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.labels.pop();
    chart.data.datasets.forEach(dataset => {
      dataset.data.pop();
    });
    chart.update();
  };

  return (
    <div className="p-4 max-w-lg mx-auto text-center">
      <PolarArea ref={chartRef} data={data} options={options} />
      <div className="mt-4 flex justify-center gap-3">
        <button onClick={randomizeData} className="px-4 py-2 bg-blue-500 text-white rounded">Randomize</button>
        <button onClick={addData} className="px-4 py-2 bg-green-500 text-white rounded">Add Data</button>
        <button onClick={removeData} className="px-4 py-2 bg-red-500 text-white rounded">Remove Data</button>
      </div>
    </div>
  );
};

export default PolarAreaChart;
