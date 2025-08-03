import React from "react";
import "boxicons/css/boxicons.min.css";
import LoopChart from "../chart/Lopchart";
import Procuct1 from "../assests/product-1.jpg";
import Product2 from "../assests/product-2.jpg";
import Product3 from "../assests/product-3.jpg"
import Product4 from "../assests/product-4.jpg"
import Product5 from "../assests/product-5.jpg"
import Dashboardright from "./Dashboardright";
import "../components/Dashboard.css"; // Import your CSS file for styling
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Home/Dashboard</p>

      <div className="dashboardCont">
        <div className="dashboardLeft">
        <div className="dashboardLeftTop">
          <div>
            <div className="alc">
              <h3>
                Sales <span>| Today</span>
              </h3>
              <button>
                <i class="bx bx-dots-horizontal-rounded"></i>
              </button>
            </div>
            <div>
              <i class="bx bx-cart-alt"></i>
              <div>
                <h2>145</h2>
                <p>12%</p>inscrease
              </div>
            </div>
          </div>

          <div>
            <div className="alc">
              <h3>
                Revenu <span>|Month</span>
              </h3>
              <button>
                <i class="bx bx-dots-horizontal-rounded"></i>
              </button>
            </div>
            <div>
              <i class='bx bx-dollar' ></i>
              <div>
                <h2>$3,264</h2>
                <p>8%</p>inscrease
              </div>
            </div>
          </div>

          <div>
            <div className="alc">
              <h3>
                Custom <span>| Year</span>
              </h3>
              <button>
                <i class="bx bx-dots-horizontal-rounded"></i>
              </button>
            </div>
            <div>
              <i class="bx bx-cart-alt"></i>
              <div>
                <h2>1244</h2>
                <p>12%</p>decrease
              </div>
            </div>
          </div>
        </div>

        <div className="loopchart">
          <div className="loopDiv">
            <h3>Reports/Today</h3>
            <button>
              <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
            </button>
          </div>
          <LoopChart />
        </div>

        <div className="recentSales">
          <div className="loopDiv">
            <h3>
              RecentSales <span>| Today</span>
            </h3>
            <button>
              <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
            </button>
          </div>

          <div className="resentProduct">
            <div>
              <select name="" id="">
                <option value="">5</option>
                <option value="">10</option>
                <option value="">15</option>
                <option value="">All</option>
              </select>
              <span> entries per page</span>
            </div>
            <input type="text" placeholder="Search" />
          </div>

          <div className="dflex">
            <strong>#</strong>
            <strong>Customer</strong>
            <strong className="dnone">Product</strong>
            <strong>Price</strong>
            <strong>Status</strong>
          </div>
          <div className="dflex">
            <p>#2457</p>
            <h4>Brandon Jacob</h4>
            <p className="dnone">At praesentium minu</p>
            <h4>$64</h4>
            <h5>Approved</h5>
          </div>
          <div className="dflex">
            <p>#2147</p>
            <h4>Bridie Kessler</h4>
            <p className="dnone">Blanditiis dolor omnis similique</p>
            <h4>$47</h4>
            <h5>Pending</h5>
          </div>
          <div className="dflex">
            <p>#2049</p>
            <h4>Ashleigh Langosh</h4>
            <p className="dnone">At recusandae consectetur</p>
            <h4>$147</h4>
            <h5>Approved</h5>
          </div>
          <div className="dflex">
            <p>#2644</p>
            <h4>Angus Grady</h4>
            <p className="dnone">Ut voluptatem id earum et</p>
            <h4>$67</h4>
            <h5>rejested</h5>
          </div>
          <div className="dflex">
            <p>#2644</p>
            <h4>Rahim lender</h4>
            <p className="dnone"> Sunt similique distinctio</p>
            <h4>$165</h4>
            <h5>Approved</h5>
          </div>

          <div className="chiziq"></div>
          <p>Showing 1 to 5 of 5 entries</p>
        </div>

        <div className="topSelling">
          <div className="loopDiv">
            <h3>
              Top Selling <span>|Today</span>
            </h3>
            <button>
              <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
            </button>
          </div>

          <div className="dflex2">
            <strong>Preview</strong>
            <strong className="dnone">Product</strong>
            <strong>Price</strong>
            <strong>Sold</strong>
            <strong>Revenue</strong>
          </div>

          <div className="dflex2">
            <img src={Procuct1} alt="" />
            <h4 className="dnone">Ut inventore ipsa voluptas nulla</h4>
            <p>$64</p>
            <strong>124</strong>
            <p>$5.828</p>
          </div>
          <div className="dflex2">
            <img src={Product2} alt="" />
            <h4 className="dnone">	Exercitationem similique doloremque</h4>
            <p>$46</p>
            <strong>98</strong>
            <p>$4.508</p>
          </div>
          <div className="dflex2">
            <img src={Product3} alt="" />
            <h4 className="dnone">		Doloribus nisi exercitationem</h4>
            <p>$59</p>
            <strong>74</strong>
            <p>$4.366</p>
          </div>
          <div className="dflex2">
            <img src={Product4} alt="" />
            <h4 className="dnone">Officio quaerat sint rerum error</h4>
            <p>$32</p>
            <strong>63</strong>
            <p>$2.016</p>
          </div>
          <div className="dflex2">
            <img src={Product5} alt="" />
            <h4 className="dnone">	Sit unde debitis delectus repellendus</h4>
            <p>$79</p>
            <strong>41</strong>
            <p>$3.239</p>
          </div>
        </div>
      </div>

      <div className="dashboardright">
        <Dashboardright/>

      </div>

      </div>
    </div>
  );
};

export default Dashboard;
