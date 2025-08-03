import React, { useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Chart.js komponentlarini ro‘yxatdan o‘tkazish
ChartJS.register(LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Legend);

// Raqam va rang generatsiyasi uchun util funksiyalar
const Utils = {
  numbers: ({ count, min, max }) =>
    Array.from({ length: count }, () =>
      Math.floor(Math.random() * (max - min + 1)) + min
    ),
  CHART_COLORS: {
    red: 'rgb(255, 99, 132)'
  },
  transparentize: (color, opacity) => {
    const alpha = 1 - opacity;
    return color.replace('rgb', 'rgba').replace(')', `, ${alpha})`);
  }
};

const ChartWithPointStyles = () => {
  const chartRef = useRef(null);
  const [pointStyle, setPointStyle] = useState('circle');

  const data = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6'],
    datasets: [
      {
        label: 'Dataset',
        data: Utils.numbers({ count: 6, min: -100, max: 100 }),
        borderColor: Utils.CHART_COLORS.red,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
        pointStyle,
        pointRadius: 10,
        pointHoverRadius: 15
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: `Point Style: ${pointStyle}`
      }
    }
  };

  const handleStyleChange = (style) => {
    setPointStyle(style);
    if (chartRef.current) {
      chartRef.current.update();
    }
  };

  const styles = [
    'circle', 'cross', 'crossRot', 'dash', 'line',
    'rect', 'rectRounded', 'rectRot', 'star', 'triangle', false
  ];

  return (
    <div className="p-4">
      <Line ref={chartRef} data={data} options={options} />
      <div className="flex flex-wrap gap-2 mt-4">
        {styles.map((style, index) => (
          <button
            key={index}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            onClick={() => handleStyleChange(style)}
          >
            pointStyle: {String(style)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChartWithPointStyles;
