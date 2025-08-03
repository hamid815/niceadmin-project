import React, { useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';

// Ro'yxatdan o'tkazish
ChartJS.register(ArcElement, Tooltip, Legend, Title);

// Foydali funksiya: random sonlar
const generateNumbers = (count, min, max) =>
  Array.from({ length: count }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );

// Ranglar to'plami
const CHART_COLORS = {
  red: '#f87171',
  orange: '#fb923c',
  yellow: '#facc15',
  green: '#4ade80',
  blue: '#60a5fa',
  purple: '#c084fc',
  pink: '#f472b6',
};

// Boshlang'ich ma'lumot
const initialLabels = ['Red', 'Orange', 'Yellow', 'Green', 'Blue'];

const createDataset = (label) => {
  return {
    label,
    data: generateNumbers(initialLabels.length, 0, 100),
    backgroundColor: Object.values(CHART_COLORS).slice(0, initialLabels.length),
  };
};

export default function DoughnutChart() {
  const [chartData, setChartData] = useState({
    labels: [...initialLabels],
    datasets: [createDataset('Dataset 1')],
  });

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Chart.js Doughnut Chart',
      },
    },
  };

  const randomize = () => {
    const newData = {
      ...chartData,
      datasets: chartData.datasets.map((ds) => ({
        ...ds,
        data: generateNumbers(chartData.labels.length, 0, 100),
      })),
    };
    setChartData(newData);
  };

  const addDataset = () => {
    const newDataset = {
      label: `Dataset ${chartData.datasets.length + 1}`,
      data: generateNumbers(chartData.labels.length, 0, 100),
      backgroundColor: Object.values(CHART_COLORS).slice(0, chartData.labels.length),
    };
    setChartData({
      ...chartData,
      datasets: [...chartData.datasets, newDataset],
    });
  };

  const removeDataset = () => {
    if (chartData.datasets.length === 0) return;
    setChartData({
      ...chartData,
      datasets: chartData.datasets.slice(0, -1),
    });
  };

  const addData = () => {
    const newLabel = `Data #${chartData.labels.length + 1}`;
    const newLabels = [...chartData.labels, newLabel];
    const newDatasets = chartData.datasets.map((ds) => ({
      ...ds,
      data: [...ds.data, Math.floor(Math.random() * 100)],
      backgroundColor: [...ds.backgroundColor, getNextColor(ds.backgroundColor.length)],
    }));
    setChartData({ labels: newLabels, datasets: newDatasets });
  };

  const removeData = () => {
    const newLabels = chartData.labels.slice(0, -1);
    const newDatasets = chartData.datasets.map((ds) => ({
      ...ds,
      data: ds.data.slice(0, -1),
      backgroundColor: ds.backgroundColor.slice(0, -1),
    }));
    setChartData({ labels: newLabels, datasets: newDatasets });
  };

  const getNextColor = (index) => {
    const colors = Object.values(CHART_COLORS);
    return colors[index % colors.length];
  };

  return (
    <div style={{  margin: '30px auto' }}>
      <Doughnut data={chartData} options={options} />

      <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <button onClick={randomize}>🎲 Randomize</button>
        <button onClick={addDataset}>➕ Add Dataset</button>
        <button onClick={removeDataset}>➖ Remove Dataset</button>
        <button onClick={addData}>📈 Add Data</button>
        <button onClick={removeData}>📉 Remove Data</button>
      </div>
    </div>
  );
}
