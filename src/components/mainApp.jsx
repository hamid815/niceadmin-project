import React, { useState, useEffect } from "react";
import Navbar from './Navbar';
import Header from './Header';
import Dashboard from './Dashboard';
import { Routes, Route } from 'react-router-dom';
import Formelement from './Formelements';
import Profile from './Profile';
import Formlayout from './Formlayout';
import Formeditor from './Formeditor';
import Formvalidat from './Formvalidat';
import Tables from './Tables';
import Datatable from './Datatablee';
import Chartsjs from './Chartsjs';
import Apexcharts from "./Apexcharts"
import ECharts from './Echarts';
import Contact from './Contact';
import Notfounf from './Notfound';
import Blank from './Blank';
import Login from './Login';
import '../App.css'


function MainApp() {
  // const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1250);
  const [isManualToggle, setIsManualToggle] = useState(false);
  
  useEffect(() => {
    const handleResize = () => {
      const isWide = window.innerWidth > 1250;

      if (!isManualToggle) {
        setIsSidebarOpen(isWide); // faqat tugma bosilmagan bo‘lsa auto toggle
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isManualToggle]);

  // Tugma bosilganda holatni o‘zgartirish va manual flagni yoqish
  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
    setIsManualToggle(true);
  };

  return (
    <div>
      {/* <Header />
      <Navbar /> */}
      <Header toggleSidebar={toggleSidebar}  />
      <Navbar isOpen={isSidebarOpen} />
      <div className={`allcontainer ${isSidebarOpen ? "with-sidebar" : "no-sidebar"}`}>

      
      <Routes>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path='element' element={<Formelement/>}/>
        <Route path='layout' element={<Formlayout/>}/>
        <Route path='editor' element={<Formeditor/>}/>
        <Route path='validation' element={<Formvalidat/>}/>
        <Route path='tables' element={<Tables/>}/>
        <Route path='datatable' element={<Datatable/>}/>
        <Route path='chartjs' element={<Chartsjs/>}/>
        <Route path='apexcharts' element={<Apexcharts/>}/>
        <Route path='echarts' element={<ECharts/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='*' element={<Notfounf/>}/>
        <Route path='blank' element={<Blank/>}/>
        <Route path='login' element={<Login/>}/>


        <Route path='profile' element={<Profile/>}/>

        
      </Routes>
      </div>
    </div>
  );
}

export default MainApp;
