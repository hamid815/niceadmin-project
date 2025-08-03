import Pointstyles from "../chart/Pointstyles.jsx"
import FillerChart from "../chart/Areacharts.jsx"
import ColumnChart from "../chart/Columnchart.jsx"
import BarChart from "../chart/Barchart.jsx"
import PieChart from "../chart/Piechart.jsx"
import DoughnutChart from "../chart/Doughnut"
import RadarChart from "../chart/Radar"
import PolarAreaChart from "../chart/Polareachart.jsx"
import StackBarChart from "../chart/Stackbarchart.jsx"
import BubbleChart from "../chart/Bublechart.jsx"
import LineChart from "../chart/LineChart.jsx"
const Apexcharts =()=>{
    return(
        <div className="ChartsjsCont">
            <h1>ApexCharts</h1>
            <p>Home/Charts/ <span>ApexCharts</span></p>
            <h4>ApexCharts Examples. You can check the official website for more examples.</h4>
            <div className="gridCharts">
                <div><h2>Line Charts</h2><LineChart/></div>
                <div><h2>Area Charts</h2><Pointstyles/></div>
                {/* <div><h2>Bar Chart</h2><ColumnChart/></div> */}
                <div><h2>Column charts</h2><BarChart/></div>
                <div><h2>Bar charts</h2><FillerChart/></div>
                {/* <div><BarChart/></div>
                <div><FillerChart/></div> */}
                <div><h2>Pie Chart</h2><PieChart/></div>
                <div><h2>Doughtnt Chart</h2><DoughnutChart/></div>
                <div><h2>Radar Chart</h2><RadarChart/></div>
                <div><h2>PolArea Chart</h2><PolarAreaChart/></div>
                <div><h2>Stacked Bar Chart</h2><StackBarChart/></div>
                <div><h2>Buble Chart</h2><BubbleChart/></div>
            </div>
        </div>
    )
}
export default Apexcharts;