import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'boxicons/css/boxicons.min.css';
import "../components/Navbar.css"; // Import your CSS file for styling

const Navbar = ({ isOpen }) => {
  const [open, setOpen] = useState(false);

  const toggleForms = () => {
    setOpen(!open);
  };
  const [openTables, setOpenTables] = useState(false);
  const toggleTables = () => {
    setOpenTables(!openTables);
  }

  const [openCharst, setOpenCharts] = useState(false);
  const toggleCharts = () => {
    setOpenCharts(!openCharst);
  }

  return (
    <nav className={`sidebar ${isOpen ? "open" : ""}`}>
      <ul>
        <li>
          <Link to="/app/dashboard" className='blue'><i class='bx bxs-dashboard' ></i> Dashboard</Link>
        </li>


        {/* Forms */}
        <li onClick={toggleForms} style={{ cursor: 'pointer' }}>
         <i class='bx bx-notepad' ></i> Forms <i className='bx bx-chevron-down'></i>
          {open && (
            <ul>
              <li><Link className='' to="/app/element">Form Elements</Link></li>
              <li><Link to="/app/layout">Form Layouts</Link></li>
              <li><Link to="/app/editor">Form Editors</Link></li>
              <li><Link to="/app/validation">Form Validation</Link></li>

            </ul>
          )}
        </li>

        {/* ?Tables */}
        <li onClick={toggleTables} style={{ cursor: 'pointer' }}>
          <i class='bx bx-book-content'></i> Tables <i className='bx bx-chevron-down'></i>
          {openTables && (
            <ul>
              <li><Link to="/app/tables">General Tables</Link></li>
              <li><Link to="/app/datatable">Data Tables</Link></li>
              
            </ul>
          )}
        </li>
        {/* Charts */}
        <li onClick={toggleCharts} style={{ cursor: 'pointer' }}>
          <i class='bx bx-bar-chart' ></i>Charts <i className='bx bx-chevron-down'></i>
          {openCharst && (
            <ul>
              <li><Link to="/app/chartjs">Chart.js</Link></li>
              <li><Link to="/app/apexcharts">ApexCharts</Link></li>
              <li><Link to="/app/echarts">ECharts</Link></li>
            </ul>
          )}
        </li>
        <p>PAGES</p>
        <li><Link to="/app/profile">Profile</Link></li>
        
        <li><Link to="/app/contact">Contact</Link></li>
        <li><Link to="/">Registr</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="*">Error 404</Link></li>
        <li><Link to="/app/blank">Blank</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
