import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register from './components/Registir';
import MainApp from './components/mainApp'; // Dashboard va Navbar shu yerda
import Login from './components/Login';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/app/*" element={<MainApp />} />
      <Route path="login" element={<Login />} />

    </Routes>
  );
}

export default App;
