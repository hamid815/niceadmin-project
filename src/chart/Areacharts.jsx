import React, { useRef, useState } from 'react';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Legend, Filler);

const Utils = {
  srand(seed) {
    this._seed = seed;
  },
  rand(min = 0, max = 1) {
    const seed = (this._seed = (this._seed * 16807) % 2147483647);
    return min + ((seed - 1) / 2147483646) * (max - min);
  },
  numbers({ min = 0, max = 1, count = 8, decimals = 2, continuity = 1 }) {
    const df = Math.pow(10, decimals) || 1;
    return Array.from({ length: count }, () => {
      const value = this.rand(min, max);
      return Math.random() <= continuity ? Math.round(df * value) / df : null;
    });
  },
  months({ count = 12 } = {}) {
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return MONTHS.slice(0, count);
  },
  CHART_COLORS: {
    red: 'rgb(255, 99, 132)',
    orange: 'rgb(255, 159, 64)',
    yellow: 'rgb(255, 205, 86)',
    green: 'rgb(75, 192, 192)',
    blue: 'rgb(54, 162, 235)',
    purple: 'rgb(153, 102, 255)',
    grey: 'rgb(201, 203, 207)',
  },
  transparentize(color, opacity = 0.5) {
    return color.replace('rgb', 'rgba').replace(')', `, ${1 - opacity})`);
  }
};

const FillerChart = () => {
  const chartRef = useRef(null);
  const [propagate, setPropagate] = useState(false);
  const [smooth, setSmooth] = useState(false);

  const inputs = {
    min: 20,
    max: 80,
    count: 8,
    decimals: 2,
    continuity: 1
  };

  Utils.srand(42);

  const generateLabels = () => Utils.months({ count: inputs.count });
  const generateData = () => Utils.numbers(inputs);

  const data = {
    labels: generateLabels(),
    datasets: [
      {
        label: 'D0',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.red,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red),
        hidden: true
      },
      {
        label: 'D1',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.orange,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.orange),
        fill: '-1'
      },
      {
        label: 'D2',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.yellow,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.yellow),
        hidden: true,
        fill: 1
      },
      {
        label: 'D3',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.green,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.green),
        fill: '-1'
      },
      {
        label: 'D4',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.blue,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.blue),
        fill: '-1'
      },
      {
        label: 'D5',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.grey,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.grey),
        fill: '+2'
      },
      {
        label: 'D6',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.purple,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.purple),
        fill: false
      },
      {
        label: 'D7',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.red,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red),
        fill: 8
      },
      {
        label: 'D8',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.orange,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.orange),
        fill: 'end',
        hidden: true
      },
      {
        label: 'D9',
        data: generateData(),
        borderColor: Utils.CHART_COLORS.yellow,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.yellow),
        fill: {
          target: { value: 50 },
          above: Utils.CHART_COLORS.blue,
          below: Utils.CHART_COLORS.red
        }
      }
    ]
  };

  const options = {
    responsive: true,
    interaction: {
      intersect: false
    },
    scales: {
      y: {
        stacked: true
      }
    },
    plugins: {
      filler: {
        propagate
      }
    },
    elements: {
      line: {
        tension: smooth ? 0.4 : 0
      }
    }
  };

  const handleAction = (type) => {
    const chart = chartRef.current;
    if (!chart) return;

    if (type === 'randomize') {
      chart.data.datasets.forEach(ds => {
        ds.data = Utils.numbers(inputs);
      });
    }

    if (type === 'propagate') {
      setPropagate(prev => !prev);
      chart.options.plugins.filler.propagate = !propagate;
    }

    if (type === 'smooth') {
      setSmooth(prev => !prev);
      chart.options.elements.line.tension = !smooth ? 0.4 : 0;
    }

    chart.update();
  };

  return (
    <div className="p-4">
      <Line ref={chartRef} data={data} options={options} />
      <div className="flex gap-3 mt-4 flex-wrap">
        <button
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => handleAction('randomize')}
        >
          Randomize
        </button>
        <button
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
          onClick={() => handleAction('propagate')}
        >
          Propagate: {String(propagate)}
        </button>
        <button
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
          onClick={() => handleAction('smooth')}
        >
          Smooth: {String(smooth)}
        </button>
      </div>
    </div>
  );
};

export default FillerChart;
