import React, { useRef } from 'react';
import "../components/Dashboard.css"
import {
  Chart as ChartJS,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(LineElement, LinearScale, PointElement, CategoryScale, Tooltip, Legend);

const getRandomData = (count) =>
  Array.from({ length: count }, () => Math.floor(Math.random() * 200 - 100));

const getMonthLabels = (count) => {
  const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
  return months.slice(0, count);
};

const LoopChart = () => {
  const chartRef = useRef();

  const DATA_COUNT = 7;
  const labels = getMonthLabels(DATA_COUNT);
  const initialData = {
    labels,
    datasets: [
      {
        label: 'Dataset 1',
        data: getRandomData(DATA_COUNT),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 12,
        pointHoverBackgroundColor: 'yellow',
      },
      {
        label: 'Dataset 2',
        data: getRandomData(DATA_COUNT),
        borderColor: 'rgb(54, 162, 235)',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        tension: 0.2,
        pointRadius: 5,
        pointHoverRadius: 12,
        pointHoverBackgroundColor: 'yellow',
      }
    ],
  };

  const options = {
    animations: {
      radius: {
        duration: 400,
        easing: 'linear',
        loop: (context) => context.active,
      },
    },
    interaction: {
      mode: 'nearest',
      intersect: false,
      axis: 'x',
    },
    plugins: {
      tooltip: {
        enabled: false,
      },
      legend: {
        display: true,
      },
    },
    responsive: true,
  };

  // 🔘 Actions
  const handleRandomize = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.datasets.forEach((ds) => {
      ds.data = getRandomData(chart.data.labels.length);
    });
    chart.update();
  };

  const handleAddDataset = () => {
    const chart = chartRef.current;
    if (!chart) return;
    const count = chart.data.datasets.length + 1;
    chart.data.datasets.push({
      label: `Dataset ${count}`,
      data: getRandomData(chart.data.labels.length),
      borderColor: `hsl(${Math.random() * 360}, 70%, 50%)`,
      backgroundColor: `hsla(${Math.random() * 360}, 70%, 50%, 0.5)`,
      tension: 0.3,
      pointRadius: 5,
      pointHoverRadius: 12,
      pointHoverBackgroundColor: 'yellow',
    });
    chart.update();
  };

  const handleAddData = () => {
    const chart = chartRef.current;
    if (!chart) return;
    const nextLabel = `M${chart.data.labels.length + 1}`;
    chart.data.labels.push(nextLabel);
    chart.data.datasets.forEach((ds) => {
      ds.data.push(Math.floor(Math.random() * 200 - 100));
    });
    chart.update();
  };

  const handleRemoveDataset = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.datasets.pop();
    chart.update();
  };

  const handleRemoveData = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.labels.pop();
    chart.data.datasets.forEach((ds) => {
      ds.data.pop();
    });
    chart.update();
  };

  return (
    <div className='loopChart'>
      <Line ref={chartRef} data={initialData} options={options} />

      <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <button onClick={handleRandomize}>🎲 Randomize</button>
        <button onClick={handleAddDataset}>➕ Add Dataset</button>
        <button onClick={handleAddData}>➕ Add Data</button>
        <button onClick={handleRemoveDataset}>➖ Remove Dataset</button>
        <button onClick={handleRemoveData}>➖ Remove Data</button>
      </div>
    </div>
  );
};

export default LoopChart;
