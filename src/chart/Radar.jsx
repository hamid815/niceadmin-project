import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

// Chart.js komponentlarini ro‘yxatdan o‘tkazamiz
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  Title
);

// Random sonlar generatori (Utils o‘rnini bosadi)
const generateNumbers = (count, min, max) =>
  Array.from({ length: count }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );

// Ma’lumotlar
const DATA_COUNT = 7;
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

const generateDataset = () => {
  const dataFirst = generateNumbers(DATA_COUNT, 0, 100);
  const dataMid = generateNumbers(DATA_COUNT, 0, 100);
  const dataLast = generateNumbers(DATA_COUNT, 0, 100);

  dataFirst[0] = null; // boshida skip
  dataMid[Math.floor(DATA_COUNT / 2)] = null; // ortada skip
  dataLast[DATA_COUNT - 1] = null; // oxirida skip

  return {
    labels,
    datasets: [
      {
        label: 'Skip first dataset',
        data: dataFirst,
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
      {
        label: 'Skip mid dataset',
        data: dataMid,
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
      {
        label: 'Skip last dataset',
        data: dataLast,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
    ],
  };
};

// Chart konfiguratsiyasi
const options = {
  responsive: true,
  maintainAspectRatio: false, // container balandligiga mos bo‘lsin
  plugins: {
    title: {
      display: true,
      text: 'Chart.js Radar Skip Points Chart',
    },
    legend: {
      position: 'top',
    },
  },
};

export default function RadarChart() {
  const data = generateDataset();

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '600px',
        height: '400px',
        margin: '0 auto',
        padding: '20px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        borderRadius: '8px',
      }}
    >
      <Radar data={data} options={options} />
    </div>
  );
}
