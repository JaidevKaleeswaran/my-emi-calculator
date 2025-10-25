import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Calculator from './pages/Calculator';
import Amortization from './pages/Amortization';
import Prepayment from './pages/Prepayment';
import Comparison from './pages/Comparison';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Calculator />} />
            <Route path="/amortization" element={<Amortization />} />
            <Route path="/prepayment" element={<Prepayment />} />
            <Route path="/compare" element={<Comparison />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

