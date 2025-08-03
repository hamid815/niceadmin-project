import React from "react";
import "../components/Dashboardright.css";
import RadarChart from "../chart/Radar";
import DoughnutChart from "../chart/Doughnut";

import News1 from "../assests/news-1.jpg"
import New2 from "../assests/news-2.jpg"
import New3 from "../assests/news-3.jpg"
import News4 from "../assests/news-4.jpg"
import News5 from "../assests/news-5.jpg"

const Dashboardright = () => {
  const activities = [
    {
      time: "32 min",
      text: "Quia quae rerum",
      bold: "explicabo officiis",
      color: "#22c55e",
    },
    {
      time: "56 min",
      text: "Voluptatem blanditiis",
      bold: "blanditiis",
      color: "#ef4444",
    },
    {
      time: "2 hrs",
      text: "Voluptates corrupti",
      bold: "molestias",
      color: "#3b82f6",
    },
    {
      time: "1 day",
      text: "Tempore autem saepe",
      bold: "occaecati voluptatem",
      color: "#06b6d4",
    },
    {
      time: "2 days",
      text: "Est sit eum",
      bold: "reiciendis exercitationem",
      color: "#eab308",
    },
    {
      time: "4 weeks",
      text: "Dicta dolorem harum",
      bold: "nulla eius",
      color: "#52525b",
    },
  ];
  return (
    <div className="dashboardRigh">
      <div className="dashboardRighTop">
        <div className="loopDiv">
          <h3>
            RecentActivity <span>| Today</span>
          </h3>
          <button>
            <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
          </button>
        </div>

        <div className="activity-timeline">
          {activities.map((item, index) => (
            <div className="activity-item" key={index}>
              <p className="time">{item.time}</p>
              <span
                className="activity-dot"
                style={{ backgroundColor: item.color }}
              ></span>
              <div className="activity-content">
                <p className="text">
                  {item.text} <strong>{item.bold}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div  className="radar">
        <div className="loopDiv">
          <h3>
            BudgetReport <span>| ThisMonth</span>
          </h3>
          <button>
            <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
          </button>
        </div>
        <RadarChart />
      </div>

      <div className="radar">
        <div className="loopDiv">
          <h3>
            WebsiteTraffic <span>| Today</span>
          </h3>
          <button>
            <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
          </button>
        </div>
        <DoughnutChart />
      </div>

      <div className="radar">
        <div className="loopDiv">
          <h3>
            News & Updates <span>| Today</span>
          </h3>
          <button>
            <i class="bx bx-dots-horizontal-rounded uchnuqta"></i>
          </button>
        </div>

        <div className="newsflex">
          <img src={News1} alt="" />
          <div>
            <h3>Nihil blanditiis at in nihil autem</h3>
            <p>Sit recusandae non aspernatur laboriosam. Quia enim eligendi sed ut harum...</p>
          </div>
        </div>

        <div className="newsflex">
          <img src={New2} alt="" />
          <div>
            <h3>Quidem autem et impedit</h3>
            <p>Illo nemo neque maiores vitae officiis cum eum turos elan dries werona nande...</p>
          </div>
        </div>
        <div className="newsflex">
          <img src={New3} alt="" />
          <div>
            <h3>Id quia et et ut maxime similique occaecati ut</h3>
            <p>Fugiat voluptas vero eaque accusantium eos. Consequuntur sed ipsam et totam...</p>
          </div>
        </div>
         <div className="newsflex">
          <img src={News4} alt="" />
          <div>
            <h3>Laborum corporis quo dara net para</h3>
            <p>Qui enim quia optio. Eligendi aut asperiores enim repellendusvel rerum cuder...</p>
          </div>
        </div>
        <div className="newsflex">
          <img src={News5} alt="" />
          <div>
            <h3>Et dolores corrupti quae illo quod dolor</h3>
            <p>Odit ut eveniet modi reiciendis. Atque cupiditate libero beatae dignissimos eius...</p>
          </div>
        </div>

        




      </div>
    </div>
  );
};
export default Dashboardright;
