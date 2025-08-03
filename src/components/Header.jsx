import React from "react";
import Logo from "../assests/logo.png";
import ProfileImg from "../assests/profile-img.jpg";
import "../components/Header.css";
import { Link } from 'react-router-dom';


const Header = ({ toggleSidebar }) => {
  return (
    <div className="header">
      <header>
        <Link to="/app/dashboard">
        <h1>
          <img src={Logo} alt="logo" className="logo" /> NiceAdmin
        </h1>
        </Link>

        <div className="headerSearch">
          <button onClick={toggleSidebar}>
            <i className="bx bx-menu"></i>
          </button>
          <input type="text" placeholder="Search" />
          <i className="bx bx-search-alt-2 sesrchI"></i>
        </div>

        <div className="headerRight">
          <div>
            <i className="bx bx-bell"></i>
            <span>4</span>
          </div>
          <div className="messgreen">
            <i className="bx bx-message-alt-detail"></i>
            <span>3</span>
          </div>
          <Link to="/app/profile">
          <h4>
            <img src={ProfileImg} alt="profile" className="profileImg" />
            K.Anderson
          </h4>
          </Link>
        </div>
      </header>
    </div>
  );
};

export default Header;
