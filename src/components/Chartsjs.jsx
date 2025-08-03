import "../components/Chartsjs.css"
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

const Chartsjs= ()=>{
    return(
        <div className="ChartsjsCont">
            <h1>ChartsJs</h1>
            <p>Home/Charts/ <span>Chartsjs</span></p>
            

            <div className="gridCharts">
                <div><h2>Line Chart</h2><Pointstyles/></div>
                <div><h2>Bar Chart</h2><ColumnChart/></div>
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
export default Chartsjs;