import React, { useRef, useState } from 'react';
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

// Utility functions
const Utils = {
  _seed: 42,
  srand(seed) {
    this._seed = seed;
  },
  rand(min = 0, max = 1) {
    const seed = (this._seed = (this._seed * 16807) % 2147483647);
    return min + ((seed - 1) / 2147483646) * (max - min);
  },
  numbers({ count = 8, min = 0, max = 100 }) {
    return Array.from({ length: count }, () => this.rand(min, max));
  },
  months({ count = 12 } = {}) {
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    return MONTHS.slice(0, count);
  },
  namedColor(index) {
    const COLORS = ['red', 'blue', 'green', 'orange', 'purple', 'grey', 'cyan'];
    return this.CHART_COLORS[COLORS[index % COLORS.length]];
  },
  transparentize(color, opacity = 0.5) {
    return color.replace('rgb', 'rgba').replace(')', `, ${opacity})`);
  },
  CHART_COLORS: {
    red: 'rgb(255, 99, 132)',
    blue: 'rgb(54, 162, 235)',
    green: 'rgb(75, 192, 192)',
    orange: 'rgb(255, 159, 64)',
    purple: 'rgb(153, 102, 255)',
    grey: 'rgb(201, 203, 207)',
    cyan: 'rgb(0, 255, 255)',
  }
};

const DATA_COUNT = 7;
Utils.srand(42);

const BarChart = () => {
  const chartRef = useRef(null);
  const [labels, setLabels] = useState(Utils.months({ count: DATA_COUNT }));
  const [datasets, setDatasets] = useState([
    {
      label: 'Dataset 1',
      data: Utils.numbers({ count: DATA_COUNT, min: -100, max: 100 }),
      borderColor: Utils.CHART_COLORS.red,
      backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
    },
    {
      label: 'Dataset 2',
      data: Utils.numbers({ count: DATA_COUNT, min: -100, max: 100 }),
      borderColor: Utils.CHART_COLORS.blue,
      backgroundColor: Utils.transparentize(Utils.CHART_COLORS.blue, 0.5),
    }
  ]);

  const data = { labels, datasets };

  const options = {
    indexAxis: 'y',
    elements: {
      bar: {
        borderWidth: 2,
      }
    },
    responsive: true,
    plugins: {
      legend: { position: 'right' },
      title: {
        display: true,
        text: 'Chart.js Horizontal Bar Chart'
      }
    }
  };

  const updateChart = (updatedDatasets, updatedLabels = labels) => {
    setDatasets(updatedDatasets);
    setLabels(updatedLabels);
  };

  const randomize = () => {
    const updated = datasets.map(ds => ({
      ...ds,
      data: Utils.numbers({ count: labels.length, min: -100, max: 100 })
    }));
    updateChart(updated);
  };

  const addDataset = () => {
    const color = Utils.namedColor(datasets.length);
    const newDataset = {
      label: `Dataset ${datasets.length + 1}`,
      backgroundColor: Utils.transparentize(color, 0.5),
      borderColor: color,
      borderWidth: 1,
      data: Utils.numbers({ count: labels.length, min: -100, max: 100 }),
    };
    updateChart([...datasets, newDataset]);
  };

  const addData = () => {
    const newLabel = Utils.months({ count: labels.length + 1 })[labels.length];
    const newLabels = [...labels, newLabel];
    const newDatasets = datasets.map(ds => ({
      ...ds,
      data: [...ds.data, Utils.rand(-100, 100)]
    }));
    updateChart(newDatasets, newLabels);
  };

  const removeDataset = () => {
    if (datasets.length === 0) return;
    updateChart(datasets.slice(0, -1));
  };

  const removeData = () => {
    const newLabels = labels.slice(0, -1);
    const newDatasets = datasets.map(ds => ({
      ...ds,
      data: ds.data.slice(0, -1)
    }));
    updateChart(newDatasets, newLabels);
  };

  return (
    <div className="p-4">
      <Bar ref={chartRef} data={data} options={options} />
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={randomize} className="bg-blue-500 text-white px-4 py-2 rounded">Randomize</button>
        <button onClick={addDataset} className="bg-green-500 text-white px-4 py-2 rounded">Add Dataset</button>
        <button onClick={addData} className="bg-yellow-500 text-white px-4 py-2 rounded">Add Data</button>
        <button onClick={removeDataset} className="bg-red-500 text-white px-4 py-2 rounded">Remove Dataset</button>
        <button onClick={removeData} className="bg-pink-500 text-white px-4 py-2 rounded">Remove Data</button>
      </div>
    </div>
  );
};

export default BarChart;
