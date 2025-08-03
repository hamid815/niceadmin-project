import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';

// Registratsiya
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

// Foydali yordamchi funksiyalar
const months = (count = 7) =>
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].slice(0, count);

const random = (min = 0, max = 100) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateData = (count = 7, min = 0, max = 100) =>
  Array.from({ length: count }, () => random(min, max));

const getColor = (i) => ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#34495e'][i % 6];

const StackBarChart = () => {
  const chartRef = useRef(null);
  const count = 7;

  const labels = months(count);
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Dataset 1',
        type: 'bar',
        stack: 'combined',
        data: generateData(count),
        backgroundColor: '#e74c3c88',
        borderColor: '#e74c3c',
        borderWidth: 1,
      },
      {
        label: 'Dataset 2',
        type: 'line',
        stack: 'combined',
        data: generateData(count),
        backgroundColor: '#3498db88',
        borderColor: '#3498db',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Chart.js Stacked Line/Bar Chart',
      },
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        stacked: true,
      },
    },
  };

  const randomize = () => {
    const chart = chartRef.current;
    chart.data.datasets.forEach((ds) => {
      ds.data = generateData(chart.data.labels.length);
    });
    chart.update();
  };

  const addDataset = () => {
    const chart = chartRef.current;
    const index = chart.data.datasets.length;
    chart.data.datasets.push({
      label: `Dataset ${index + 1}`,
      stack: 'combined',
      type: index % 2 === 0 ? 'bar' : 'line',
      data: generateData(chart.data.labels.length),
      backgroundColor: getColor(index) + '88',
      borderColor: getColor(index),
      fill: true,
      tension: 0.4,
    });
    chart.update();
  };

  const addData = () => {
    const chart = chartRef.current;
    const newLabel = `M${chart.data.labels.length + 1}`;
    chart.data.labels.push(newLabel);
    chart.data.datasets.forEach((ds) => {
      ds.data.push(random(0, 100));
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
    chart.data.labels.pop();
    chart.data.datasets.forEach((ds) => {
      ds.data.pop();
    });
    chart.update();
  };

  return (
    <div className="p-4 max-w-4xl mx-auto text-center">
      <Chart ref={chartRef} type="bar" data={chartData} options={options} />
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

export default StackBarChart;
