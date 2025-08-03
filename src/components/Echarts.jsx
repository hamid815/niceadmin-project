import Pointstyles from "../chart/Pointstyles.jsx";
import FillerChart from "../chart/Areacharts.jsx";
import ColumnChart from "../chart/Columnchart.jsx";
import BarChart from "../chart/Barchart.jsx";
import PieChart from "../chart/Piechart.jsx";
import DoughnutChart from "../chart/Doughnut";
import RadarChart from "../chart/Radar";
import PolarAreaChart from "../chart/Polareachart.jsx";
import StackBarChart from "../chart/Stackbarchart.jsx";
import BubbleChart from "../chart/Bublechart.jsx";
import LineChart from "../chart/LineChart.jsx";
const ECharts = () => {
  return (
    <div className="ChartsjsCont">
      <h1>Echarts</h1>
      <p>
        Home/Charts/ <span>ECharts</span>
      </p>
      <h4>
        ECharts Examples. You can check the official website for more examples.
      </h4>

      <div className="gridCharts">
        <div>
          <h2>Line Chart</h2>
          <LineChart />
        </div>
        <div>
          <h2>Area Chart</h2>
          <Pointstyles />
        </div>
        <div>
          <h2>Column charts</h2>
          <BarChart />
        </div>
        <div>
          <h2>Stacked Bar Chart</h2>
          <StackBarChart />
        </div>
        <div>
          <h2>Pie Chart</h2>
          <PieChart />
        </div>
        <div>
          <h2>Doughtnt Chart</h2>
          <DoughnutChart />
        </div>
        <div><h2>Radar Chart</h2><RadarChart/></div>
                <div><h2>PolArea Chart</h2><PolarAreaChart/></div>
      </div>
    </div>
  );
};
export default ECharts;
